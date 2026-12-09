/* Apply validated published appearance to the real storefront, or authorized live preview. */
let currentTheme=null;
function heroInk(background){
 const hex=/^#([\da-f]{6})$/i.exec(background);
 if(!hex)return '#26382c';
 const rgb=hex[1].match(/../g).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);
 const luminance=rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722;
 return luminance>.2?'#20271f':'#fffdf6';
}
function setHeroButtonLabel(button,label){
 button.textContent=label+' ';
 const arrow=document.createElement('span');
 arrow.className='cta-arrow cebo-direction';
 arrow.setAttribute('aria-hidden','true');
 arrow.textContent='→';
 button.append(arrow);
}

function shopCopy(key, theme=currentTheme){
 const value=theme?.copy?.[key] ?? (typeof config!=='undefined' ? config.appearance?.copy?.[key] : undefined) ?? CEBO_STOREFRONT_COPY[key] ?? '';
 return tCebo(value);
}
function applyShopCopy(container, theme=currentTheme){
 for(const node of container.querySelectorAll('[data-cebo-copy]')){
  const value=shopCopy(node.dataset.ceboCopy,theme);
  if(node.hasAttribute('data-cebo-keep-icon')){
   if(node.firstChild?.nodeType===3)node.firstChild.nodeValue=value+' ';
   else node.prepend(document.createTextNode(value+' '));
  }else node.textContent=value;
 }
 for(const input of container.querySelectorAll('[data-cebo-placeholder]')){
  input.placeholder=shopCopy(input.dataset.ceboPlaceholder,theme);
 }
}
function applyCeBoAppearance(t){currentTheme=t;let root=document.documentElement,colors=t.colors;root.style.setProperty('--cebo-hero-panel',colors.hero);root.style.setProperty('--cebo-hero-ink',heroInk(colors.hero));for(let [k,v] of Object.entries(colors))root.style.setProperty('--cebo-'+k,v);root.style.setProperty('--cebo-heading',t.headingFont+', serif');root.style.setProperty('--cebo-body',t.bodyFont+', sans-serif');root.style.setProperty('--cebo-logo-size',t.logoSize+'px');root.style.setProperty('--cebo-btn-radius',t.buttonRadius+'px');root.style.setProperty('--cebo-card-radius',t.cardRadius+'px');root.style.setProperty('--cebo-cols',t.productColumns);root.style.setProperty('--cebo-image-fit',t.imageFit);
root.dataset.buttonAnimation=t.buttonAnimation;root.dataset.cardAnimation=t.cardAnimation;root.dataset.cardPhotoHover=String(t.cardPhotoHover!==false);if(t.cardPhotoHover===false)document.querySelectorAll(".product").forEach(card=>card.onmouseleave?.());root.dataset.saleStyle=t.saleStyle;root.dataset.menuMode=t.menuMode;root.dataset.showSpecs=String(t.showSpecs);root.dataset.showBuy=String(t.showBuy);root.dataset.showPriceNote=String(t.showPriceNote);root.dataset.logoStyle=t.logoStyle;
document.querySelector('header').classList.toggle('not-sticky',!t.headerSticky);let top=document.querySelector('.top');top.hidden=!t.showTop;top.textContent=t.topText;
const ticker=document.querySelector('.delivery-ticker');
if(ticker){
 const messages=[t.deliveryTickerText,t.deliveryTickerCarrier];
 ticker.querySelectorAll('.delivery-ticker-group').forEach(group=>{
  group.querySelectorAll('span').forEach((span,index)=>{
   span.textContent=messages[index];
   span.hidden=!messages[index];
  });
 });
 ticker.hidden=messages.every(message=>!message)||t.hiddenSections.includes('delivery');
}
for(let [sel,visible] of [['#searchBtn',t.showSearch],['.icons [aria-label="Favoris"]',t.showFavorites],['.icons [aria-label="Panier"]',t.showCart]]){let el=document.querySelector(sel);if(el)el.hidden=!visible}let menu=document.querySelector('.menu-toggle span');if(menu)menu.textContent=t.menuLabel;
document.querySelectorAll('.curved-logo').forEach(x=>{if(!x.dataset.original)x.dataset.original=x.querySelector('.connected-wordmark,.logo-pair')?x.innerHTML:'<svg class="connected-wordmark" viewBox="170 445 435 205" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g fill="currentColor" transform="rotate(3.5 385 550)"><path d="M290 469C273 462 254 472 234 490C208 514 187 553 183 586C179 608 187 624 205 629C229 637 259 623 283 602L312 571L306 560C288 581 259 608 234 616C217 621 210 610 214 591C220 557 245 517 268 494C279 483 290 480 288 491C285 510 272 532 270 545C268 555 279 561 287 556C293 549 299 530 303 509C308 487 304 474 290 469Z"/><path fill-rule="evenodd" d="M286 578C299 547 318 526 338 523C357 520 370 532 365 548C359 568 333 583 311 586C307 598 310 608 320 609C338 612 367 587 387 565L390 576C371 599 345 625 321 625C293 628 278 610 286 578ZM318 571C330 568 343 555 348 545C352 536 347 534 339 540C330 547 323 559 318 571Z"/><path d="M330 517C327 512 330 507 336 503L351 491C358 486 365 491 367 498C369 503 364 508 357 512L341 522C336 525 331 522 330 517Z"/><path fill-rule="evenodd" d="M360 590C375 557 395 513 410 474C414 463 420 459 429 461C438 464 443 472 438 483L406 559C420 539 435 526 449 526C466 527 473 541 466 563C458 590 433 616 409 620C394 623 380 615 377 606L365 615C357 619 351 611 354 602ZM403 600C414 604 433 585 442 566C449 552 451 540 444 541C431 544 412 573 403 600Z"/><path fill-rule="evenodd" d="M457 574C467 544 486 513 512 506C532 499 550 507 554 525C558 540 551 558 542 572C559 562 576 545 585 530C590 522 595 526 589 535C576 559 554 583 531 590C515 605 494 614 479 607C461 600 452 589 457 574ZM487 585C480 583 484 567 493 551C503 533 516 520 525 518C537 516 536 530 532 542C527 558 518 575 508 583C500 590 491 591 487 585Z"/><path d="M444 571C458 562 471 550 480 539L486 547C473 564 458 578 443 586Z"/></g></svg>';if(t.logo){let im=document.createElement('img');im.src=t.logo;im.alt='CÉBO';im.className='theme-logo-img';x.replaceChildren(im)}else if(t.logoStyle==='plain'){x.textContent='CéBO'}else x.innerHTML=x.dataset.original});
let hero=document.querySelector('.hero'),h=t.hero;if(hero&&h){let c=hero.querySelector('.hero-copy'),p=hero.querySelector('.hero-photo');c.querySelector('.eyebrow').textContent=h.eyebrow;c.querySelector('h1').textContent=h.title;c.querySelector('h1').style.whiteSpace='pre-line';c.querySelector('p').textContent=h.subtitle;c.querySelector('p').hidden=!h.subtitle;hero.dataset.animate=String(h.animate!==false);let btn=c.querySelector('.cta');setHeroButtonLabel(btn,h.button);btn.href=h.destination|| (h.category?'/?cat='+encodeURIComponent(h.category)+'#catalogue':'#catalogue');p.style.backgroundImage='url("'+(h.image||'/hero.jpg')+'")';hero.classList.toggle('hero-ad-animated',!!h.animate)}
let cat=document.querySelector('#catalogue');if(cat){cat.querySelector('.eyebrow').textContent=t.catalogueEyebrow;if(!specialCatalogueTitle()&&(!document.getElementById('homeCategories')||document.getElementById('homeCategories').hidden))cat.querySelector('#catalogueTitle').textContent=t.catalogueTitle;cat.querySelector('p:last-child')?.classList.add('theme-price-note')}
let story=document.querySelector('.story');if(story){story.querySelector('h2').textContent=t.storyTitle;story.querySelector('p').textContent=t.storyText;const link=story.querySelector('a');link.textContent=t.storyButton;link.hidden=!t.storyButton;
 link.href=t.storyCategory?'/?cat='+encodeURIComponent(t.storyCategory)+'#catalogue':'/#catalogue';
 const image=story.querySelector('.story-image img');
 image.parentElement.hidden=!t.storyImage;
 story.classList.toggle('story-without-image',!t.storyImage);
 if(t.storyImage)image.src=t.storyImage}
let home=document.querySelector('#home');if(home){home.querySelectorAll('.theme-custom').forEach(x=>x.remove());for(let s of t.sections||[]){let node=document.createElement('section');node.className='theme-custom';node.dataset.sectionId=s.id;node.innerHTML='<div class="theme-custom-copy"></div>';let c=node.firstChild,heading=document.createElement('h2'),p=document.createElement('p');heading.textContent=s.title;p.textContent=s.text;c.append(heading,p);if(s.button){let a=document.createElement('a');a.className='cta';a.href=s.category?'/?cat='+encodeURIComponent(s.category)+'#catalogue':'#catalogue';a.textContent=s.button+' →';c.append(a)}if(s.image){let img=document.createElement('img');img.src=s.image;img.alt=s.title;node.append(img)}home.append(node)}let map={hero,catalogue:cat,story,delivery:ticker,orderGuide:document.getElementById('cebo-order-guide')};home.querySelectorAll('.theme-custom').forEach(s=>map[s.dataset.sectionId]=s);for(let id of ceBoSectionOrder(t.sectionOrder))if(map[id])home.append(map[id]);for(let [id,node] of Object.entries(map))if(node)node.hidden=t.hiddenSections.includes(id)||(id==='delivery'&&!t.deliveryTickerText&&!t.deliveryTickerCarrier)||(id!=='catalogue'&&(location.pathname==='/promotions'||new URLSearchParams(location.search).has('favoris')))}
let footer=document.querySelector('.footer');if(footer){let els=footer.querySelectorAll(':scope > div');if(els[1]){els[1].querySelector('span').textContent=t.footerTitle;els[1].querySelector('p').textContent=t.footerText;els[1].querySelector('p').style.whiteSpace='pre-line'}if(els[2])els[2].querySelector('p').textContent=t.footerTagline;let news=footer.querySelector('form');if(news)news.hidden=!t.showNewsletter}
root.dataset.showHomeSelection=String(t.showHomeSelection!==false);
applyShopCopy(document,t);
applyCeBoButtonLabels(t)}
function specialCatalogueTitle(){
 const query=new URLSearchParams(location.search);
 return location.pathname==='/promotions'||['cat','promos','masques','favoris','new','brand','search'].some(key=>query.has(key))||
  document.getElementById('search')?.classList.contains('open');
}
function applyCeBoButtonLabels(t=currentTheme){if(!t)return;document.querySelectorAll('.product .add,#detailAdd').forEach(b=>b.textContent=t.cartLabel);let buy=document.querySelector('#buy');if(buy)buy.textContent=t.buyLabel;let cat=document.querySelector('#catalogueTitle');if(cat&&!specialCatalogueTitle()&&!new URLSearchParams(location.search).has('favoris')&&typeof selected!=='undefined'&&selected==='Tout'&&!sub&&(!document.getElementById('homeCategories')||document.getElementById('homeCategories').hidden))cat.textContent=t.catalogueTitle}
const appearancePreview=new URLSearchParams(location.search).get('preview')==='appearance';
let receivedPreviewTheme=null,previewBooted=false;
function previewSender(){return window.parent!==window?window.parent:window.opener}
function applyPreviewTheme(t){if(!t||!t.colors)return;receivedPreviewTheme=t;if(!previewBooted)return;try{clearTimeout(typeof slideTimer!=='undefined'?slideTimer:null);applyCeBoAppearance(t);previewSender()?.postMessage({type:'CEBO_APPLIED'},location.origin)}catch(e){console.error('Aperçu CÉBO',e)}}
function finishAppearancePreview(){if(!appearancePreview)return;previewBooted=true;try{if(!receivedPreviewTheme){let raw=sessionStorage.getItem('ceboAppearancePreview')||localStorage.getItem('ceboAppearancePreview');if(raw)receivedPreviewTheme=JSON.parse(raw)}}catch(e){}if(receivedPreviewTheme)applyPreviewTheme(receivedPreviewTheme);previewSender()?.postMessage({type:'CEBO_READY'},location.origin)}
if(new URLSearchParams(location.search).has('preview')){document.addEventListener('click',e=>{if(e.target.closest('.product .add,#detailAdd,#buy,#checkout,.heart,.icons button[aria-label="Favoris"],.icons button[aria-label="Panier"]')){e.preventDefault();e.stopImmediatePropagation()}},true)}if(appearancePreview){window.addEventListener('message',e=>{if(e.origin===location.origin&&e.source===previewSender()&&e.data?.type==='CEBO_PREVIEW')applyPreviewTheme(e.data.theme)});window.addEventListener('storage',e=>{if(e.key==='ceboAppearancePreview'&&e.newValue)try{applyPreviewTheme(JSON.parse(e.newValue))}catch(err){}})}



