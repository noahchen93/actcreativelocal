const models = [
  ['01','Compact rounded body','3,600 × 2,330 × 2,500','rounded','Twin axles. Compact rounded body.'],
  ['02','Galvanised steel body','4,000 × 2,100 × 2,450','rounded','Galvanised walls; reference wall thicknesses 1.5 / 1.2 mm.'],
  ['03','304 stainless steel body','4,000 × 2,100 × 2,450','rounded','304 stainless steel walls; reference wall thicknesses 1.5 / 1.2 mm.'],
  ['04','Compact square body','4,000 × 2,200 × 2,700','square','Rounded corners and compact serving frontage.'],
  ['05','Large serving window','4,500 × 2,300 × 2,600','square','Square body with a single axle.'],
  ['06','Wide-window body','5,000 × 2,300 × 2,600','square','Angled corners and twin axles.'],
  ['07','Domed roof body','4,500 × 2,200 × 2,780','rounded','Domed roof and a single axle.'],
  ['08','Mirror stainless steel','4,500 × 2,120 × 2,780','rounded','Reflective stainless steel exterior finish.'],
  ['09','5.3 m custom body','5,300 × 2,150 × 2,200','rounded','Reference length includes the towbar. Confirm the final footprint and operating layout.'],
  ['10','Curved gull-wing door','4,500 × 2,200 × 2,700','rounded','Curved serving door and rounded exterior.'],
  ['11','Premium mobile shop','4,700 × 2,300 × 2,660','shop','Hatch open: 3,047 mm; hatch closed: 2,660 mm. Reference appliance and service positions are indicative.'],
  ['12','Extended mobile shop','6,200 × 2,800 × 3,100','shop','Hatch open: 3,465 mm; hatch closed: 3,100 mm. Reference counter runs measure 1,540 mm and 1,920 mm.']
];

