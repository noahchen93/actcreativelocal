import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { load } from 'cheerio';
import vm from 'node:vm';
import { normalizeEmailFirstAnchor } from './lib/contact-routing.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const directory = path.join(root, process.argv.includes('--build') ? 'build' : 'public');
const original = '<a class="button primary" data-act-label="food_whatsapp" href="https://wa.me/6584515268?text=Hello%20%26%20thanks">Contact us on WhatsApp</a>';
const normalized = normalizeEmailFirstAnchor(original);
assert.match(normalized, />Contact us by email<\/a>/);
assert.match(normalized, /data-act-label="food_email"/);
assert.equal(load(normalized)('a').attr('href').startsWith('mailto:'), true);
assert.equal(new URL(load(normalized)('a').attr('href')).searchParams.get('body'), 'Hello & thanks');
assert.equal(normalizeEmailFirstAnchor(normalized), normalized, 'Sync must be idempotent');
const preserved = original.replace('class=', 'data-act-whatsapp-preserve="true" class=');
assert.equal(normalizeEmailFirstAnchor(preserved), preserved);
const plain = '<a href="https://wa.me/6584515268">WhatsApp</a>';
assert.equal(normalizeEmailFirstAnchor(plain), plain);
const stale = '<a class="button" href="mailto:contact@actcreative.net"><span>WhatsApp ACT Creative</span></a>';
assert.match(normalizeEmailFirstAnchor(stale), /<span>Email ACT Creative<\/span>/);
assert.equal(normalizeEmailFirstAnchor('<a class="button" href="/case-studies/">Projects</a>'), '<a class="button" href="/case-studies/">Projects</a>');

function htmlFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const file = path.join(dir, entry.name);
    return entry.isDirectory() ? htmlFiles(file) : entry.name.endsWith('.html') ? [file] : [];
  });
}
const errors = [];
const files = htmlFiles(directory);
let contacts = 0;
for (const file of files) {
  const $ = load(fs.readFileSync(file, 'utf8'));
  const fail = message => errors.push(`${path.relative(root, file)}: ${message}`);
  for (const element of $('a[href]').toArray()) {
    const link = $(element);
    const href = link.attr('href').trim();
    const label = `${link.text()} ${link.attr('aria-label') || ''} ${link.attr('title') || ''}`;
    if (/^(?:\.{0,2}\/)+(?:mailto|tel):/i.test(href) || /^https?:\/\/actcreative\.net\/(?:mailto|tel):/i.test(href)) {
      fail(`Contact protocol incorrectly used as a website path: ${href}`);
    }
    if (/^mailto:/i.test(href)) {
      contacts++;
      if (/whatsapp/i.test(label)) fail(`Email link labelled WhatsApp: ${label.trim()}`);
      if (/whatsapp/i.test(link.attr('data-act-label') || '')) fail('Email link has stale WhatsApp event label');
      if (!/^mailto:[^?\s@]+@[^?\s@]+(?:\?|$)/i.test(href)) fail(`Invalid email address in link: ${href}`);
    }
    if (/^https:\/\/wa\.me\//i.test(href)) {
      contacts++;
      if (/\be-?mail\b|邮件|邮箱/i.test(label)) fail(`WhatsApp link labelled email: ${label.trim()}`);
      if (!/^https:\/\/wa\.me\/\d+(?:\?|$)/.test(href)) fail(`Invalid WhatsApp destination: ${href}`);
    }
  }
}
// Exercise the shipped attribution runtime, not only source HTML. Simulate
// initial enhancement and a subsequent shortlist redraw without sending data.
const finderFile = path.join(directory, 'singapore-event-venue-finder/index.html');
const finder = load(fs.readFileSync(finderFile, 'utf8'))('[data-shortlist-whatsapp]');
assert.equal(finder.attr('data-act-whatsapp-preserve'), 'true');
const attrs = Object.fromEntries(Object.entries(finder.attr()));
const handlers = {};
const link = {
  textContent: finder.text(),
  dataset: { actWhatsappPreserve: 'true' },
  getAttribute: key => attrs[key] || '',
  setAttribute: (key, value) => { attrs[key] = value; },
  removeAttribute: key => { delete attrs[key]; },
  matches: () => true,
  addEventListener: (name, fn) => { handlers[name] = fn; },
};
let ready, redraw;
const events = [];
const window = {
  location: { href: 'https://actcreative.net/singapore-event-venue-finder/', origin: 'https://actcreative.net', pathname: '/singapore-event-venue-finder/', search: '', hash: '' },
  sessionStorage: { getItem: () => null, setItem() {} },
  va: (_kind, event) => events.push(event), dispatchEvent() {}, addEventListener() {}, setTimeout() {},
};
vm.runInNewContext(fs.readFileSync(path.join(root, 'public/inquiry-attribution.js'), 'utf8'), {
  window, URL, URLSearchParams, Date,
  CustomEvent: class {},
  MutationObserver: class { constructor(fn) { redraw = fn; } observe() {} },
  document: { referrer: '', title: 'Venue finder', readyState: 'loading', documentElement: { lang: 'en' }, body: { dataset: {} },
    getElementById: () => ({}), querySelector: () => ({}), querySelectorAll: () => [link],
    addEventListener: (_name, fn) => { ready = fn; } },
});
ready();
assert.match(attrs.href, /^https:\/\/wa\.me\//);
assert.match(link.textContent, /WhatsApp/);
attrs.href = window.ACTInquiryAttribution.appendWhatsAppText('https://wa.me/6584515268?text=Selected%20venue');
redraw();
assert.match(new URL(attrs.href).searchParams.get('text'), /Selected venue[\s\S]*Website source/);
handlers.click();
assert.equal(events.find(event => event.name === 'Inquiry intent').data.channel, 'whatsapp');
assert.equal(events.filter(event => event.name === 'Inquiry intent').length, 1);
// Service-specific inquiry drafts must retain actionable fields and a valid
// mailto destination; opening these links is not a received inquiry.
for (const [slug, label, fields] of [
  ['custom-props-singapore', 'custom_props_hero_email', ['Quantity and dimensions:', 'Required date and location:']],
  ['event-fabrication-singapore', 'event_fabrication_hero_email', ['Build elements and dimensions:', 'Design stage or approved drawings:']],
  ['booth-design-build-singapore', 'booth_hero_email', ['Booth dimensions and open sides:', 'Design needed or approved drawings:']],
]) {
  const $ = load(fs.readFileSync(path.join(directory, slug, 'index.html'), 'utf8'));
  assert.equal($('body').attr('data-contact-routing'), 'explicit');
  const cta = $(`a[data-act-label="${label}"]`);
  assert.equal(cta.length, 1);
  const draft = new URL(cta.attr('href'));
  assert.equal(draft.protocol, 'mailto:');
  assert.equal(draft.pathname, 'contact@actcreative.net');
  for (const field of fields) assert.ok(draft.searchParams.get('body').includes(field), `${slug}: missing ${field}`);
  const enhanced = new URL(window.ACTInquiryAttribution.appendMailtoBody(draft.toString()));
  for (const field of fields) assert.ok(enhanced.searchParams.get('body').includes(field));
  assert.match(enhanced.searchParams.get('body'), /Website source/);
}
assert.equal(errors.length, 0, errors.join('\n'));
console.log(`Contact routing checks passed: ${files.length} HTML files, ${contacts} contact links; protocol, wording, event-label and generator regression checks.`);