function activeProductDiscount(p){let items=p.variants?.length?p.variants.filter(v=>v.available!==false):[p];return Math.max(0,...items.filter(v=>Number.isFinite(v.price)&&v.price>=0&&v.originalPrice>v.price).map(v=>Math.round(100*(v.originalPrice-v.price)/v.originalPrice)))}
let showcaseCatalogue=[];
function shuffleShowcaseCatalogue(catalogue){
 const products=catalogue.filter(product=>product.visible&&product.img);
 for(let i=products.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [products[i],products[j]]=[products[j],products[i]];
 }
 return products;
}
function showcaseProducts(ad){
 const byId=new Map(showcaseCatalogue.map(product=>[product.id,product]));
 const picked=ad.productSource==='manual'?(ad.productIds||[]).filter(id=>byId.has(id)):[];
 const ids=[...new Set([...picked,...byId.keys()])].slice(0,4);
 return ids.map(id=>byId.get(id));
}
function renderAdShowcase(photo,ad){
 photo.replaceChildren();
 const products=ad.layout==='showcase'?showcaseProducts(ad):[];
 photo.classList.toggle('hero-showcase',Boolean(products.length));
 if(!products.length){
  photo.setAttribute('role','img');
  photo.setAttribute('aria-label',tCebo(ad.title||'Table élégante en céramique'));
  photo.style.backgroundImage='url("'+(ad.image||'/hero.jpg')+'")';
  return;
 }
 photo.removeAttribute('role');
 photo.removeAttribute('aria-label');
 photo.style.backgroundImage='';
 const grid=document.createElement('div');
 grid.className='hero-showcase-grid';
 grid.dataset.count=String(products.length);
 grid.dataset.moveCards=String(products.length===4&&(ad.moveCards??ad.animate!==false));
 for(const product of products){
  const slot=document.createElement('div');
  slot.className='hero-showcase-slot';
  const card=document.createElement('a'),image=document.createElement('img'),name=document.createElement('span');
  card.className='hero-showcase-card';
  card.href=adminStorefrontURL(url(product));
  image.src=catalogueImage(product.img);
  image.alt='';
  image.decoding='async';
  name.textContent=productText(product,'name');
  card.append(image,name);
  slot.append(card);
  grid.append(slot);
 }
 photo.append(grid);
}
function setupHeroCarousel(config,products=[],catalogue){
 if(catalogue)showcaseCatalogue=shuffleShowcaseCatalogue(catalogue);
 const hero=document.querySelector('.hero');
 if(!hero)return;
 const copy=hero.querySelector('.hero-copy');
 const photo=hero.querySelector('.hero-photo');
 hero.querySelectorAll('.hero-manual,.hero-promo-price').forEach(node=>node.remove());
 const slides=(Array.isArray(config.adverts)?config.adverts:[config.advert]).filter(ad=>ad?.enabled);
 const arabic=typeof ceboLanguage!=='undefined'&&ceboLanguage==='ar';
 const featuredOffer=products.reduce((best,product)=>{
  const items=product.variants?.length?product.variants:[product];
  for(const item of items){
   if(item.available===false||!Number.isFinite(item.price)||item.price<0||item.originalPrice<=item.price)continue;
   const percent=Math.round(100*(item.originalPrice-item.price)/item.originalPrice);
   if(percent>(best?.percent||0))best={product,item,percent};
  }
  return best;
 },null);
 if(featuredOffer&&ceBoTheme(config).showAutomaticPromotion){
  const {product,item,percent}=featuredOffer;
  const productTitle=productText(product,'name');
  if(!slides.length)slides.push({
   eyebrow:copy.querySelector('.eyebrow').textContent,title:copy.querySelector('h1').innerText,
   subtitle:copy.querySelector('p').textContent,button:copy.querySelector('.cta').textContent.trim(),
   destination:'#catalogue',image:ceBoTheme(config).hero.image||'/hero.jpg'
  });
  slides.unshift({
   offer:item,eyebrow:(arabic?'عرض خاص':'OFFRE DU MOMENT')+' · −'+percent+' %',
   title:productTitle==='Casserole FAM inox 18/10'?productTitle+' ':productTitle,subtitle:item===product?'':tCebo(item.name),
   button:arabic?'اكتشف العروض':'Voir les promotions',destination:promoUrl(product.cat),
   image:item.img||product.img||'/hero.jpg'
  });
 }
 let index=0,indicator;
 function show(animate=false){
  const ad=slides[index];
  hero.dataset.animate=String(ad.animate!==false);
  hero.classList.toggle('hero-actual-promotion',Boolean(ad.offer));
  if(indicator)indicator.textContent=(index+1)+' / '+slides.length;
  copy.querySelector('.hero-promo-price')?.remove();
  copy.querySelector('.eyebrow').textContent=tCebo(ad.eyebrow||'CÉBO');
  copy.querySelector('h1').textContent=tCebo(ad.title||'La beauté des instants simples.');
  const subtitle=copy.querySelector('p');
  subtitle.textContent=tCebo(ad.subtitle||'');
  subtitle.hidden=!ad.subtitle;
  const button=copy.querySelector('.cta');
  setHeroButtonLabel(button,tCebo(ad.button||'Découvrir'));
  button.href=ad.destination||(ad.category?'/?cat='+encodeURIComponent(ad.category)+'#catalogue':'#catalogue');
  renderAdShowcase(photo,ad);
  if(ad.offer){
   const price=document.createElement('div');
   price.className='hero-promo-price';
   const original=document.createElement('del');
   const current=document.createElement('strong');
   original.textContent=money(ad.offer.originalPrice);
   current.textContent=money(ad.offer.price);
   price.append(original,current);
   button.before(price);
  }
  if(animate&&ad.animate!==false&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   photo.animate?.([{opacity:.55},{opacity:1}],{duration:360,easing:'ease-out'});
   copy.querySelector('h1').animate?.([{opacity:.6,translate:'0 8px'},{opacity:1,translate:'0 0'}],{
    duration:330,easing:'ease-out'
   });
  }
 }
 if(slides.length)show();
 if(slides.length>1){
  const controls=document.createElement('div');
  controls.className='hero-manual';
  const labels=arabic?['السابق','التالي']:['Précédente','Suivante'];
  indicator=document.createElement('span');
  indicator.className='hero-slide-index';
  indicator.setAttribute('role','status');
  indicator.textContent='1 / '+slides.length;
  [-1,1].forEach((offset,i)=>{
   const button=document.createElement('button');
   button.type='button';
   button.setAttribute('aria-label',labels[i]);
   const arrow=document.createElement('span');
   arrow.className='cebo-direction';
   arrow.setAttribute('aria-hidden','true');
   arrow.textContent=offset<0?'←':'→';
   button.append(arrow);
   button.onclick=()=>{index=(index+offset+slides.length)%slides.length;show(true)};
   controls.append(button);
  });
  controls.children[1].before(indicator);
  copy.append(controls);
 }
}

if(new URLSearchParams(location.search).get('preview')==='ads'&&window.parent!==window){window.addEventListener('message',e=>{if(e.origin!==location.origin||e.source!==window.parent||e.data?.type!=='CEBO_AD_PREVIEW')return;let a=e.data.adverts||[],index=Math.max(0,Math.min(a.length-1,Number(e.data.index)||0)),selected=a[index];if(e.data.all&&a.some(x=>x.enabled))setupHeroCarousel({adverts:a,carousel:e.data.carousel});else if(selected)setupHeroCarousel({adverts:[{...selected,enabled:true}],carousel:{...e.data.carousel,autoplay:false}});});document.addEventListener('click',e=>{if(e.target.closest('.hero a'))e.preventDefault()},true)}