const scenes=[['juice','A bright juice bar','Drinks / Custom roof signage'],['coffee-silver','An open-air counter','Full-body reference / Serving frontage'],['coffee-white','A quieter brand presence','Full-body reference / Signage & finish'],['mirror','A reflective statement','Full-body reference / Material expression'],['coffee-black','One recognisable identity','Full-body reference / Exterior branding'],['dessert','A dessert stop','Food / Outdoor service'],['product-experience','A row of pop-up shops','Display / Multi-unit activation'],['fashion-popup','A fashion pop-up','Retail / Event activation']];
const grid=document.querySelector('#models'),notes=document.querySelector('#brief'),dialog=document.querySelector('#detail-dialog'),content=document.querySelector('#detail-content');
const img=(src,alt,kind='illustration')=>`<img src="${src}" loading="lazy" decoding="async" width="1400" height="1000" alt="${alt}" data-source="${kind}" data-subject="trailer reference">`;
models.forEach(([id,name,dims,category,note])=>{
 const source=`assets/model-${id}.webp`;
 const card=document.createElement('button');card.type='button';card.className='model-card';card.dataset.category=category;card.dataset.id=id;card.dataset.studio=category==='shop';card.setAttribute('aria-label',`View model ${id}: ${name}`);
 card.innerHTML=`<div class="image">${img(source,`${name}, model ${id}, illustrative concept`)}</div><div class="model-meta"><span class="model-num">${id}</span><div><h3>${name}</h3><p class="dimensions">${dims} mm</p></div><span class="arrow" aria-hidden="true">↗</span></div>`;
 card.addEventListener('click',()=>{
  content.innerHTML=img(source,`${name}, model ${id}`)+`<div class="detail-body"><p class="eyebrow">Reference model ${id}</p><h2 id="detail-title">${name}</h2><p>${dims} mm · L × W × H</p><p>${note}</p><p>Illustrative concept. Final dimensions, equipment and configuration follow your approved specification. No appliances or regulatory approvals are implied.</p>${['11','12'].includes(id)?`<a class="text-link" href="assets/layout-${id}.webp" target="_blank" rel="noopener">View reference interior plan ↗</a><br>`:''}<button type="button" class="button" id="choose-model">Enquire about model ${id} ↗</button></div>`;
  content.querySelector('img').classList.add('detail-image');
  content.querySelector('#choose-model').addEventListener('click',()=>{const line=`Reference: Model ${id} — ${name}\n`;
  const message=line+notes.value.replace(/^Reference: Model \d{2} — [^\n]*\n/,'');
  if(message.length<=notes.maxLength)notes.value=message;
  dialog.close();document.querySelector('#enquire').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});useField.focus({preventScroll:true});});dialog.showModal();
 });grid.append(card);
});
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));let count=0;grid.querySelectorAll('.model-card').forEach(card=>{card.hidden=button.dataset.filter!=='all'&&card.dataset.category!==button.dataset.filter;if(!card.hidden)count++;});document.querySelector('#filter-status').textContent=`Showing ${count} models.`;}));
scenes.forEach(([id,title,description])=>{const button=document.createElement('button');button.type='button';button.className='scene';button.setAttribute('aria-label',`View application reference: ${title}`);button.innerHTML=`<div class="image">${img(`assets/scene-${id}-640.webp`,`${title}: third-party application reference`,'supplier')}</div><div class="scene-copy"><div><h3>${title}</h3><p>${description}</p></div><span aria-hidden="true">↗</span></div>`;button.addEventListener('click',()=>{content.innerHTML=img(`assets/scene-${id}-1400.webp`,title,'supplier')+`<div class="detail-body"><p class="eyebrow">Application reference</p><h2 id="detail-title">${title}</h2><p>Third-party reference from project research, not an ACT Creative delivered project. Brand marks belong to their respective owners. This image does not establish an association or endorsement.</p><p>Use it to discuss the setting, serving frontage, finish or branding—not as a promise of an identical supplied configuration.</p></div>`;content.querySelector('img').classList.add('detail-image');dialog.showModal();});document.querySelector('#scenes').append(button);});
dialog.querySelector('.close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
function brief(){return `Hello ACT Creative, I'd like to enquire about a custom towable commercial space.\n\nUse: ${document.querySelector('#use').value}\nTarget delivery month: ${document.querySelector('#date').value||'To discuss'}\nLocation, quantity and customisation: ${document.querySelector('#brief').value.trim()||'To discuss'}\n\nPlease advise on specification, quotation, production lead time and delivery.`;}
document.querySelector('#quote-form').addEventListener('submit',event=>{event.preventDefault();const link=document.createElement('a');link.href=`https://wa.me/6584515268?text=${encodeURIComponent(brief())}`;link.target='_blank';link.rel='noopener noreferrer';link.click();document.querySelector('#quote-status').textContent='WhatsApp opened with your brief. Review and send it there.';});
document.querySelector('#email-quote').addEventListener('click',()=>{location.href=`mailto:contact@actcreative.net?subject=${encodeURIComponent('Custom trailer enquiry')}&body=${encodeURIComponent(brief())}`;});

// Application ideas describe possible briefs, never an included fit-out package.
const useDirections={
 base:{title:'Start with the body.',description:'Compare the silver shell with three example finishes. Choose a colour to see how the same frontage can change.',features:['Body paint and vinyl placement','Illuminated signs and window lighting','Fold-out counters and display fittings'],enquiry:''},
 food:{title:'Your menu.<br>Your own space.',description:'From a food counter to a dessert stop or drinks bar. Plan the space around what you serve and how your team works.',features:['Preparation and serving zones','Equipment, storage and utilities','Order, payment and pickup flow'],enquiry:'Food & drink'},
 retail:{title:'A shop that<br>travels with you.',description:'Take your products beyond a permanent shopfront. Discuss a mobile boutique, merchandise counter or seasonal retail concept.',features:['Product shelving and display counters','Stock storage and point of sale','Branded finishes and opening frontage'],enquiry:'Mobile retail'},
 display:{title:'Put your idea<br>in the window.',description:'Think product showcases, mobile showrooms, sampling points or an experiential brand space. Start with the encounter you want to create.',features:['Display windows and product presentation','Lighting, graphics and signage','Visitor interaction and demonstration space'],enquiry:'Product display & brand experience'}
};
const useField=document.querySelector('#use');
let activeDirection='retail';
function directionFor(button){
 activeDirection=button?.dataset.use||"base";const direction=useDirections[activeDirection];
 document.querySelectorAll('[data-use]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
 document.querySelector('#use-title').innerHTML=direction.title;
 document.querySelector('#use-description').textContent=direction.description;
 const list=document.querySelector('#use-features');list.replaceChildren(...direction.features.map(text=>{const item=document.createElement('li');item.textContent=text;return item;}));
}

const film=document.querySelector('.film'),play=document.querySelector('#play-looks');
const scenesInFilm=[
 ['Mobile boutique','Illuminated blade sign and oak counter'],
 ['Ice cream stand','Roof-mounted lightbox and braced serving ledge'],
 ['Fashion pop-up','Illuminated rooftop letters and satin-effect window film'],
 ['Juice bar','Illuminated fascia and bracket-supported counter'],
 ['Flower shop','Recessed flower shelves and botanical window decals'],
 ['Sneaker showcase','LED frame and illuminated plinths'],
 ['Beauty sampling bar','Vanity mirrors and a tester counter'],
 ['Silver body','Model 12 before customisation']
];
film.ontimeupdate=()=>{
 const [title,note]=scenesInFilm[Math.floor((film.currentTime+.375)/3)%8];
 document.querySelector('#finish-name').textContent=title;
 document.querySelector('#finish-detail').textContent=note;
};
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let enabled=!motion.matches,visible=false;
film.muted=true;
film.onplay=()=>play.textContent='Pause';
film.onpause=()=>play.textContent='Play';
function updatePlayback(){
 if(enabled&&visible&&!document.hidden)film.play().catch(()=>{if(film.paused)play.textContent='Play'});
 else film.pause();
}
play.onclick=()=>{enabled=film.paused;updatePlayback()};
motion.onchange=()=>{enabled=!motion.matches;updatePlayback()};
document.addEventListener('visibilitychange',updatePlayback);
new IntersectionObserver(([e])=>{visible=e.isIntersecting;updatePlayback()}).observe(film);
document.querySelectorAll('[data-use]').forEach(button=>button.onclick=()=>{
 directionFor(button);
 film.currentTime={food:3,retail:0,display:15}[activeDirection];
});
document.querySelector('#discuss-use').addEventListener('click',()=>{
 if(activeDirection!=="base")useField.value=useDirections[activeDirection].enquiry;
 document.querySelector('#enquire').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
 useField.focus({preventScroll:true});
});
