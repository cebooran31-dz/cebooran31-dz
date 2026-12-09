document.addEventListener("error",e=>{let im=e.target;if(im instanceof HTMLImageElement&&/\/small-[^/]+\.webp$/.test(im.src))im.src=im.src.replace("/small-","/").replace(/\.webp$/,".jpg")},true);
function productHoverPhoto(p){if(p.hoverPhoto==='none'||(!p.hoverPhoto&&!['agara-crepiere-28','coffret-tasses-floral'].includes(p.id)))return '';if(p.hoverImage)return p.hoverImage;if(/^[0-9]$/.test(p.hoverPhoto||''))return p.photos?.[Number(p.hoverPhoto)]||'';return (p.photos||[]).find(im=>im&&im!==p.img)||p.variants?.find(v=>v.img&&v.img!==p.img)?.img||''}
function catalogueImage(src){if(typeof src!=="string"||!/^\/[a-zA-Z0-9._-]+\.jpg$/.test(src))return src;return "/small-"+src.slice(1).replace(/\.jpg$/,".webp")}
const el=id=>document.getElementById(id),esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),money=n=>new Intl.NumberFormat('fr-DZ').format(n)+' DA',params=new URLSearchParams(location.search),productId=document.body.dataset.product||params.get('id')||location.pathname.match(/^\/produit-([\w-]+)\.html$/)?.[1]||'',detail=!!productId||location.pathname.endsWith('/produit.html'),url=a=>'/produit-'+encodeURIComponent(a.id)+'.html',catUrl=(c,s='')=>'/?cat='+encodeURIComponent(c)+(s?'&sub='+encodeURIComponent(s):'')+'#catalogue';
const hasPrice=p=>Number.isFinite(p?.price),pricePending=()=>'<span class="price-caption">'+esc(tCebo('Contactez CÉBO pour connaître le prix'))+'</span>',variantPrice=p=>{if(p.variants.length){let prices=p.variants.filter(v=>v.available!==false&&hasPrice(v)).map(v=>v.price);return prices.length?((new Set(prices).size>1)?'<span class="price-caption">'+(ceboLanguage==='ar'?'ابتداءً من':'À partir de')+'</span>':'')+'<strong class="price-amount">'+money(Math.min(...prices))+'</strong>':pricePending()}return priceHTML(p)};
const discount=p=>hasPrice(p)&&p.originalPrice>p.price?'<span class="sale-badge">−'+Math.round(100*(p.originalPrice-p.price)/p.originalPrice)+' %</span>':'',priceHTML=(p,price=p.price)=>price===null||price===undefined?pricePending():p.originalPrice>price?'<del class="old-price">'+money(p.originalPrice)+'</del> <strong class="price-amount">'+money(price)+'</strong>':'<strong class="price-amount">'+money(price)+'</strong>';
const promoPage=location.pathname==='/promotions'||params.get('promos')==='1';
const promoUrl=category=>'/promotions'+(category&&category!=='Tout'?'?rayon='+encodeURIComponent(category):'')+'#catalogue';
let hiddenView=false;
function promotionNavigation(){
 el('cataloguePromotions')?.remove();
 if(hiddenView)return;
 const eligible=groups.filter(group=>articles.some(p=>p.visible&&activeProductDiscount(p)>0&&catalogMembership(p,group.name,'',config)));
 if(!promoPage&&!eligible.length)return;
 const nav=document.createElement('nav');
 nav.id='cataloguePromotions';
 nav.setAttribute('aria-label','Promotions par catégorie');
 const categories=eligible.filter(group=>promoPage||selected==='Tout'||group.name===selected).map(group=>[
  group.name,(promoPage?'':tCebo('Promotions')+' · ')+tCebo(group.title||group.name)
 ]);
 if(promoPage)categories.unshift(['Tout',tCebo('Toutes les offres')]);
 for(const [id,label] of categories){
  const link=document.createElement('a');
  link.href=promoUrl(id);
  link.textContent=label;
  if(promoPage&&id===selected)link.setAttribute('aria-current','page');
  nav.append(link);
 }
 if(nav.children.length)el('catalogueTitle').after(nav);
}
let articles=[],groups=[],config={},product=null,variant='',matrixSize='',selected=(promoPage?params.get('rayon')||params.get('cat'):params.get('cat'))||'Tout',sub=params.get('sub')||'',mode='',cataloguePage=Number(params.get('page'))||1,cart=JSON.parse(localStorage.ceboCart||'{}'),fav=JSON.parse(localStorage.ceboFav||'[]').map(String);
function migrateClearHandleThermosCart(){
 const finishes=['Ivoire et argenté','Ivoire et doré','Argenté miroir et doré'];
 let changed=false;
 for(const [index,finish] of finishes.entries()){
  const oldKey=clearHandleThermosIds[0]+'~'+finish,id=clearHandleThermosIds[index];
  if(!Object.hasOwn(cart,oldKey)||!articles.some(item=>item.id===id&&!item.variants.length))continue;
  cart[id]=(cart[id]||0)+cart[oldKey];
  delete cart[oldKey];
  changed=true;
 }
 if(changed)localStorage.ceboCart=JSON.stringify(cart);
}
const entry=k=>{let [id,v='']=k.split('~'),p=articles.find(a=>a.id===id),opt=v?p?.variants.find(x=>x.name===v):null;return p?.visible&&(!v||opt)&&opt?.available!==false&&hasPrice(opt||p)?{p,v,price:opt?opt.price:p.price}:null};
document.querySelector('.menu-toggle').addEventListener('mouseenter',()=>{
 if(document.documentElement.dataset.menuMode==='hover'&&matchMedia('(hover: hover) and (pointer: fine)').matches&&
    !el('menuOverlay').classList.contains('open'))toggleMenu(true);
});
function toggleMenu(open,focus=false){if(open)refreshMenuCategories();el('menuOverlay').classList.toggle('open',open);document.querySelector('.menu-toggle').setAttribute('aria-expanded',open);if(focus){if(open)el('menuOverlay').querySelector('button').focus();else document.querySelector('.menu-toggle').focus()}}
document.addEventListener('pointerdown',e=>{if(!e.target.closest('header,.menu-panel')&&el('menuOverlay').classList.contains('open'))toggleMenu(false)});
function productSpecTags(product){
 const labels=String(productText(product,'specs')||'').split(/\n/).map(line=>line.trim()).filter(Boolean);
 if(!labels.length)return '';
 return '<h3 class="theme-specs">Caractéristiques</h3><ul class="product-spec-tags theme-specs">'+
  labels.map(label=>'<li>'+esc(label)+'</li>').join('')+'</ul>';
}
function catalogueVariantControls(a){
 const count=a.variants.filter(v=>v.available!==false).length;
 const showFinishes=a.variantKind==='color'&&count>1;
 if(!showFinishes&&!['size','matrix'].includes(a.variantKind)&&a.id!=='boites-vintage-coffee-sugar')return '';
 const label=showFinishes?'<p class="catalogue-finish-label">'+(ceboLanguage==='ar'?count+' خيارات':count+(a.id==='diffuseur-home-aromatic-life-100-ml'?' parfums au choix':' finitions au choix'))+'</p>':'';
 const ensemble=showFinishes?'':'<button class="size-mini ensemble-mini" data-ensemble="true" aria-label="Voir tous les modèles" title="Voir tous les modèles" aria-pressed="true"><img loading="lazy" src="'+esc(catalogueImage(a.img))+'" alt="" class="size-thumb"></button>';
 return label+'<div class="catalogue-sizes">'+ensemble+a.variants.map((v,i)=>v.available===false?'':'<button class="size-mini" data-size="'+i+'" title="'+esc(v.name)+'" aria-label="'+esc(v.name)+'" aria-pressed="false">'+(v.img?'<img loading="lazy" decoding="async" src="'+esc(catalogueImage(v.img))+'" alt="" class="size-thumb">':esc(v.name.slice(0,1)))+'</button>').join('')+'</div>';
}
function requiresVariantSelection(product){
 return ['size','matrix'].includes(product.variantKind)||product.id==='service-the-verres-facettes';
}
const adminStorefront=params.get('mode')==='admin';
const storefrontVisit=adminStorefront?document.querySelector('meta[name="cebo-storefront-visit"]')?.content:'';
if(storefrontVisit)sessionStorage.setItem('ceboStorefrontVisit',storefrontVisit);
if(!adminStorefront)sessionStorage.removeItem('ceboStorefrontVisit');
const storefrontNonce=adminStorefront?sessionStorage.getItem('ceboStorefrontVisit'):'';
if(adminStorefront)window.addEventListener('pageshow',event=>{if(event.persisted)location.reload()});
function adminStorefrontURL(href){
 if(!adminStorefront)return href;
 const target=new URL(href,location.href);
 if(target.origin!==location.origin||!(/^\/(?:index\.html|promotions|produit(?:-[\w-]+)?\.html)?$/.test(target.pathname)))return href;
 target.searchParams.set('mode','admin');
 return target.pathname+target.search+target.hash;
}
function storefrontRequest(path,options={}){
 const headers=new Headers(options.headers);
 if(adminStorefront)headers.set('X-Cebo-Storefront-Admin','1');
 if(storefrontNonce)headers.set('X-Cebo-Admin-Visit',storefrontNonce);
 return fetch(path,{...options,headers});
}
async function storefrontDashboardEntry(){
 if(!storefrontNonce)return;
 const response=await storefrontRequest('/api/admin/continue',{method:'POST'});
 if(!response.ok)throw Error('La session admin a expiré.');
}
let storefrontAdmin=false;
async function openStorefrontProductEditor(){
 try{await storefrontDashboardEntry()}
 catch{location.assign('/admin?boutique=1');return}
 const modal=document.createElement('dialog');
 modal.setAttribute('aria-label','Modifier le produit');
 modal.style.cssText='width:min(920px,95vw);height:90dvh;max-height:90dvh;padding:0;border:1px solid #d8cdbb;border-radius:8px';
 const frame=document.createElement('iframe');
 frame.title='Formulaire de modification du produit';
 frame.style.cssText='display:block;width:100%;height:calc(100% - 48px);border:0';
 const toolbar=document.createElement('div');
 toolbar.style.cssText='height:48px;box-sizing:border-box;display:flex;justify-content:flex-end;align-items:center;padding:0 12px;background:#f4f2ed;border-bottom:1px solid #e1ddd2';
 const closeButton=document.createElement('button');
 closeButton.type='button';
 closeButton.setAttribute('aria-label','Fermer le formulaire');
 closeButton.textContent='×';
 closeButton.style.cssText='background:#fff;color:#292720;border:1px solid #cfc5b2;border-radius:4px;width:36px;height:36px;font-size:24px;line-height:1;cursor:pointer';
 const requestClose=()=>frame.contentWindow.postMessage({type:'CEBO_PRODUCT_EDIT_REQUEST_CLOSE'},location.origin);
 closeButton.addEventListener('click',requestClose);
 modal.addEventListener('cancel',event=>{
  event.preventDefault();
  requestClose();
 });
 toolbar.append(closeButton);
 frame.src='/admin?fiche='+encodeURIComponent(product.id);
 modal.append(toolbar,frame);
 function receive(event){
  if(event.origin!==location.origin||event.source!==frame.contentWindow)return;
  if(event.data?.type==='CEBO_PRODUCT_EDIT_CLOSED')modal.close();
  if(event.data?.type==='CEBO_PRODUCT_EDIT_SAVED'){
   modal.close();
   location.reload();
  }
 }
 window.addEventListener('message',receive);
 modal.addEventListener('close',()=>{
  window.removeEventListener('message',receive);
  modal.remove();
 },{once:true});
 document.body.append(modal);
 modal.showModal();
}
function attachStorefrontEditButton(){
 if(!storefrontAdmin||!detail||!product)return;
 const breadcrumb=el('detail').querySelector('.breadcrumb');
 if(!breadcrumb||el('storefrontEditProduct'))return;
 const button=document.createElement('button');
 button.type='button';
 button.id='storefrontEditProduct';
 button.className='add';
 button.style.marginInlineStart='12px';
 button.textContent='Modifier le produit';
 button.onclick=openStorefrontProductEditor;
 const visibility=document.createElement('label');
 visibility.className='storefront-visibility';
 const checkbox=document.createElement('input');
 checkbox.type='checkbox';
 checkbox.checked=product.visible;
 const status=document.createElement('span');
 status.setAttribute('role','status');
 visibility.append(checkbox,' Visible dans la boutique',status);
 checkbox.addEventListener('change',async ()=>{
  checkbox.disabled=true;
  status.textContent='';
  try{
   const response=await storefrontRequest('/api/admin/product-visibility',{
    method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({id:product.id,visible:checkbox.checked})
   });
   if(!response.ok)throw Error();
   location.reload();
  }catch{
   checkbox.checked=product.visible;
   checkbox.disabled=false;
   status.textContent='Échec de la mise à jour.';
  }
 });
 breadcrumb.after(button,visibility);
}
function detailGallery(photos,name){
 const hasGallery=photos.length>1;
 const photoLabel=tCebo('Photo du produit');
 const icon='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21M7 10.5h7M10.5 7v7"/></svg>';
 return '<div class="detail-gallery" role="group" aria-label="'+esc(photoLabel)+'"><div class="detail-image-frame">'+
  '<img id="mainPhoto" class="detail-photo" '+(photos.length?'src="'+esc(photos[0])+'" fetchpriority="high"':'hidden')+' alt="'+esc(name)+'">'+
  (!photos.length?'<p class="empty">'+esc(tCebo('Photo indisponible'))+'</p>':'')+
  '<div class="gallery-controls">'+(hasGallery?
   '<button type="button" class="gallery-control" data-gallery-step="-1" aria-label="'+esc(tCebo('Photo précédente'))+'"><span class="cebo-direction" aria-hidden="true">‹</span></button>'+
   '<span class="gallery-count" role="status">1 / '+photos.length+'</span>'+
   '<button type="button" class="gallery-control" data-gallery-step="1" aria-label="'+esc(tCebo('Photo suivante'))+'"><span class="cebo-direction" aria-hidden="true">›</span></button>':'')+
  (photos.length?'<button type="button" class="gallery-control gallery-zoom" aria-label="'+esc(tCebo('Agrandir la photo'))+'" hidden>'+icon+'</button>':'')+
  '</div></div>'+
  (hasGallery?'<div class="detail-thumbs">'+photos.map((src,index)=>
   '<button type="button" data-photo="'+index+'" aria-label="'+esc(tCebo('Photo')+' '+(index+1))+'" aria-pressed="'+(index===0)+'">'+
   '<img loading="lazy" decoding="async" src="'+esc(catalogueImage(src))+'" alt=""></button>'
  ).join('')+'</div>':'')+'</div>';
}

function bindDetailGallery(photos,product){
 if(!photos.length)return;
 const gallery=el('detail').querySelector('.detail-gallery');
 const image=el('mainPhoto'),counter=gallery.querySelector('.gallery-count');
 const thumbnails=[...gallery.querySelectorAll('[data-photo]')];
 let current=0,start;
 const show=(index,animate=true)=>{
  current=(index+photos.length)%photos.length;
  image.src=photos[current];
  if(counter)counter.textContent=(current+1)+' / '+photos.length;
  thumbnails.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===current)));
  if(animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   image.animate?.([{opacity:.58},{opacity:1}],{duration:240,easing:'ease-out'});
  }
 };
 thumbnails.forEach((button,index)=>button.onclick=()=>show(index));
 gallery.querySelectorAll('[data-gallery-step]').forEach(button=>{
  button.onclick=()=>show(current+Number(button.dataset.galleryStep));
 });
 if(photos.length>1){
  image.addEventListener('touchstart',event=>{start=event.touches.length===1?event.touches[0]:null},{passive:true});
  image.addEventListener('touchend',event=>{
   if(!start||event.touches.length)return;
   const {clientX,clientY}=event.changedTouches[0],dx=clientX-start.clientX,dy=clientY-start.clientY;
   start=null;
   if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)){
    show(current+(dx<0?1:-1)*(ceboLanguage==='ar'?-1:1));
   }
  },{passive:true});
 }
 if(product.id==='coffret-tasses-floral'&&productHoverPhoto(product)){
  image.onmouseenter=()=>{
   if(current===0&&photos[0]===product.img&&document.documentElement.dataset.cardPhotoHover!=='false')image.src=productHoverPhoto(product);
  };
  image.onmouseleave=()=>show(current,false);
 }
 const dialog=el('productPhotoZoom'),zoom=gallery.querySelector('.gallery-zoom');
 if(typeof dialog.showModal==='function'){
  zoom.hidden=false;
  zoom.onclick=()=>{
   const enlarged=dialog.querySelector('img');
   enlarged.src=image.src;
   enlarged.alt=image.alt;
   dialog.showModal();
  };
  dialog.querySelector('button').onclick=()=>dialog.close();
  dialog.onclick=event=>{if(event.target===dialog)dialog.close()};
 }
 return show;
}

function render(){if(el('favCount')){el('favCount').textContent=fav.length;el('favCount').classList.toggle('has-favorites',fav.length>0)}el('count').textContent=Object.values(cart).reduce((a,b)=>a+Number(b),0);
if(detail){el('home').hidden=true;el('detail').hidden=false;if(!product){el('detail').innerHTML='<div class="detail-wrap"><h1>Produit introuvable</h1><a href="/#catalogue">Revenir au catalogue</a></div>';return}let opt=product.variants.find(x=>x.name===variant),p=product,photos=[...new Set([opt?.img,p.img,...p.photos].filter(Boolean))];document.title=productText(p,'name')+' — CÉBO';queueMicrotask(attachStorefrontEditButton);el('detail').innerHTML='<div class="detail-wrap"><a class="breadcrumb" href="'+catUrl(p.cat)+'">← Retour au catalogue / '+esc(p.cat)+'</a><div class="detail-grid">'+detailGallery(photos,productText(p,'name'))+'<div class="detail-content"><span class="eyebrow">'+esc(p.brand+' · '+p.sub)+'</span><h1>'+esc(productText(p,'name'))+'</h1><p class="detail-price">'+(opt?priceHTML(opt):variantPrice(p))+(!opt?discount(p):discount(opt))+'</p><p class="detail-desc">'+esc(productText(p,'desc'))+'</p>'+(p.variantKind==='matrix'?(p.id==='porte-cuilleres-cygne-dore'?swanOptions(p):matrixOptions(p)):p.variants.length?'<p class="variant-label">'+(p.variantLabel?esc(tCebo(p.variantLabel)):p.id==='service-eau-floral-7-pieces'?'Motif':['boites-vintage-coffee-sugar','verres-anneau-dore-6','porte-cuilleres-cygne-dore','sucriers-dores-couvercle-cuillere','pots-miel-abeille-dore','porte-cuilleres-cygne-strass','ensemble-table-dore-deux-modeles','duo-thermos-fleurs-poignees-dorees','sucrier-blanc-deux-modeles','duo-thermos-canneles-bouton-fleur','pots-miel-imprimes','duo-thermos-blanc-dore-a-pointe','tajine-service-verre-facette','huilier-pot-fleurs-oiseau','porte-cuilleres-dores-coeur-strass','dessous-de-plat-illustres','dessous-de-plat-bambou-ceramique','dessous-de-plat-carre-bambou-ceramique','coffret-verres-anneau-12-motifs','distributeur-floral-finition-doree','distributeur-floral-effet-bois','distributeur-floral-finition-argentee'].includes(p.id)?'Modèle':p.id==='diffuseur-home-aromatic-life-100-ml'?tCebo('Parfum'):p.variantKind==='size'&&!['thermos-duo-grille-doree','thermos-duo-poignees-bois','thermos-duo-lisse-poignee-droite','duo-thermos-alpha','ensemble-table-noir-dore-noeuds','duo-thermos-couvercles-dome','duo-thermos-col-orne'].includes(p.id)?'Taille':'Coloris')+' : '+esc(tCebo(variant||'Choisissez une option'))+'</p><div class="variant-options">'+p.variants.map((v,i)=>(p.variantKind==='size'||p.id==='boites-vintage-coffee-sugar')?'<button '+(v.available===false?'disabled':'')+' class="size-option '+(v.name===variant?'selected':'')+'" data-variant="'+i+'" aria-pressed="'+(v.name===variant)+'"><span class="size-circle">'+(v.img?'<img loading="lazy" decoding="async" src="'+esc(catalogueImage(v.img))+'" alt="" class="size-thumb">':esc(v.name.slice(0,1)))+'</span><span>'+esc(tCebo(v.name))+'</span></button>':'<button '+(v.available===false?'disabled':'')+' data-variant="'+i+'" title="'+esc(v.name)+'" style="width:30px;height:30px;border:2px solid '+(v.name===variant?'#333':'#ccc')+';border-radius:50%;background:'+v.color+'"></button>').join('')+'</div><p class="variant-hint" id="variantHint"></p>':'')+'<button class="add" id="detailAdd">AJOUTER AU PANIER</button><button class="secondary" id="buy">ACHETER MAINTENANT</button><button class="secondary" id="detailFav">'+(fav.includes(p.id)?'♥ Retirer des favoris':'♡ Ajouter aux favoris')+'</button>'+productSpecTags(p)+'</div></div></div>';if(!p.visible||(opt?!hasPrice(opt):p.variants.length?!p.variants.some(v=>v.available!==false&&hasPrice(v)):!hasPrice(p))){el('detailAdd').disabled=true;el('buy').disabled=true}el('detail').querySelector('.detail-desc').insertAdjacentHTML('afterend',starGlassViews(p,opt));el('detailAdd').onclick=()=>add(p.id,variant);el('buy').onclick=()=>{if(add(p.id,variant))checkout()};el('detailFav').setAttribute('aria-pressed',String(fav.includes(p.id)));el('detailFav').onclick=()=>{favorite(p.id,el('detailFav'));let b=el('detailFav');if(b)b.classList.add('fav-pop')};el('detail').querySelectorAll('[data-matrix-size]').forEach(b=>b.onclick=()=>{matrixSize=b.dataset.matrixSize;variant='';render()});el('detail').querySelectorAll('[data-matrix-color]').forEach(b=>b.onclick=()=>{let v=p.variants.find(v=>v.size===matrixSize&&v.colorName===b.dataset.matrixColor&&v.available!==false);if(v){variant=v.name;render();el('mainPhoto').classList.add('photo-reveal')}});el('detail').querySelectorAll('[data-variant]').forEach(b=>b.onclick=()=>{variant=p.variants[Number(b.dataset.variant)].name;render();el('mainPhoto').classList.add('photo-reveal')});const showPhoto=bindDetailGallery(photos,p);if(p.variants.length&&p.img&&showPhoto){let button=document.createElement('button');button.type='button';button.className='ensemble-detail';button.textContent=tCebo('Voir la photo d’ensemble');button.onclick=()=>showPhoto(photos.indexOf(p.img));el('detail').querySelector('.detail-image-frame').after(button)}applyCeBoButtonLabels();return}
renderCatalogue();
}

function normalizedSearch(value){
 return String(value??'').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase()
  .replace(/[^\p{L}\p{N}]+/gu,' ').trim();
}

function homeSelection(products,limit){
 if(Array.isArray(config.homeSelectionIds)){
  const available=new Map(products.filter(product=>product.visible&&product.img).map(product=>[product.id,product]));
  return config.homeSelectionIds.map(id=>available.get(id)).filter(Boolean).slice(0,limit);
 }
 const recent=products.filter(p=>p.visible&&p.img&&
  (p.variants.length?p.variants.some(v=>v.available!==false&&hasPrice(v)):hasPrice(p))).reverse();
 const categories=new Set(),selection=[];
 for(const product of recent){
  if(categories.has(product.cat))continue;
  categories.add(product.cat);
  selection.push(product);
  if(selection.length===limit)return selection;
 }
 return selection.concat(recent.filter(product=>!selection.includes(product))).slice(0,limit);
}

function renderHomeCollections(){
 const tiles=el('homeCategories');
 if(tiles.childElementCount)return;
 tiles.innerHTML=HomeTiles.markup(groups, articles, {
  escape:esc, translate:tCebo, link:catUrl, allLink:'/?cat=Tout#catalogue',
  giftProductIds:config.giftProductIds, giftCoverImage:config.giftCoverImage
 });
 HomeTiles.apply(tiles, config, groups);
 applyShopCopy(tiles);
}

el('homeCategories').addEventListener('click',event=>{
 const gift = event.target.closest('.gift-tile[href]');
 if(!gift||event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||
    matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 event.preventDefault();
 if(gift.classList.contains('gift-opening'))return;
 gift.classList.add('gift-opening');
 setTimeout(()=>location.assign(gift.href),620);
});
window.addEventListener('pageshow',()=>document.querySelector('.gift-opening')?.classList.remove('gift-opening'));

function renderHomeSelection(show){
 const section=el('homeSelection'),container=el('homeSelectionProducts');
 const products=show?homeSelection(articles,4):[];
 if(products.length&&!container.childElementCount){
  container.innerHTML=products.map(p=>{
   const name=esc(productText(p,'name'));
   const canBuy=p.variants.length?p.variants.some(v=>v.available!==false&&hasPrice(v)):hasPrice(p);
   const label=esc(tCebo('AJOUTER AU PANIER'));
   return '<article class="selection-card"><a class="selection-card-link" href="'+url(p)+'">'+discount(p)+
    '<span class="selection-card-media"><img loading="lazy" decoding="async" src="'+esc(catalogueImage(p.img))+'" alt=""></span>'+
    '<span class="selection-card-title">'+name+'</span></a>'+
    '<div class="selection-card-actions"><span class="selection-card-price">'+variantPrice(p)+'</span>'+
    (canBuy?'<button class="selection-cart" type="button" data-selection-add="'+esc(p.id)+'" aria-label="'+label+' · '+name+'">'+
     '<span class="selection-cart-plus" aria-hidden="true">+</span><span class="selection-cart-label">'+label+'</span></button>':'')+
    '</div></article>';
  }).join('');
 }
 section.hidden=!show||!container.childElementCount;
}

el('homeSelectionProducts')?.addEventListener('click',event=>{
 const button=event.target.closest('[data-selection-add]');
 if(button)add(button.dataset.selectionAdd);
});

function catalogueCard(product){
 const id=esc(product.id),name=esc(productText(product,'name')),href=url(product);
 const isFavorite=fav.includes(product.id);
 const canBuy=product.variants.length?product.variants.some(v=>v.available!==false&&hasPrice(v)):hasPrice(product);
 return '<article class="product" data-product-link="'+href+'">'+discount(product)+
  '<a class="product-media" href="'+href+'"><img class="product-img" loading="lazy" decoding="async" src="'+
  esc(catalogueImage(product.img))+'" alt="'+name+'" data-other="'+esc(productHoverPhoto(product))+'"></a>'+
  '<button class="heart" type="button" data-fav="'+id+'" aria-label="'+esc(tCebo('Favoris'))+'" aria-pressed="'+
  isFavorite+'">'+(isFavorite?'♥':'♡')+'</button>'+
  '<a href="'+href+'"><h3>'+name+'</h3></a><p class="price">'+variantPrice(product)+'</p>'+
  catalogueVariantControls(product)+'<button class="add" type="button" data-add="'+id+'" '+(canBuy?'':'disabled')+
  '>AJOUTER AU PANIER</button></article>';
}

function bindCataloguePhotoSwitches(grid){
 const touch=matchMedia('(max-width: 750px), (hover: none), (pointer: coarse)').matches;
 grid.querySelectorAll('img[data-other]').forEach(img=>{
  const original=img.src,card=img.closest('.product');
  const alternate=catalogueImage(img.dataset.other);
  if(!alternate)return;
  if(!touch){
   card.onmouseenter=()=>{
    if(document.documentElement.dataset.cardPhotoHover!=='false'&&!card.dataset.selectedSize)img.src=alternate;
   };
   card.onmouseleave=()=>{if(!card.dataset.selectedSize)img.src=original};
   return;
  }
  if(document.documentElement.dataset.cardPhotoHover==='false')return;
  const media=card.querySelector('.product-media'),button=document.createElement('button');
  card.classList.add('touch-photo');
  button.type='button';
  button.className='product-photo-switch';
  card.append(button);
  let alternative=false,lastSwitch=0,start;
  const updateButton=()=>{
   button.classList.toggle('is-alt',alternative);
   button.setAttribute('aria-label',tCebo(alternative?'Photo principale':'Photo suivante'));
   button.innerHTML='<span class="cebo-direction" aria-hidden="true">'+(alternative?'‹':'›')+'</span>';
  };
  const swap=()=>{
   if(card.dataset.selectedSize)return false;
   alternative=!alternative;
   img.src=alternative?alternate:original;
   updateButton();
   lastSwitch=Date.now();
   return true;
  };
  updateButton();
  button.onclick=event=>{event.stopPropagation();swap()};
  media.addEventListener('touchstart',event=>{start=event.touches.length===1?event.touches[0]:null},{passive:true});
  media.addEventListener('touchend',event=>{
   if(!start||event.touches.length)return;
   const {clientX,clientY}=event.changedTouches[0];
   const dx=clientX-start.clientX,dy=clientY-start.clientY;
   start=null;
   if(Math.abs(dx)>35&&Math.abs(dx)>Math.abs(dy)&&swap()&&event.cancelable)event.preventDefault();
  },{passive:false});
  media.addEventListener('click',event=>{
   if(Date.now()-lastSwitch>=450)return;
   event.preventDefault();
   event.stopPropagation();
  });
 });
}

let catalogueFilters=readCatalogueFilters(params);
const catalogueFilterPanel=el('catalogueFilters'),catalogueFilterForm=el('catalogueFilterForm');
const cataloguePriceMin=el('cataloguePriceMin');
let catalogueFilterBrandSignature='';
function showCatalogueMinimumPrice(){
 const value=money(cataloguePriceMin.valueAsNumber);
 el('cataloguePriceMinAmount').textContent=value;
 cataloguePriceMin.setAttribute('aria-valuetext',value);
}
function setCatalogueFilterFields(){
 const fields=catalogueFilterForm.elements;
 const min=catalogueFilters.min??0;
 cataloguePriceMin.max=Math.max(Number(cataloguePriceMin.max),min);
 cataloguePriceMin.value=min;
 showCatalogueMinimumPrice();
 fields.priceMax.value=catalogueFilters.max??'';
 fields.filterBrand.value=catalogueFilters.brand;
 fields.filterSort.value=catalogueFilters.sort;
}
function renderCatalogueFilterPanel(list,categoryHome){
 el('catalogueFilterStart').hidden=!categoryHome;
 catalogueFilterPanel.hidden=categoryHome||hiddenView;
 if(catalogueFilterPanel.hidden)return;
 let sliderMax=Math.max(1,catalogueFilters.min??0);
 for(const product of list){
  const {price}=catalogueOffer(product);
  sliderMax=Math.max(sliderMax,Math.ceil(price??0));
 }
 cataloguePriceMin.max=Math.min(sliderMax,Number.MAX_SAFE_INTEGER);
 showCatalogueMinimumPrice();
 const brands=[...new Set([...list.map(product=>product.brand),catalogueFilters.brand].filter(Boolean))]
  .sort((a,b)=>a.localeCompare(b,'fr'));
 const signature=JSON.stringify(brands);
 if(signature!==catalogueFilterBrandSignature){
  const select=catalogueFilterForm.elements.filterBrand;
  const previous=select.value||catalogueFilters.brand;
  select.replaceChildren(new Option(tCebo('Toutes les marques'),''),
   ...brands.map(brand=>new Option(brand,brand)));
  select.value=brands.includes(previous)?previous:'';
  catalogueFilterBrandSignature=signature;
 }
 const count=countCatalogueFilters(catalogueFilters);
 el('catalogueFilterCount').textContent=count?'('+count+')':'';
}
function applyCatalogueFilters(filters){
 catalogueFilters=filters;
 cataloguePage=1;
 history.replaceState(history.state,'',writeCatalogueFilters(new URL(location.href),filters));
 el('catalogueFilterError').hidden=true;
 renderCatalogue();
}
setCatalogueFilterFields();
cataloguePriceMin.addEventListener('input',showCatalogueMinimumPrice);
catalogueFilterPanel.open=params.get('filtres')==='1';
catalogueFilterForm.addEventListener('submit',event=>{
 event.preventDefault();
 const fields=catalogueFilterForm.elements;
 const min=cataloguePriceLimit(fields.priceMin.value)||null,max=cataloguePriceLimit(fields.priceMax.value);
 if(min!==null&&max!==null&&min>max){
  const error=el('catalogueFilterError');
  error.textContent=tCebo('Le prix minimum doit être inférieur ou égal au prix maximum.');
  error.hidden=false;
  fields.priceMax.focus();
  return;
 }
 applyCatalogueFilters({min,max,brand:fields.filterBrand.value,
  sort:fields.filterSort.value});
 catalogueFilterPanel.open=false;
 catalogueFilterPanel.querySelector('summary').focus({preventScroll:true});
});
el('catalogueFilterReset').addEventListener('click',()=>{
 applyCatalogueFilters({...defaultCatalogueFilters});
 setCatalogueFilterFields();
});

function renderCatalogue(){
 const searchOpen=el('search').classList.contains('open');
 const query=normalizedSearch(el('query').value);
 const terms=query?query.split(' '):[];
 const brand=searchOpen?'':(params.get('brand')||'').toLowerCase();
 const isNew=params.get('new')==='1';
 const favorites=params.has('favoris');
 const categoryHome=!promoPage&&!hiddenView&&!favorites&&!searchOpen&&!query&&selected==='Tout'&&!sub&&
  !countCatalogueFilters(catalogueFilters)&&!['cat','brand','new','search','filtres'].some(key=>params.has(key));
 const grid=el('products'),summary=el('catalogueSummary'),title=el('catalogueTitle');
 let titleText=sub||groups.find(group=>group.cat===selected)?.title||'Nos essentiels';
 let list=articles.filter(p=>{
  if(Boolean(p.visible)===hiddenView||!catalogMembership(p,selected,sub,config)||(brand&&p.brand.toLowerCase()!==brand))return false;
  if(!terms.length)return true;
  const text=normalizedSearch([p.name,productText(p,'name'),p.brand,p.cat,p.sub].join(' '));
  return terms.every(term=>text.includes(term));
 });
 if(promoPage){
  list=list.filter(p=>p.visible&&activeProductDiscount(p)>0);
  titleText='Les promotions';
 }else if(favorites){
  list=list.filter(p=>fav.includes(p.id));
  titleText='Mes favoris';
 }else if(hiddenView)titleText='Produits masqués';
 else if(searchOpen)titleText=query?'Résultats de recherche':'Rechercher un article';
 else if(isNew)titleText='Nouveautés';
 else if(categoryHome)titleText=shopCopy('homeCategoriesTitle');
 else if(selected===HomeTiles.giftCategory.name)titleText=shopCopy('giftTitle');
 else if(selected==='Tout'&&!sub)titleText=currentTheme?.catalogueTitle||config.appearance?.catalogueTitle||'Nos essentiels';
 else if(brand)titleText=params.get('brand');
 const giftPage=selected===HomeTiles.giftCategory.name;
 if(categoryHome)title.dataset.ceboCopy='homeCategoriesTitle';
 else if(giftPage&&!searchOpen&&!promoPage)title.dataset.ceboCopy='giftTitle';
 else delete title.dataset.ceboCopy;
 const heading=tCebo(titleText);
 title.textContent=heading==='Nos essentiels'?'           Nos essentiels':heading;

 if(isNew)list.reverse();
 else if(selected==='Tout'&&!sub&&!query)list.sort((a,b)=>Number(b.featured)-Number(a.featured));
 const groupFamilies=!promoPage&&!hiddenView&&!searchOpen&&!brand&&!isNew&&!favorites;
 if(!params.has('new')&&!favorites)list=orderCatalogProducts(list,selected,sub,config,groupFamilies);
 renderCatalogueFilterPanel(list,categoryHome);
 if(!hiddenView)list=filterCatalogueProducts(list,catalogueFilters);
 promotionNavigation();
 el('catalogueHomeLink').hidden=categoryHome||promoPage||hiddenView||favorites;
 el('homeCategories').hidden=!categoryHome;
 if(categoryHome)renderHomeCollections();
 renderHomeSelection(categoryHome);

 const total=list.length;
 summary.hidden=categoryHome;
 summary.textContent=ceboLanguage==='ar'?total+' منتج':total+(total===1?' article':' articles');
 el('clearSearch').hidden=!el('query').value;
 const pageSize=Math.max(1,Math.min(400,Number(config.cataloguePageSize)||20));
 const byPages=config.cataloguePaginationMode==='pages';
 const pages=byPages?Math.max(1,Math.ceil(total/400),Math.min(total,Number(config.catalogueTargetPages)||2)):Math.max(1,Math.ceil(total/pageSize));
 cataloguePage=Math.max(1,Math.min(pages,cataloguePage));
 renderCataloguePagination(pages);
 el('cataloguePagination').hidden=categoryHome||pages===1;
 grid.hidden=categoryHome;
 if(categoryHome){grid.replaceChildren();return}
 const page=byPages?list.slice(Math.floor((cataloguePage-1)*total/pages),Math.floor(cataloguePage*total/pages)):
  list.slice((cataloguePage-1)*pageSize,cataloguePage*pageSize);
 const grouped=groupFamilies&&!catalogueFilters.sort&&(
  catalogueFamilySorting(selected,sub,config)||(selected==='Vaisselle'&&!sub)
 );
 const showFamilies=grouped&&new Set(list.map(item=>catalogueFamily(item,selected,sub,config).label)).size>1;
 let previousFamily='';
 const cards=page.map(item=>{
  const card=catalogueCard(item);
  if(!showFamilies)return card;
  const family=catalogueFamily(item,selected,sub,config);
  if(family.label===previousFamily)return card;
  previousFamily=family.label;
  const label=ceboLanguage==='ar'&&family.arabic?family.arabic:tCebo(family.label);
  return '<h3 class="catalogue-family-title">'+esc(label)+'</h3>'+card;
 }).join('');
 grid.innerHTML=page.length?cards:
  '<p class="empty'+(favorites?' catalogue-empty-favorites':'')+'">'+esc(tCebo(!hiddenView&&countCatalogueFilters(catalogueFilters)
   ?'Aucun article ne correspond à ces filtres.':favorites?'Vous n’avez encore ajouté aucun article à vos favoris.':
   query?'Aucun article ne correspond à votre recherche.':giftPage?shopCopy('giftEmpty'):'Aucun article disponible dans cette sélection.'))+
  (favorites&&!countCatalogueFilters(catalogueFilters)?' <a href="/#catalogue">'+esc(tCebo('Découvrir les produits'))+'</a>':'')+'</p>';
 bindCataloguePhotoSwitches(grid);
 applyCeBoButtonLabels();
}

el('products').addEventListener('click',e=>{let size=e.target.closest('[data-size],[data-ensemble]');if(size){let card=size.closest('.product'),p=articles.find(a=>url(a)===card.dataset.productLink),v=p?.variants[Number(size.dataset.size)];if(p&&(size.hasAttribute('data-ensemble')||card.dataset.selectedSize===v?.name)){delete card.dataset.selectedSize;card.querySelector('.product-img').src=catalogueImage(p.img);card.querySelector('.price').innerHTML=variantPrice(p);card.querySelector('[data-add]').disabled=!p.variants.some(option=>option.available!==false&&hasPrice(option));card.querySelectorAll('[data-size],[data-ensemble]').forEach(x=>x.setAttribute('aria-pressed',String(x.hasAttribute('data-ensemble'))));return}if(v){card.dataset.selectedSize=v.name;let img=card.querySelector('img');img.src=catalogueImage(v.img||p.img);img.classList.remove('photo-reveal');void img.offsetWidth;img.classList.add('photo-reveal');card.querySelector('.price').innerHTML=priceHTML(v);card.querySelector('[data-add]').disabled=v.available===false||!hasPrice(v);card.querySelectorAll('[data-size],[data-ensemble]').forEach(x=>x.setAttribute('aria-pressed',String(x===size)))}return}let b=e.target.closest('[data-add],[data-fav]');if(b){if(b.dataset.add)add(b.dataset.add,b.closest('.product')?.dataset.selectedSize||'');else favorite(b.dataset.fav,b);return}let card=e.target.closest('[data-product-link]');if(card&&!e.target.closest('a,button'))(showCeboLoading(),location.assign(card.dataset.productLink))});
function save(){localStorage.ceboCart=JSON.stringify(cart);localStorage.ceboFav=JSON.stringify(fav);render()}
function add(id,v=''){let p=articles.find(a=>a.id===id);if(!p?.visible)return false;if(!v&&p?.variants?.length){if(detail){if(requiresVariantSelection(p)){el('variantHint').textContent='Choisissez une option disponible avant d’ajouter au panier.';return false}v=p.variants[0].name}else{showCeboLoading();location.href=adminStorefrontURL(url(p));return false}}if(!hasPrice(v?p?.variants.find(x=>x.name===v):p))return false;if(v&&p?.variants.find(x=>x.name===v)?.available===false)return false;let key=id+(v?'~'+v:'');cart[key]=(cart[key]||0)+1;save();openPanel('panier');return true}
function favorite(id,source){let adding=!fav.includes(id),rect=source?.getBoundingClientRect();fav=adding?[...fav,id]:fav.filter(x=>x!==id);save();if(adding&&rect)animateFavorite(rect);if(mode==='favoris')openPanel(mode)}
function animateFavorite(rect){let target=document.querySelector('.header-favorites'),icon=target?.querySelector('svg'),badge=el('favCount');if(!icon||!badge)return;let finish=()=>{for(let node of [target,badge]){node.classList.remove('favorite-arrival');void node.offsetWidth;node.classList.add('favorite-arrival')}};if(matchMedia('(prefers-reduced-motion: reduce)').matches){finish();return}let dest=icon.getBoundingClientRect(),x=rect.left+rect.width/2,y=rect.top+rect.height/2,dx=dest.left+dest.width/2-x,dy=dest.top+dest.height/2-y,heart=document.createElement('span');heart.className='flying-favorite-heart';heart.setAttribute('aria-hidden','true');heart.textContent='♥';heart.style.left=x+'px';heart.style.top=y+'px';document.body.append(heart);let a=heart.animate([{transform:'translate(-50%,-50%) scale(.7)',opacity:0},{transform:'translate(-50%,-50%) scale(1.25)',opacity:1,offset:.16},{transform:'translate(calc(-50% + '+dx*.48+'px),calc(-50% + '+(dy*.48-45)+'px)) scale(1.05)',opacity:1,offset:.55},{transform:'translate(calc(-50% + '+dx+'px),calc(-50% + '+dy+'px)) scale(.65)',opacity:.95}],{duration:720,easing:'cubic-bezier(.25,.7,.25,1)',fill:'forwards'});a.onfinish=()=>{heart.remove();finish()};a.oncancel=()=>heart.remove()}

function qty(k,d){cart[k]+=d;if(cart[k]<=0)delete cart[k];save();openPanel('panier')}
let panelTrigger=null;
function openPanel(nextMode){
 const drawer=el('drawer'),body=el('panelBody');
 const wasOpen=drawer.classList.contains('open'),active=document.activeElement;
 const action=active?.dataset;
 if(!wasOpen)panelTrigger=active;
 mode=nextMode;
 const isCart=mode==='panier';
 drawer.classList.add('open');
 el('cartBtn').setAttribute('aria-expanded',String(isCart));
 el('panelTitle').textContent=(isCart?shopCopy('cartTitle'):tCebo('Vos favoris'));
 const items=(isCart?Object.keys(cart):fav).map(key=>({key,item:entry(key)})).filter(({item})=>item);
 let subtotal=0;
 body.innerHTML=items.map(({key,item})=>{
  const p=item.p,name=productText(p,'name'),photo=p.variants.find(v=>v.name===item.v)?.img||p.img;
  const quantity=cart[key];
  if(isCart)subtotal+=item.price*quantity;
  const qtyControls='<button type="button" data-minus="'+esc(key)+'" aria-label="'+esc(tCebo('Diminuer la quantité')+' · '+name)+'">−</button>'+
   '<span>'+quantity+'</span><button type="button" data-plus="'+esc(key)+'" aria-label="'+
   esc(tCebo('Augmenter la quantité')+' · '+name)+'">+</button>';
  return '<div class="row cart-product-row"><a class="cart-product-photo" href="'+url(p)+'"><img loading="lazy" decoding="async" src="'+
   esc(catalogueImage(photo))+'" alt="'+esc(name)+'"></a><div class="cart-product-info"><a href="'+url(p)+'">'+
   esc(name)+(item.v?' · '+esc(tCebo(item.v)):'')+'</a><br><small>'+money(item.price)+'</small></div><div>'+
   (isCart?qtyControls:'<button type="button" data-remove="'+esc(key)+'">'+esc(tCebo('Retirer'))+'</button>')+'</div></div>';
 }).join('')||'<p class="panel-empty">'+esc((isCart?shopCopy('cartEmpty'):tCebo('Votre sélection est vide.')))+
  '</p><a class="cta" href="/#catalogue">'+esc(tCebo('Découvrir les produits'))+'</a>';
 if(isCart&&items.length){
  body.insertAdjacentHTML('beforeend','<div class="cart-summary"><div class="cart-total"><span>'+esc(tCebo('Sous-total'))+
   '</span><span>'+money(subtotal)+'</span></div><button type="button" class="add" id="checkout">'+
   esc(shopCopy('cartCheckout'))+'</button></div>');
  el('checkout').onclick=checkout;
 }
 const buttons=[...body.querySelectorAll('[data-minus],[data-plus],[data-remove]')];
 for(const button of buttons){
  const {minus,plus,remove}=button.dataset;
  button.onclick=()=>remove?favorite(remove):qty(plus||minus,plus?1:-1);
 }
 const actionKey=action?.minus?'minus':action?.plus?'plus':action?.remove?'remove':null;
 if(!wasOpen||actionKey){
  const same=actionKey&&buttons.find(button=>button.dataset[actionKey]===action[actionKey]);
  (same||drawer.querySelector('.close')).focus({preventScroll:true});
 }
}
function checkout(){if(Object.keys(cart).length)location.href=adminStorefrontURL('/?checkout=1')}
const algerianWilayas=[{"code":1,"name":"Adrar","communes":["Adrar","Akabli","Aoulef","Bouda","Fenoughil","In Zghmir","Ouled Ahmed Timmi","Reggane","Sali","Sebaa","Tamantit","Tamest","Timekten","Tit","Tsabit","Zaouiet Kounta"]},{"code":2,"name":"Chlef","communes":["Abou El Hassane","Ain Merane","Benairia","Beni  Bouattab","Beni Haoua","Beni Rached","Boukadir","Bouzeghaia","Breira","Chettia","Chlef","Dahra","El Hadjadj","El Karimia","El Marsa","Harchoun","Herenfa","Labiod Medjadja","Moussadek","Oued Fodda","Oued Goussine","Oued Sly","Ouled Abbes","Ouled Ben Abdelkader","Ouled Fares","Oum Drou","Sendjas","Sidi Abderrahmane","Sidi Akkacha","Sobha","Tadjena","Talassa","Taougrit","Tenes","Zeboudja"]},{"code":3,"name":"Laghouat","communes":["Ain Madhi","Benacer Benchohra","El Assafia","El Haouita","Hassi Delaa","Hassi R’Mel","Kheneg","Ksar El Hirane","Laghouat","Sidi Makhlouf","Tadjemout","Tadjrouna"]},{"code":4,"name":"Oum El Bouaghi","communes":["Ain Babouche","Ain Beida","Ain Diss","Ain Fekroun","Ain Kercha","Ain M'lila","Ain Zitoun","Behir Chergui","Berriche","Bir Chouhada","Dhalaa","El Amiria","El Belala","El Djazia","El Fedjoudj Boughrara Sa","El Harmilia","Fkirina","Hanchir Toumghani","Ksar Sbahi","Meskiana","Oued Nini","Ouled Gacem","Ouled Hamla","Ouled Zouai","Oum El Bouaghi","Rahia","Sigus","Souk Naamane","Zorg"]},{"code":5,"name":"Batna","communes":["Ain Djasser","Ain Touta","Ain Yagout","Arris","Batna","Beni Fedhala El Hakania","Boulhilat","Boumagueur","Boumia","Bouzina","Chemora","Chir","Djerma","El Hassi","Elmadher","Fesdis","Foum Toub","Ghassira","Gosbat","Guigba","Hidoussa","Ichmoul","Inoughissene","Kimmel","Ksar Belezma","Larbaa","Lazrou","Lemsane","Maafa","Menaa","Merouana","N’Gaous","Oued Chaaba","Oued El Ma","Oued Taga","Ouled Aouf","Ouled Fadel","Ouled Sellem","Ouled Si Slimane","Ouyoun El Assafir","Rahbat","Ras El Aioun","Sefiane","Seriana","Talkhamt","Taxlent","Tazoult","Teniet El Abed","Tighanimine","Tigherghar","Timgad","T’Kout","Zana El Beida"]},{"code":6,"name":"Bejaia","communes":["Adekar","Ait R'zine","Ait-Smail","Akbou","Akfadou","Amalou","Amizour","Aokas","Barbacha","Bejaia","Beni Djellil","Beni K'sila","Beni-Mallikeche","Benimaouche","Boudjellil","Bouhamza","Boukhelifa","Chellata","Chemini","Darguina","Dra El Caid","El Kseur","Fenaia Il Maten","Feraoun","Ighil-Ali","Ighram","Kendira","Kherrata","Leflaye","M'cisna","Melbou","Oued Ghir","Ouzellaguen","Seddouk","Sidi Ayad","Sidi-Aich","Smaoun","Souk El Tenine","Souk Oufella","Tala Hamza","Tamokra","Tamridjet","Taourit Ighil","Taskriout","Tazmalt","Tibane","Tichy","Tifra","Timezrit","Tinebdar","Tizi-N'berber","Toudja"]},{"code":7,"name":"Biskra","communes":["Ain Naga","Biskra","Bordj Ben Azzouz","Bouchagroun","Chetma","El Feidh","El Ghrous","El Hadjeb","El Haouch","Foughala","Khangat Sidi Nadji","Lichana","Lioua","Mekhadma","Meziraa","M’Chouneche","M’Lili","Oumache","Ourlal","Sidi Okba","Tolga","Zeribet El Oued"]},{"code":8,"name":"Bechar","communes":["Abadla","Bechar","Beni-Ounif","Boukais","Erg-Ferradj","Kenadsa","Lahmar","Machraa-Houari-Boumediene","Meridja","Mogheul","Tabelbala","Taghit"]},{"code":9,"name":"Blida","communes":["Ain Romana","Beni Mered","Beni-Tamou","Benkhelil","Blida","Bouarfa","Boufarik","Bougara","Bouinan","Chebli","Chiffa","Chrea","Djebabra","El-Affroun","Guerrouaou","Hammam Elouane","Larbaa","Meftah","Mouzaia","Oued  Djer","Oued El Alleug","Ouled Slama","Ouled Yaich","Souhane","Soumaa"]},{"code":10,"name":"Bouira","communes":["Aghbalou","Ahl El Ksar","Ain El Hadjar","Ain Laloui","Ain Turk","Ain-Bessem","Ait Laaziz","Aomar","Ath Mansour","Bechloul","Bir Ghbalou","Bordj Okhriss","Bouderbala","Bouira","Boukram","Chorfa","Dechmia","Dirah","Djebahia","El Adjiba","El Asnam","El Hachimia","El Khabouzia","El-Hakimia","El-Mokrani","Guerrouma","Hadjera Zerga","Haizer","Hanif","Kadiria","Lakhdaria","M Chedallah","Maala","Maamora","Mezdour","Oued El Berdi","Ouled Rached","Raouraoua","Ridane","Saharidj","Souk El Khemis","Sour El Ghozlane","Taghzout","Taguedite","Z'barbar (El Isseri )"]},{"code":11,"name":"Tamanrasset","communes":["Abelsa","Ain Amguel","Idles","Tamanrasset","Tazrouk"]},{"code":12,"name":"Tebessa","communes":["Ain Zerga","Bedjene","Bekkaria","Bir Dheheb","Bir Mokkadem","Boukhadra","Boulhaf Dyr","Cheria","El Aouinet","El Kouif","El Ma Labiod","El Meridj","El Mezeraa","El Ogla","Gourrigueur","Hammamet","Lahouidjbet","Morsott","Ouenza","Oum Ali","Safsaf El Ouesra","Stah Guentis","Tebessa","Thlidjene"]},{"code":13,"name":"Tlemcen","communes":["Ain Fetah","Ain Fezza","Ain Ghoraba","Ain Kebira","Ain Nehala","Ain Tallout","Ain Youcef","Amieur","Azails","Bab El Assa","Beni Bahdel","Beni Boussaid","Beni Khellad","Beni Mester","Beni Ouarsous","Beni Semiel","Beni Snous","Bensekrane","Bouhlou","Chetouane","Dar Yaghmouracene","Djebala","El Fehoul","Fellaoucene","Ghazaouet","Hammam Boughrara","Hennaya","Honaine","Maghnia","Mansourah","Marsa Ben M’Hidi","Msirda Fouaga","Nedroma","Oued Lakhdar","Ouled Mimoun","Ouled Riyah","Remchi","Sabra","Sebaa Chioukh","Sebdou","Sidi Abdelli","Sidi Medjahed","Souahlia","Souani","Souk Thlata","Tianet","Tirni Beni Hediel","Tlemcen","Zenata"]},{"code":14,"name":"Tiaret","communes":["Ain Bouchekif","Ain Deheb","Ain Dzarit","Ain El Hadid","Ain Kermes","Chehaima","Dahmouni","Djebilet Rosfa","Djileli Ben Amar","Faidja","Frenda","Guertoufa","Madna","Mahdia","Mechraa Sfa","Medrissa","Medroussa","Meghila","Mellakou","Nadorah","Naima","Oued Lili","Rahouia","Sebaine","Sebt","Sidi Abdelghani","Sidi Abderrahmane","Sidi Ali Mellal","Sidi Bakhti","Sidi Hosni","Sougueur","Tagdemt","Takhemaret","Tiaret","Tidda","Tousnina"]},{"code":15,"name":"Tizi Ouzou","communes":["Abi-Youcef","Aghribs","Agouni-Gueghrane","Ain-El-Hammam","Ain-Zaouia","Ait Aggouacha","Ait Bouaddou","Ait Boumahdi","Ait Khellili","Ait Yahia Moussa","Ait-Aissa-Mimoun","Ait-Chafaa","Ait-Mahmoud","Ait-Oumalou","Ait-Toudert","Ait-Yahia","Akbil","Akerrou","Assi-Youcef","Azazga","Azeffoun","Beni Zmenzer","Beni-Aissi","Beni-Douala","Beni-Yenni","Beni-Zikki","Boghni","Boudjima","Bounouh","Bouzeguene","Draa-Ben-Khedda","Draa-El-Mizan","Freha","Frikat","Iboudrarene","Idjeur","Iferhounene","Ifigha","Iflissen","Illilten","Illoula Oumalou","Imsouhal","Irdjen","Larbaa Nath Irathen","M'kira","Maatkas","Makouda","Mechtras","Mekla","Mizrana","Ouacif","Ouadhias","Ouaguenoun","Sidi Namane","Souama","Souk-El-Tenine","Tadmait","Tigzirt","Timizart","Tirmitine","Tizi N'tleta","Tizi-Gheniff","Tizi-Ouzou","Tizi-Rached","Yakourene","Yatafene","Zekri"]},{"code":16,"name":"Alger","communes":["Ain Benian","Ain Taya","Alger Centre","Bab El Oued","Bab Ezzouar","Baba Hassen","Bachedjerah","Baraki","Ben Aknoun","Beni Messous","Bir Mourad Rais","Bir Touta","Birkhadem","Bologhine Ibnou Ziri","Bordj El Bahri","Bordj El Kiffan","Bourouba","Bouzareah","Casbah","Cheraga","Dar El Beida","Dely Ibrahim","Djasr Kasentina","Douira","Draria","El Achour","El Biar","El Harrach","El Madania","El Magharia","El Marsa","El Mouradia","Hammamet","Herraoua","Hussein Dey","Hydra","Khraissia","Kouba","Les Eucalyptus","Maalma","Mohamed Belouzdad","Mohammadia","Oued Koriche","Oued Smar","Ouled Chebel","Ouled Fayet","Rahmania","Rais Hamidou","Reghaia","Rouiba","Sehaoula","Sidi M'hamed","Sidi Moussa","Souidania","Staoueli","Tessala El Merdja","Zeralda"]},{"code":17,"name":"Djelfa","communes":["Ain Chouhada","Ain El Ibel","Ain Maabed","Ben Yaagoub","Charef","Dar Chioukh","Djelfa","Douis","El Gueddid","El Idrissia","Hassi Bahbah","Hassi El Euch","Moudjbara","M’Liliha","Sidi Baizid","Tadmit","Zaafrane","Zaccar"]},{"code":18,"name":"Jijel","communes":["Bordj T'har","Boudria Beniyadjis","Bouraoui Belhadef","Boussif Ouled Askeur","Chahna","Chekfa","Djemaa Beni Habibi","Djimla","El Ancer","El Aouana","El Kennar Nouchfi","El Milia","Emir Abdelkader","Erraguene Souissi","Ghebala","Jijel","Kaous","Khiri Oued Adjoul","Oudjana","Ouled Rabah","Ouled Yahia Khadrouch","Selma Benziada","Settara","Sidi Abdelaziz","Sidi Marouf","Taher","Texenna","Ziama Mansouriah"]},{"code":19,"name":"Setif","communes":["Ain Abessa","Ain Arnat","Ain Azel","Ain El Kebira","Ain Lahdjar","Ain Oulmene","Ain-Legradj","Ain-Roua","Ain-Sebt","Ait Naoual Mezada","Ait-Tizi","Amoucha","Babor","Bazer-Sakra","Beidha Bordj","Bellaa","Beni Chebana","Beni Fouda","Beni Ourtilane","Beni Oussine","Beni-Aziz","Beni-Mouhli","Bir Haddada","Bir-El-Arch","Bouandas","Bougaa","Bousselam","Boutaleb","Dehamcha","Djemila","Draa-Kebila","El Eulma","El Ouricia","El-Ouldja","Guellal","Guelta Zerka","Guenzet","Guidjel","Hamam Soukhna","Hamma","Hammam Guergour","Harbil","Kasr El Abtal","Maaouia","Maouaklane","Mezloug","Oued El Bared","Ouled Addouane","Ouled Sabor","Ouled Si Ahmed","Ouled Tebben","Rosfa","Salah Bey","Serdj-El-Ghoul","Setif","Tachouda","Tala-Ifacene","Taya","Tella","Tizi N'bechar"]},{"code":20,"name":"Saida","communes":["Ain El Hadjar","Ain Sekhouna","Ain Soltane","Doui Thabet","El Hassasna","Hounet","Maamora","Moulay Larbi","Ouled Brahim","Ouled Khaled","Saida","Sidi Ahmed","Sidi Amar","Sidi Boubekeur","Tircine","Youb"]},{"code":21,"name":"Skikda","communes":["Ain Bouziane","Ain Charchar","Ain Kechra","Ain Zouit","Azzaba","Bekkouche Lakhdar","Ben Azzouz","Beni Bechir","Beni Oulbane","Beni Zid","Bin El Ouiden","Bouchetata","Cheraia","Collo","Djendel Saadi Mohamed","El Arrouch","El Ghedir","El Hadaiek","El Marsa","Emjez Edchich","Es Sebt","Filfila","Hammadi Krouma","Kanoua","Kerkara","Khenag Maoune","Oued Zhour","Ouldja Boulbalout","Ouled Attia","Ouled Habbaba","Oum Toub","Ramdane Djamel","Salah Bouchaour","Sidi Mezghiche","Skikda","Tamalous","Zerdezas","Zitouna"]},{"code":22,"name":"Sidi Bel Abbes","communes":["Ain El Berd","Ain Kada","Ain Thrid","Ain Tindamine","Ain- Adden","Amarnas","Bedrabine El Mokrani","Belarbi","Ben Badis","Benachiba Chelia","Bir El Hammam","Boudjebaa El Bordj","Boukhanefis","Chetouane Belaila","Dhaya","El Hacaiba","Hassi Dahou","Hassi Zahana","Lamtar","M'cid","Makedra","Marhoum","Merine","Mezaourou","Mostefa  Ben Brahim","Moulay Slissen","Oued Sebaa","Oued Sefioun","Oued Taourira","Ras El Ma","Redjem Demouche","Sehala Thaoura","Sfisef","Sidi Ali Benyoub","Sidi Ali Boussidi","Sidi Bel-Abbes","Sidi Brahim","Sidi Chaib","Sidi Dahou Zairs","Sidi Hamadouche","Sidi Khaled","Sidi Lahcene","Sidi Yacoub","Tabia","Taoudmout","Tefessour","Teghalimet","Telagh","Tenira","Tessala","Tilmouni","Zerouala"]},{"code":23,"name":"Annaba","communes":["Ain El Berda","Annaba","Berrahal","Chetaibi","Cheurfa","El Bouni","El Eulma","El Hadjar","Oued El Aneb","Seraidi","Sidi Amar","Treat"]},{"code":24,"name":"Guelma","communes":["Ain Ben Beida","Ain Larbi","Ain Makhlouf","Ain Regada","Ain Sandel","Belkheir","Bendjarah","Beni Mezline","Bordj Sabath","Bou Hachana","Bou Hamdane","Bouati Mahmoud","Bouchegouf","Boumahra Ahmed","Dahouara","Djeballah Khemissi","El Fedjoudj","Guelaat Bou Sbaa","Guelma","Hammam Debagh","Hammam N'bail","Heliopolis","Houari Boumedienne","Khezaras","Medjez Amar","Medjez Sfa","Nechmaya","Oued Cheham","Oued Ferragha","Oued Zenati","Ras El Agba","Roknia","Sellaoua Announa","Tamlouka"]},{"code":25,"name":"Constantine","communes":["Ain Abid","Ain Smara","Ben Badis","Beni Hamidane","Constantine","Didouche Mourad","El Khroub","Hamma Bouziane","Ibn Ziad","Messaoud Boudjeriou","Ouled Rahmoun","Zighoud Youcef"]},{"code":26,"name":"Medea","communes":["Aissaouia","Al Azizia","Baata","Benchicao","Beni Slimane","Berrouaghia","Bir Ben Abed","Bouaichoune","Bouchrahil","Bouskene","Deux Bassins","Djouab","Draa Essamar","Eddouair","El Guelb El Kebir","El Hamdania","El Omaria","Hannacha","Khamsa Djoumaa","Medea","Medjebar","Meghraoua","Mezghenna","Mihoub","Ouamri","Oued Harbil","Ouled Bouachra","Ouled Brahim","Ouled Deide","Ouzera","Rebaia","Sedraia","Seghouane","Si Mahdjoub","Sidi Errabie","Sidi Naamane","Sidi Zahar","Sidi Ziane","Souagui","Tablat","Tamezguida","Tizi Mahdi","Zoubiria"]},{"code":27,"name":"Mostaganem","communes":["Achaacha","Ain-Boudinar","Ain-Nouissy","Ain-Sidi Cherif","Ain-Tedles","Benabdelmalek Ramdane","Bouguirat","Fornaka","Hadjadj","Hassi Mameche","Hassiane","Khadra","Kheir-Eddine","Mansourah","Mazagran","Mesra","Mostaganem","Nekmaria","Oued El Kheir","Ouled Boughalem","Ouled-Maalah","Safsaf","Sayada","Sidi Ali","Sidi Belaattar","Sidi-Lakhdar","Sirat","Souaflia","Sour","Stidia","Tazgait","Touahria"]},{"code":28,"name":"M'Sila","communes":["Ain El Hadjel","Ain Khadra","Belaiba","Beni Ilmane","Berhoum","Bouti Sayah","Chellal","Dehahna","Hammam Dhalaa","Khetouti Sed El Djir","Maadid","Maarif","Magra","M’Sila","M’Tarfa","Ouanougha","Ouled Addi Guebala","Ouled Derradj","Ouled Madhi","Ouled Mansour","Sidi Aissa","Sidi Hadjeres","Souamaa","Tarmount"]},{"code":29,"name":"Mascara","communes":["Ain Fares","Ain Fekan","Ain Ferah","Ain Frass","Alaimia","Aouf","Benian","Bou Henni","Bouhanifia","Chorfa","El Bordj","El Gaada","El Ghomri","El Gueitena","El Hachem","El Keurt","El Mamounia","El Menaouer","Ferraguig","Froha","Gharrous","Ghriss","Guerdjoum","Hacine","Khalouia","Makhda","Maoussa","Mascara","Matemore","Mocta-Douz","Mohammadia","Nesmot","Oggaz","Oued El Abtal","Oued Taria","Ras El Ain Amirouche","Sedjerara","Sehailia","Sidi Abdeldjebar","Sidi Abdelmoumene","Sidi Boussaid","Sidi Kada","Sig","Tighennif","Tizi","Zahana","Zelamta"]},{"code":30,"name":"Ouargla","communes":["Ain Beida","El Borma","Hassi Ben Abdellah","Hassi Messaoud","N'goussa","Ouargla","Rouissat","Sidi Khouiled"]},{"code":31,"name":"Oran","communes":["Ain Biya","Ain Kerma","Ain Turk","Arzew","Ben Freha","Bethioua","Bir El Djir","Boufatis","Bousfer","Boutlelis","El Ancor","El Braya","El Kerma","Es Senia","Gdyel","Hassi Ben Okba","Hassi Bounif","Hassi Mefsoukh","Marsat El Hadjadj","Mers El Kebir","Messerghin","Oran","Oued Tlelat","Sidi Ben Yebka","Sidi Chami","Tafraoui"]},{"code":32,"name":"El Bayadh","communes":["Boualem","Bougtob","Brezina","Cheguig","El Bayadh","El Kheither","Ghassoul","Kef El Ahmar","Krakda","Rogassa","Sidi Amar","Sidi Slimane","Sidi Tifour","Stitten","Tousmouline"]},{"code":33,"name":"Illizi","communes":["Bordj Omar Driss","Debdeb","Illizi","In Amenas"]},{"code":34,"name":"Bordj Bou Arreridj","communes":["Ain Taghrout","Ain Tesra","B. B. Arreridj","Belimour","Ben Daoud","Bir Kasdali","Bordj Ghedir","Bordj Zemmoura","Colla","Djaafra","El Achir","El Annasseur","El Euch","El M'hir","El Main","Elhammadia","Ghailasa","Haraza","Hasnaoua","Khelil","Ksour","Mansoura","Medjana","Ouled Brahem","Ouled Dahmane","Ouled Sidi-Brahim","Rabta","Ras El Oued","Sidi-Embarek","Taglait","Tassamert","Tefreg","Teniet En Nasr","Tixter"]},{"code":35,"name":"Boumerdes","communes":["Afir","Ammal","Baghlia","Ben Choud","Beni Amrane","Bordj Menaiel","Boudouaou","Boudouaou El Bahri","Boumerdes","Bouzegza Keddara","Chabet El Ameur","Corso","Dellys","Djinet","El Kharrouba","Hammedi","Isser","Khemis El Khechna","Larbatache","Leghata","Naciria","Ouled Aissa","Ouled Hedadj","Ouled Moussa","Si Mustapha","Sidi Daoud","Souk El Had","Taourga","Thenia","Tidjelabine","Timezrit","Zemmouri"]},{"code":36,"name":"El Tarf","communes":["Ain El Assel","Ain Kerma","Asfour","Ben M Hidi","Berrihane","Besbes","Bougous","Bouhadjar","Bouteldja","Chebaita Mokhtar","Chefia","Chihani","Drean","Echatt","El Aioun","El Kala","El Tarf","Hammam Beni Salah","Lac Des Oiseaux","Oued Zitoun","Raml Souk","Souarekh","Zerizer","Zitouna"]},{"code":37,"name":"Tindouf","communes":["Oum El Assel","Tindouf"]},{"code":38,"name":"Tissemsilt","communes":["Ammari","Beni Chaib","Beni Lahcene","Bordj Bounaama","Bordj El Emir Abdelkader","Boucaid","Khemisti","Larbaa","Lardjem","Layoune","Lazharia","Maacem","Melaab","Ouled Bessam","Sidi Abed","Sidi Boutouchent","Sidi Lantri","Sidi Slimane","Tamellahet","Theniet El Had","Tissemsilt","Youssoufia"]},{"code":39,"name":"El Oued","communes":["Bayadha","Ben Guecha","Debila","Douar El Maa","El Ogla","El-Oued","Guemar","Hamraia","Hassani Abdelkrim","Hassi Khalifa","Kouinine","Magrane","Mih Ouansa","Nakhla","Oued El Alenda","Ourmes","Reguiba","Robbah","Sidi Aoun","Taghzout","Taleb Larbi","Trifaoui"]},{"code":40,"name":"Khenchela","communes":["Ain Touila","Babar","Baghai","Bouhmama","Chechar","Chelia","Djellal","El Hamma","El Mahmal","El Oueldja","Ensigha","Kais","Khenchela","Khirane","M'sara","M'toussa","Ouled Rechache","Remila","Tamza","Taouzianat","Yabous"]},{"code":41,"name":"Souk Ahras","communes":["Ain Soltane","Ain Zana","Bir Bouhouche","Drea","Haddada","Hanencha","Khedara","Khemissa","M'daourouche","Machroha","Merahna","Oued Kebrit","Ouillen","Ouled Driss","Ouled Moumen","Oum El Adhaim","Ragouba","Safel El Ouiden","Sedrata","Sidi Fredj","Souk Ahras","Taoura","Terraguelt","Tiffech","Zaarouria","Zouabi"]},{"code":42,"name":"Tipaza","communes":["Aghbal","Ahmer El Ain","Ain Tagourait","Attatba","Beni Mileuk","Bou Haroun","Bou Ismail","Bourkika","Chaiba","Cherchell","Damous","Douaouda","Fouka","Gouraya","Hadjout","Hadjret Ennous","Khemisti","Kolea","Larhat","Menaceur","Merad","Messelmoun","Nador","Sidi Ghiles","Sidi Rached","Sidi Semiane","Sidi-Amar","Tipaza"]},{"code":43,"name":"Mila","communes":["Ahmed Rachedi","Ain Beida Harriche","Ain Mellouk","Ain Tine","Amira Arres","Benyahia Abderrahmane","Bouhatem","Chelghoum Laid","Chigara","Derrahi Bousselah","El Ayadi Barbes","El Mechira","Ferdjioua","Grarem Gouga","Hamala","Mila","Minar Zarza","Oued Athmenia","Oued Endja","Oued Seguen","Ouled Khalouf","Rouached","Sidi Khelifa","Sidi Merouane","Tadjenanet","Tassadane Haddada","Tassala Lematai","Teleghma","Terrai Bainen","Tiberguent","Yahia Beniguecha","Zeghaia"]},{"code":44,"name":"Ain Defla","communes":["Ain-Benian","Ain-Bouyahia","Ain-Defla","Ain-Lechiakh","Ain-Soltane","Ain-Torki","Arib","Bathia","Belaas","Ben Allal","Bir-Ould-Khelifa","Birbouche","Bordj-Emir-Khaled","Boumedfaa","Bourached","Djelida","Djemaa Ouled Cheikh","Djendel","El-Abadia","El-Amra","El-Attaf","El-Maine","Hammam-Righa","Hassania","Hoceinia","Khemis-Miliana","Mekhatria","Miliana","Oued Chorfa","Oued Djemaa","Rouina","Sidi-Lakhdar","Tacheta Zegagha","Tarik-Ibn-Ziad","Tiberkanine","Zeddine"]},{"code":45,"name":"Naama","communes":["Ain Ben Khelil","Ain Sefra","Asla","Djenienne Bourezg","El Biodh","Kasdir","Makmen Ben Amar","Mecheria","Moghrar","Naama","Sfissifa","Tiout"]},{"code":46,"name":"Ain Temouchent","communes":["Aghlal","Ain El Arbaa","Ain Kihal","Ain Temouchent","Ain Tolba","Aoubellil","Beni Saf","Bouzedjar","Chaabat El Ham","Chentouf","El Amria","El Maleh","El Messaid","Emir Abdelkader","Hammam Bou Hadjar","Hassasna","Hassi El Ghella","Oued Berkeche","Oued Sebbah","Ouled Boudjemaa","Ouled Kihal","Oulhaca El Gheraba","Sidi Ben Adda","Sidi Boumediene","Sidi Ouriache","Sidi Safi","Tamzoura","Terga"]},{"code":47,"name":"Ghardaia","communes":["Berriane","Bounoura","Dhayet Bendhahoua","El Atteuf","El Guerrara","Ghardaia","Mansoura","Metlili","Sebseb","Zelfana"]},{"code":48,"name":"Relizane","communes":["Ain Rahma","Ain-Tarek","Ammi Moussa","Belaassel Bouzagza","Bendaoud","Beni Dergoun","Beni Zentis","Dar Ben Abdelah","Djidiouia","El H'madna","El Hassi","El Ouldja","El-Guettar","El-Matmar","Had Echkalla","Hamri","Kalaa","Lahlef","Mazouna","Mediouna","Mendes","Merdja Sidi Abed","Ouarizane","Oued El Djemaa","Oued Essalem","Oued-Rhiou","Ouled Aiche","Ouled Sidi Mihoub","Ramka","Relizane","Sidi Khettab","Sidi Lazreg","Sidi M'hamed Benali","Sidi M'hamed Benaouda","Sidi Saada","Souk El Had","Yellel","Zemmoura"]},{"code":49,"name":"Timimoun","communes":["Aougrout","Charouine","Deldoul","Ksar Kaddour","Metarfa","Ouled Aissa","Ouled Said","Talmine","Timimoun","Tinerkouk"]},{"code":50,"name":"Bordj Badji Mokhtar","communes":["Bordj Badji Mokhtar","Timiaouine"]},{"code":51,"name":"Ouled Djellal","communes":["Besbes","Chaiba","Doucen","Ouled Djellal","Ras El Miad","Sidi Khaled"]},{"code":52,"name":"Beni Abbes","communes":["Beni-Abbes","Beni-Ikhlef","El Ouata","Igli","Kerzaz","Ksabi","Ouled-Khodeir","Tamtert","Timoudi"]},{"code":53,"name":"In Salah","communes":["Ain Salah","Foggaret Ezzoua","Inghar"]},{"code":54,"name":"In Guezzam","communes":["Ain Guezzam","Tin Zouatine"]},{"code":55,"name":"Touggourt","communes":["Benaceur","Blidet Amor","El Alia","El-Hadjira","M'naguer","Megarine","Nezla","Sidi Slimane","Taibet","Tebesbest","Temacine","Touggourt","Zaouia El Abidia"]},{"code":56,"name":"Djanet","communes":["Bordj El Haouass","Djanet"]},{"code":57,"name":"El M'Ghair","communes":["Djamaa","El-M'ghaier","M'rara","Oum Touyour","Sidi Amrane","Sidi Khelil","Still","Tenedla"]},{"code":58,"name":"El Meniaa","communes":["El Meniaa","Hassi Fehal","Hassi Gara"]},{"code":59,"name":"Aflou","communes":["Aflou","Ain Sidi Ali","Brida","El Beidha","El Ghicha","Gueltat Sidi Saad","Hadj Mechri","Oued M'Zi","Oued Morra","Sebgag","Sidi Bouzid","Taouiala"]},{"code":60,"name":"Barika","communes":["Abdelkader Azil","Barika","Bitam","Djezzar","M’Doukal","Ouled Ammar","Seggana","Tilatou"]},{"code":61,"name":"El Kantara","communes":["Ain Zaatout","Branis","Djemourah","El Kantara","El Outaya"]},{"code":62,"name":"Bir El Ater","communes":["Bir El Ater","El Ogla El Melha","Ferkane","Negrine"]},{"code":63,"name":"El Aricha","communes":["El Aricha","El Bouihi","El Gor","Sidi Djillali"]},{"code":64,"name":"Ksar Chellala","communes":["Bougara","Hamadia","Ksar Chellala","Rechaiga","Serguine","Zmalet El Emir Abdelkader"]},{"code":65,"name":"Ain Oussara","communes":["Ain Fekka","Ain Ouessara","Benhar","Birine","Bouira Lahdab","El Khemis","Guernini","Had Sahary","Hassi Fedoul","Sidi Ladjel"]},{"code":66,"name":"Messaad","communes":["Amourah","Deldoul","Faidh El Botma","Guettara","Messaad","Oum Laadham","Sed Rahal","Selmana"]},{"code":67,"name":"Ksar El Boukhari","communes":["Ain Boucif","Ain Ouksir","Aziz","Boghar","Bouaiche","Boughezoul","Chahbounia","Chelalet El Adhaoura","Cheniguel","Derrag","El Ouinet","Kef Lakhdar","Ksar El Boukhari","M’Fatha","Ouled Antar","Ouled Hellal","Ouled Maaref","Oum El Djallil","Saneg","Sidi Damed","Tafraout"]},{"code":68,"name":"Bou Saada","communes":["Ain El Meleh","Ain Errich","Ain Fares","Ben Srour","Benzouh","Bir Foda","Bou Saada","Djebel Messaad","El Hamel","El Houamed","Khoubana","Medjedel","Menaa","Mouhamed Boudiaf","M’Cif","Ouled Sidi Brahim","Ouled Slimane","Oultem","Sidi Ameur","Sidi M’Hamed","Slim","Tamsa","Zarzour"]},{"code":69,"name":"El Abiodh Sidi Cheikh","communes":["Ain El Orak","Arbaouat","Boussemghoun","Chellala","El Abiodh Sidi Cheikh","El Bnoud","El Meharra"]}];
function renderCheckout(){
 const root=document.createElement('main');root.id='ceboCheckout';root.className='checkout-page';document.querySelectorAll('body > header,body > .top,body > main,body > footer').forEach(x=>x.hidden=true);document.body.append(root);
 let logo=document.querySelector('header .logo')?.innerHTML||'Cébo', keys=Object.keys(cart),subtotal=keys.reduce((n,k)=>n+(entry(k)?.price||0)*cart[k],0),saving=0,deliveries=config.delivery||[];
 const field=(name,label,attrs='')=>'<label class="checkout-field"><span>'+label+'</span><input name="'+name+'" '+attrs+'></label>';
 root.innerHTML='<header class="checkout-header"><a href="/" class="checkout-logo" aria-label="CÉBO">'+logo+'</a><a href="/" class="checkout-back">← Retour à la boutique</a></header><div class="checkout-wrap"><div class="checkout-title"><small>CÉBO · COMMANDE</small><h1 data-cebo-copy="checkoutTitle">Finaliser ma commande</h1><p data-cebo-copy="checkoutIntro">Vos informations restent confidentielles.</p></div><div class="checkout-layout"><form id="orderForm"><section class="checkout-box"><h2>01 · Contact <small>التواصل</small></h2>'+field('phone','Téléphone / رقم الهاتف','required type="tel" autocomplete="tel"')+field('email','E-mail (facultatif)','type="email" autocomplete="email"')+'</section><section class="checkout-box"><h2>02 · Livraison <small>التوصيل</small></h2><div class="checkout-country">🇩🇿 Algérie</div><div class="checkout-pair">'+field('firstName','Prénom / الاسم','required autocomplete="given-name"')+field('lastName','Nom / اللقب','required autocomplete="family-name"')+'</div>'+field('address','Adresse / العنوان','required autocomplete="street-address"')+'<div class="checkout-pair">'+'<label class="checkout-field"><span>Wilaya / الولاية</span><select name="wilaya" required id="checkoutWilaya"></select></label>'+'<label class="checkout-field"><span>Commune / البلدية</span><select name="commune" id="checkoutCommune" required disabled><option value="">Choisissez d’abord la wilaya</option></select></label>'+'</div><label class="checkout-field"><span>Mode de livraison</span><select name="mode"><option value="domicile" data-cebo-copy="checkoutHome">À domicile</option><option value="bureau" data-cebo-copy="checkoutPickup">En bureau / stop desk</option></select></label><h3>Tarif de livraison</h3><div id="wilayaList" class="checkout-wilayas"></div></section><section class="checkout-box"><h2>03 · Paiement <small>الدفع</small></h2><div class="checkout-payment">✓ <span data-cebo-copy="checkoutPayment">Paiement à la livraison</span><p data-cebo-copy="checkoutPaymentText">Vous payez à la réception de votre commande, en dinars algériens.</p></div><h3>Adresse de facturation</h3><label class="checkout-choice"><input type="radio" name="billingMode" value="same" checked> Identique à l’adresse de livraison</label><label class="checkout-choice"><input type="radio" name="billingMode" value="different"> Adresse différente</label><div id="billingFields" hidden>'+field('billingAddress','Adresse de facturation')+'</div></section><button class="checkout-submit" type="submit" data-cebo-copy="checkoutSubmit" '+(!keys.length?'disabled':'')+'>Valider la commande →</button><p id="orderMsg" role="status"></p></form><aside class="checkout-summary"><h2 data-cebo-copy="checkoutSummary">Votre commande</h2><div>'+keys.map(k=>{let x=entry(k);return x?'<div class="checkout-item"><img src="'+esc(catalogueImage(x.p.variants.find(v=>v.name===x.v)?.img||x.p.img))+'" alt=""><div><strong>'+esc(productText(x.p,'name'))+'</strong><small>'+esc(x.v)+' · Qté '+cart[k]+'</small></div><b>'+money(x.price*cart[k])+'</b></div>':''}).join('')+'</div><div class="checkout-discount"><input id="checkoutCode" placeholder="Code de réduction"><button type="button" id="applyPromo">Appliquer</button></div><p id="promoQuote" role="status"></p><div class="checkout-totals"><div><span>Sous-total</span><b>'+money(subtotal)+'</b></div><div><span>Livraison</span><b id="checkoutFee">À choisir</b></div><div><span>Réduction</span><b id="checkoutSaving">—</b></div><div class="checkout-grand"><span>Total</span><b id="checkoutTotal">'+money(subtotal)+'</b></div></div><a href="/" class="checkout-back">Continuer mes achats</a></aside></div></div>';
 if(config.terms){
  const link=document.createElement('a');
  link.className='checkout-terms-link';
  link.href='/#cebo-terms';
  link.dataset.ceboCopy='termsTitle';
  root.querySelector('.checkout-submit').before(link);
 }
 applyShopCopy(root);
 let f=el('orderForm'),selectedWilaya='',attempted=false,submitting=false;f.noValidate=true;
 const phone=f.elements.phone;phone.pattern='[+0-9 ()\\-]{8,20}';
 function validateFields(focus=false){let first=null;for(let input of f.querySelectorAll('.checkout-field input,.checkout-field select')){let label=input.closest('.checkout-field'),message=label.querySelector('.checkout-error'),invalid=!input.disabled&&((input.required&&!input.value.trim())||!input.validity.valid);if(input.name==='commune'&&!selectedWilaya)invalid=true;if(!message){message=document.createElement('small');message.className='checkout-error';message.id='checkout-error-'+input.name;label.append(message)}label.classList.toggle('invalid',invalid);input.setAttribute('aria-invalid',String(invalid));if(invalid){input.setAttribute('aria-describedby',message.id);message.textContent=input.name==='commune'&&!selectedWilaya?'Choisissez d’abord la wilaya.':!input.value.trim()?'Ce champ est obligatoire.':input.name==='phone'?'Numéro de téléphone invalide.':'Vérifiez ce champ.';if(!first&&!input.disabled)first=input}else{input.removeAttribute('aria-describedby');message.textContent=''}}if(focus&&first){first.focus({preventScroll:true});first.closest('.checkout-field').scrollIntoView({behavior:'smooth',block:'center'})}return !first}
 f.addEventListener('input',()=>{if(attempted)validateFields()});f.addEventListener('change',()=>{if(attempted)queueMicrotask(()=>validateFields())});

 const items=()=>keys.map(k=>{let [id,variant='']=k.split('~');return {id,variant,qty:cart[k]}});
 function update(){let d=deliveries.find(x=>normLocation(x.wilaya)===normLocation(selectedWilaya)),fee=d?.[f.elements.mode.value],valid=fee!==undefined&&fee!==null&&fee!==''&&Number.isFinite(Number(fee));el('checkoutFee').textContent=valid?money(Number(fee)):'À choisir';el('checkoutSaving').textContent=saving?'−'+money(saving):'—';el('checkoutTotal').textContent=money(subtotal-saving+(valid?Number(fee):0));f.querySelector('[type=submit]').disabled=!keys.length||submitting}
 const normLocation=x=>String(x||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’']/g,'').trim();
 const locations=algerianWilayas.map(w=>({...w,display:w.name}));const availableNames=deliveries.map(d=>d.wilaya);
 el('checkoutWilaya').innerHTML='<option value="">Choisissez votre wilaya</option>'+availableNames.map(w=>{let loc=locations.find(x=>normLocation(x.display)===normLocation(w));return '<option value="'+esc(w)+'">'+(loc?String(loc.code).padStart(2,'0')+' — ':'')+esc(w)+'</option>'}).join('');
 function communes(){let loc=locations.find(x=>normLocation(x.display)===normLocation(selectedWilaya)),node=el('checkoutCommune');node.innerHTML='<option value="">'+(loc?'Choisissez votre commune':'Choisissez d’abord la wilaya')+'</option>'+(loc?.communes||[]).map(c=>'<option value="'+esc(c)+'">'+esc(c)+'</option>').join('');node.disabled=!loc}
 function wilayas(){let mode=f.elements.mode.value,d=deliveries.find(x=>normLocation(x.wilaya)===normLocation(selectedWilaya)),fee=d?.[mode];el('wilayaList').innerHTML=!selectedWilaya?'<p>Sélectionnez votre wilaya pour consulter le tarif.</p>':fee!==undefined&&fee!==null&&fee!==''?'<div class="checkout-rate"><span>Livraison · '+esc(selectedWilaya)+'</span><strong>'+money(Number(fee))+'</strong></div>':'<p>Tarif indisponible pour ce mode de livraison.</p>';update()}
 f.elements.mode.onchange=wilayas;el('checkoutWilaya').onchange=e=>{selectedWilaya=e.target.value;communes();wilayas()};f.addEventListener('change',()=>{let different=f.elements.billingMode.value==='different';el('billingFields').hidden=!different;f.elements.billingAddress.required=different});
 el('checkoutCode').oninput=()=>{saving=0;el('promoQuote').textContent='';update()};el('applyPromo').onclick=async()=>{let code=el('checkoutCode').value.trim();if(!code)return;try{let r=await fetch('/api/promo-quote',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code,items:items()})}),j=await r.json();if(el('checkoutCode').value.trim()!==code)return;saving=r.ok?j.saving:0;el('promoQuote').textContent=r.ok?'Réduction appliquée : '+money(saving):j.error;update()}catch{el('promoQuote').textContent='Impossible de vérifier le code.'}};
 f.onsubmit=async e=>{e.preventDefault();if(submitting||params.has('preview'))return;attempted=true;if(!validateFields(true)){el('orderMsg').textContent='Veuillez compléter les champs indiqués en rouge.';return}let d=deliveries.find(x=>normLocation(x.wilaya)===normLocation(selectedWilaya)),fee=d?.[f.elements.mode.value];if(fee===undefined||fee===null||fee===''||!Number.isFinite(Number(fee))){el('orderMsg').textContent='Le tarif de livraison doit être confirmé avant de valider la commande.';el('wilayaList').scrollIntoView({behavior:'smooth',block:'center'});return}let b=Object.fromEntries(new FormData(f));b.name=b.firstName+' '+b.lastName;b.wilaya=deliveries.find(x=>normLocation(x.wilaya)===normLocation(selectedWilaya))?.wilaya||selectedWilaya;b.code=el('checkoutCode').value.trim();b.items=items();let btn=f.querySelector('[type=submit]');submitting=true;btn.disabled=true;try{let r=await fetch('/api/order',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)}),j=await r.json();if(!r.ok){el('orderMsg').textContent=j.error;submitting=false;update();return}cart={};localStorage.ceboCart='{}';root.querySelector('.checkout-wrap').innerHTML='<div class="checkout-box checkout-success"><h1>Merci pour votre commande !</h1><p>Référence : '+esc(j.id)+'</p><p>Total : '+money(j.total)+'</p><p>En attente de confirmation.</p><a class="checkout-submit" href="/">Retour à la boutique</a></div>'}catch{el('orderMsg').textContent='Une erreur est survenue. Réessayez.';submitting=false;update()}};
 wilayas();if(!keys.length)el('orderMsg').textContent=shopCopy('cartEmpty');
}

function closePanel(){
 if(!mode)return;
 mode='';
 el('drawer').classList.remove('open');
 const cartButton=el('cartBtn');
 cartButton.setAttribute('aria-expanded','false');
 const target=panelTrigger?.isConnected&&panelTrigger!==document.body?panelTrigger:cartButton;
 (target.hidden?document.querySelector('.menu-toggle'):target).focus({preventScroll:true});
 panelTrigger=null;
}
let searchOrigin=null;
function setSearchOpen(open){
 el('search').classList.toggle('open',open);
 el('searchBtn').setAttribute('aria-expanded',String(open));
}
function toggleSearch(){
 if(detail){showCeboLoading();location.href=adminStorefrontURL('/?search=1#catalogue');return}
 if(el('search').classList.contains('open')){
  setSearchOpen(false);
  el('query').value='';
  if(searchOrigin){
   ({category:selected,subcategory:sub,page:cataloguePage}=searchOrigin);
   searchOrigin=null;
  }
  render();
  el('searchBtn').focus({preventScroll:true});
  return;
 }
 searchOrigin={category:selected,subcategory:sub,page:cataloguePage};
 selected='Tout';
 sub='';
 cataloguePage=1;
 setSearchOpen(true);
 render();
 el('query').focus({preventScroll:true});
 el('catalogue').scrollIntoView({block:'start'});
}
el('searchBtn').onclick=toggleSearch;
document.addEventListener('keydown',event=>{
 if(document.querySelector('dialog[open]'))return;
 const menuOpen=el('menuOverlay').classList.contains('open');
 if(event.key==='Escape'){
  if(menuOpen)toggleMenu(false,true);
  else if(mode)closePanel();
  else if(el('search').classList.contains('open'))toggleSearch();
 }
 if(event.key!=='Tab'||(!menuOpen&&!mode))return;
 const panel=mode?el('drawer'):el('menuOverlay');
 const targets=[...panel.querySelectorAll('a[href],button:not(:disabled),summary,select:not(:disabled)')]
  .filter(node=>node.getClientRects().length);
 const first=targets[0],last=targets.at(-1),active=document.activeElement;
 if(!first)return;
 if(!panel.contains(active)||(event.shiftKey?active===first:active===last)){
  event.preventDefault();
  (event.shiftKey?last:first).focus();
 }
});
function renderStorefrontFooter(){
 const footer=document.querySelector('.footer');
 const contact=document.createElement('section');
 contact.className='footer-contact';
 const rows=[config.phone,config.email,config.address,config.social].filter(Boolean);
 if(rows.length){
  contact.innerHTML='<h2 data-cebo-copy="contactTitle">Contact</h2>';
  const list=document.createElement('ul');
  for(const [key,value] of [['phone',config.phone],['email',config.email],['address',config.address],['social',config.social]]){
   if(!value)continue;
   const item=document.createElement('li');
   const target=key==='phone'?'tel:'+value.replace(/[^+0-9]/g,''):key==='email'?'mailto:'+value:
    key==='social'&&/^https?:\/\//i.test(value)?value:'';
   if(target){const link=document.createElement('a');link.href=target;link.textContent=value;item.append(link);}
   else item.textContent=value;
   list.append(item);
  }
  contact.append(list);
  footer.append(contact);
 }
 if(config.terms){
  const terms=document.createElement('details');
  terms.id='cebo-terms';
  terms.innerHTML='<summary data-cebo-copy="termsTitle">Conditions de vente</summary><p></p>';
  terms.querySelector('p').textContent=config.terms;
  footer.append(terms);
 }
 const news=document.createElement('form');
 news.className='footer-newsletter';
 news.innerHTML='<label for="newsletterEmail" data-cebo-copy="newsletterTitle">Newsletter</label>'+
  '<input id="newsletterEmail" type="email" name="email" required data-cebo-placeholder="newsletterPlaceholder">'+
  '<button class="add" type="submit" data-cebo-copy="newsletterButton">S’INSCRIRE</button><p role="status"></p>';
 news.hidden=ceBoTheme(config).showNewsletter===false;
 news.onsubmit=async event=>{
  event.preventDefault();
  const button=news.querySelector('button'),status=news.querySelector('[role="status"]');
  button.disabled=true;
  try{
   const response=await fetch('/api/newsletter',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:news.elements.email.value})});
   status.textContent=response.ok?shopCopy('newsletterSuccess'):tCebo('Inscription impossible.');
  }catch{status.textContent=tCebo('Inscription impossible.');}
  finally{button.disabled=false;}
 };
 footer.append(news);
 applyShopCopy(footer);
}
async function boot(){try{
 if(adminStorefront){
  const session=await storefrontRequest('/api/session').then(response=>response.json());
  if(!session.admin){location.replace('/admin?boutique=1');return}
 }
 const query=new URLSearchParams();
 if(['availability','ads','appearance'].includes(params.get('preview')))query.set('preview',params.get('preview'));
 if(productId)query.set('fiche',productId);
 if(params.get('masques')==='1')query.set('masques','1');
 let r=await storefrontRequest('/api/catalogue?'+query);if(!r.ok)throw Error();let result=await r.json();articles=result.products;hiddenView=result.hiddenView===true;config=result.config;migrateClearHandleThermosCart();
 if(promoPage||hiddenView){
  document.querySelectorAll('#home > section:not(#catalogue)').forEach(section=>section.hidden=true);
  if(promoPage)document.title='Promotions — CÉBO';
 }setLiveTranslations(config.translations);groups=HomeTiles.categoriesWithGifts(config.categories).map(g=>({...g,cat:g.name}));
 config.categoryMemberships=[...(config.categoryMemberships||[]),...(config.giftProductIds||[]).map(id=>({id,cat:HomeTiles.giftCategory.name,sub:''}))];product=articles.find(a=>a.id===productId);if(product?.variants.length)variant=(requiresVariantSelection(product)||product.id==='diffuseur-home-aromatic-life-100-ml')?(product.variants.some(v=>v.name===params.get('taille'))?params.get('taille'):''):product.variants[0].name;if(product?.variantKind==='matrix')matrixSize=product.variants.find(v=>v.name===variant)?.size||'';if(articles.some(a=>a.id==='11'&&a.variantKind==='size')){for(let [old,next] of [['11','11~Petite'],['12','11~Grande']])if(cart[old]){cart[next]=(cart[next]||0)+cart[old];delete cart[old]}fav=fav.map(id=>id==='12'?'11':id).filter((id,i,a)=>a.indexOf(id)===i);localStorage.ceboCart=JSON.stringify(cart);localStorage.ceboFav=JSON.stringify(fav)}const ringId='verres-anneau-dore-6';if(cart[ringId]&&articles.find(a=>a.id===ringId)?.variants.some(v=>v.name==='Lisse')){const smoothKey=ringId+'~Lisse';cart[smoothKey]=(cart[smoothKey]||0)+cart[ringId];delete cart[ringId];localStorage.ceboCart=JSON.stringify(cart)}cart=Object.fromEntries(Object.entries(cart).filter(([k])=>entry(k)));fav=fav.filter(id=>articles.some(a=>a.id===id));renderVerticalMenu();if(config.banner)document.querySelector('.top').textContent=config.banner;if(config.color){document.querySelector('.top').style.background=config.color;document.documentElement.style.setProperty('--cebo-accent',config.color)}if(config.logo)document.querySelectorAll('.curved-logo').forEach(x=>{let img=document.createElement('img');img.src=config.logo;img.alt='CÉBO';img.style.maxHeight='60px';x.replaceChildren(img)});storefrontRequest('/api/session').then(r=>r.json()).then(x=>{if(adminStorefront&&x.admin){storefrontAdmin=true;attachStorefrontEditButton();let a=document.createElement('a');a.href='/admin?tableau=1';a.textContent='Tableau de bord';
 a.addEventListener('click',async event=>{
  if(!storefrontNonce)return;
  event.preventDefault();
  try{await storefrontDashboardEntry();location.assign(a.href)}
  catch{location.assign('/admin?boutique=1')}
 });a.style.fontSize='11px';a.style.padding='8px';const hiddenLink=a.cloneNode();
 hiddenLink.href='/?masques=1#catalogue';
 hiddenLink.textContent='Produits masqués';
 const exit=document.createElement('a');
 exit.href='/';exit.textContent='Boutique client';exit.dataset.customerStorefront='true';
 exit.addEventListener('click',()=>sessionStorage.removeItem('ceboStorefrontVisit'));
 const label=document.createElement('div');
 label.textContent='Boutique admin · ';
 const giftAdminLink=document.createElement('a');
 giftAdminLink.href='/admin?cadeaux=1';
 giftAdminLink.addEventListener('click',async event=>{
  if(!storefrontNonce)return;
  event.preventDefault();
  try{await storefrontDashboardEntry();location.assign(giftAdminLink.href)}
  catch{location.assign('/admin?boutique=1')}
 });
 giftAdminLink.textContent='Choisir les produits à offrir';
 giftAdminLink.style.cssText='color:inherit;text-decoration:underline';
 label.append(giftAdminLink);
 label.style.cssText='padding:8px 16px;text-align:center;background:#394035;color:white;font-size:14px';
 document.body.prepend(label);
 document.querySelector('.icons').prepend(a,hiddenLink,exit)}}).catch(()=>{});renderStorefrontFooter();if(catalogueReturn){selected=catalogueReturn.category;sub=catalogueReturn.subcategory;cataloguePage=catalogueReturn.page;el('query').value=catalogueReturn.query;searchOrigin=catalogueReturn.searchOrigin||null;setSearchOpen(catalogueReturn.searchOpen)}else if(params.has('search')){setSearchOpen(true);el('query').focus({preventScroll:true})}render();if(config.appearance)applyCeBoAppearance(ceBoTheme(config));if(!detail){if(!promoPage&&!hiddenView)setupHeroCarousel(config,articles.filter(p=>catalogMembership(p,selected,sub,config)),articles);if(params.has('favoris')){document.querySelectorAll('#home > section:not(#catalogue)').forEach(x=>x.hidden=true);el('catalogueTitle').textContent=ceboLanguage==='ar'?'المفضلة':'Mes favoris'}}if(typeof finishAppearancePreview==='function')finishAppearancePreview();if(params.has('preview')&&window.parent!==window)window.parent.postMessage({type:'CEBO_READY'},location.origin)}catch{el('products').textContent='Catalogue temporairement indisponible.';if(detail){el('home').hidden=true;el('detail').hidden=false;el('detail').textContent='Catalogue temporairement indisponible.'}}}
function showCeboLoading(){document.documentElement.classList.add('cebo-loading')}function hideCeboLoading(){document.documentElement.classList.remove('cebo-loading')}
document.addEventListener('click',event=>{
 const link=event.target.closest('a[href]');
 const href=link?.getAttribute('href');
 if(!adminStorefront||!href||href.startsWith('#')||link.dataset.customerStorefront||link.hasAttribute('download'))return;
 const destination=adminStorefrontURL(href);
 if(destination!==href)link.setAttribute('href',destination);
},true);
document.addEventListener('click',e=>{let a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target&&a.target!=='_self'||a.hasAttribute('download'))return;let u=new URL(a.href,location.href);if(u.origin===location.origin&&(u.pathname!==location.pathname||u.search!==location.search)){showCeboLoading();setTimeout(hideCeboLoading,12000)}});
const returningToCatalogue=!detail&&performance.getEntriesByType('navigation')[0]?.type==='back_forward';
const catalogueReturn=returningToCatalogue?history.state?.ceboCatalogue:null;
if(!detail){
 history.scrollRestoration='manual';
 window.addEventListener('pagehide',()=>{
  history.replaceState({...history.state,ceboCatalogue:{
   top:window.scrollY,page:cataloguePage,category:selected,subcategory:sub,
   query:el('query').value,searchOrigin,searchOpen:el('search').classList.contains('open')
  }},'');
 });
}
function restoreCataloguePosition(state){
 if(state)window.scrollTo({top:state.top,behavior:'instant'});
}
window.addEventListener('pageshow',e=>{
 if(!e.persisted)return;
 if(!detail)restoreCataloguePosition(history.state?.ceboCatalogue);
 hideCeboLoading();
});
boot().then(async()=>{
 if(catalogueReturn){
  await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
  restoreCataloguePosition(catalogueReturn);
 }
 if(params.get("checkout")==="1"&&config.delivery)renderCheckout();
 else if(!catalogueReturn)startStorefrontMotion();
}).finally(hideCeboLoading);

function startStorefrontMotion(){
 if(params.has('preview')||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const hero=document.querySelector('.hero');
 if(hero&&!hero.hidden&&hero.dataset.animate!=='false')hero.classList.add('cebo-intro');
 if(typeof IntersectionObserver==='undefined')return;
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(!entry.isIntersecting)continue;
   observer.unobserve(entry.target);
   entry.target.animate?.([{opacity:.58,translate:'0 12px'},{opacity:1,translate:'0 0'}],{
    duration:460,easing:'cubic-bezier(.21,.72,.25,1)'
   });
  }
 },{threshold:.16});
 document.querySelectorAll('.selection-card,.story-copy,.detail-gallery').forEach(node=>{
  if(!node.closest('[hidden]'))observer.observe(node);
 });
}

function starGlassViews(product, option){
 if(product.id!=='coffret-verres-etoile-orientale')return '';
 const silver=option?.name==='Argenté';
 const arabic=ceboLanguage==='ar';
 const views=silver?[1341,1557]:[1340,1554];
 const label=arabic?'الزجاج نفسه من زاويتين':'Même verre, deux motifs selon l’angle de vue';
 return '<section class="star-glass-views" aria-label="'+label+'"><p>'+label+'</p><div>'+views.map((number,index)=>{
  const caption=(arabic?'زاوية ':'Angle ')+(index+1);
  return '<figure><img loading="lazy" src="/tea-studio-'+number+'.jpg" alt="'+caption+'"><figcaption>'+caption+'</figcaption></figure>';
 }).join('')+'</div></section>';
}
function swanOptions(product){
 const formats=[...new Set(product.variants.filter(v=>v.available!==false).map(v=>v.size).filter(Boolean))];
 const withinFormat=product.variants.map((v,index)=>({v,index})).filter(({v})=>v.size===matrixSize);
 const selected=withinFormat.find(({v})=>v.name===variant)?.v;
 const hint=!matrixSize?'Choisissez un format pour voir ses motifs.':!selected?'Choisissez un motif de manche.':'';
 const buttons=formats.map(size=>{
  const prices=[...new Set(product.variants.filter(v=>v.size===size&&v.available!==false).map(v=>v.price))];
  const price=prices.length===1?(prices[0]==null?tCebo('Prix sur demande'):money(prices[0])):'';
  return '<button type="button" class="matrix-chip '+(size===matrixSize?'selected':'')+'" data-matrix-size="'+esc(size)+'" aria-pressed="'+(size===matrixSize)+'">'+esc(size)+(price?' · '+esc(price):'')+'</button>';
 }).join('');
 const motifs=withinFormat.map(({v,index})=>'<button type="button" class="size-option '+(v.name===variant?'selected':'')+'" data-variant="'+index+'" aria-pressed="'+(v.name===variant)+'" '+(v.available===false?'disabled':'')+'>'+(v.img?'<span class="size-circle"><img class="size-thumb" loading="lazy" src="'+esc(catalogueImage(v.img))+'" alt=""></span>':'')+'<span>'+esc(v.colorName)+'</span></button>').join('');
 return '<p class="variant-label">Format</p><div class="matrix-options">'+buttons+'</div>'+
  (matrixSize?'<p class="variant-label">Motif du manche</p><div class="variant-options">'+motifs+'</div>':'')+
  '<p class="variant-hint" id="variantHint">'+hint+'</p>';
}
function matrixOptions(p){let sizes=[...new Set(p.variants.map(v=>v.size).filter(Boolean))],colors=[...new Set(p.variants.map(v=>v.colorName).filter(Boolean))];return '<p class="variant-label">Nombre d’étages</p><div class="matrix-options">'+sizes.map(s=>'<button data-matrix-size="'+esc(s)+'" class="matrix-chip '+(matrixSize===s?'selected':'')+'" '+(!p.variants.some(v=>v.size===s&&v.available!==false)?'disabled':'')+'>'+esc(s)+'</button>').join('')+'</div><p class="variant-label">Couleur</p><div class="matrix-options">'+colors.map(c=>{let v=p.variants.find(v=>v.size===matrixSize&&v.colorName===c),disabled=matrixSize?(!v||v.available===false):true;return '<button class="matrix-chip '+(v?.name===variant?'selected':'')+'" data-matrix-color="'+esc(c)+'" '+(disabled?'disabled':'')+'><span class="matrix-swatch" style="background:'+esc(p.variants.find(v=>v.colorName===c)?.color||'#888')+'"></span>'+esc(tCebo(c))+'</button>'}).join('')+'</div><p class="variant-hint" id="variantHint">'+(!matrixSize?'Choisissez d’abord le nombre d’étages.':'Les options grisées et barrées sont indisponibles.')+'</p>'}

function menuCategoryLinks(categories,products,settings){
 const currentCategory=detail?product?.cat:selected;
 const currentSub=detail?product?.sub:sub;
 const current=onPage=>onPage?' aria-current="page"':'';
 return HomeTiles.categoriesWithGifts(categories).map(category=>{
  const active=category.name===currentCategory;
  const subs=storefrontSubcategories(category,products,settings);
  const gift=category.name===HomeTiles.giftCategory.name;
  const photo=gift?'<span class="menu-rayon-photo menu-rayon-gift" aria-hidden="true">'+
   '<span class="gift-paper gift-paper-left"></span><span class="gift-paper gift-paper-right"></span><span class="gift-bow"></span></span>'
   :category.image
    ?'<img class="menu-rayon-photo" src="'+esc(catalogueImage(category.image))+'" alt="" width="58" height="58" decoding="async">'
    :'<span class="menu-rayon-photo" aria-hidden="true"></span>';
  const title='<span class="menu-rayon-name"'+(gift?' data-cebo-copy="giftTitle"':'')+'>'+esc(gift?shopCopy('giftTitle'):tCebo(category.title))+'</span>';
  const chevron='<span class="menu-rayon-chevron" aria-hidden="true"></span>';
  if(!subs.length)return '<a class="menu-rayon-row menu-rayon-single" href="'+catUrl(category.name)+'"'+current(active)+'>'+photo+title+chevron+'</a>';
  return '<details class="menu-rayon" name="cebo-menu-rayons" data-menu-category="'+esc(category.name)+'">'+
   '<summary class="menu-rayon-row">'+photo+title+chevron+'</summary>'+
   '<div class="menu-rayon-subtitles">'+
   '<a class="menu-rayon-all" href="'+catUrl(category.name)+'"'+current(active&&!currentSub)+'>'+
    esc(tCebo('Tout voir'))+' · '+esc(tCebo(category.title))+'</a>'+
   subs.map(name=>'<a href="'+catUrl(category.name,name)+'"'+current(active&&name===currentSub)+'>'+esc(tCebo(name))+'</a>').join('')+
   '</div></details>';
 }).join('');
}

function updateMenuCategoryLinks(list,categories,products,settings){
 const links=menuCategoryLinks(categories,products,settings);
 if(list.dataset.links===links)return;
 const previous=[...list.querySelectorAll('.menu-rayon')];
 const openCategory=previous.length?previous.find(item=>item.open)?.dataset.menuCategory
  :(detail?product?.cat:selected);
 const focused=document.activeElement;
 const href=list.contains(focused)?focused.getAttribute('href'):null;
 const summaryCategory=list.contains(focused)?focused.closest('summary')?.parentElement.dataset.menuCategory:null;
 list.innerHTML=links;
 list.dataset.links=links;
 const next=[...list.querySelectorAll('.menu-rayon')];
 const opened=next.find(item=>item.dataset.menuCategory===openCategory);
 if(opened)opened.open=true;
 const target=href?[...list.querySelectorAll('a')].find(link=>link.getAttribute('href')===href)
  :summaryCategory?next.find(item=>item.dataset.menuCategory===summaryCategory)?.querySelector('summary'):null;
 if(href||summaryCategory)(target||el('menuOverlay').querySelector('.close'))?.focus({preventScroll:true});
}

let menuRequest=0;
async function refreshMenuCategories(){
 const request=++menuRequest;
 const query=new URLSearchParams({menu:'1'});
 if(params.has('preview'))query.set('preview',params.get('preview'));
 try{
  const response=await storefrontRequest('/api/catalogue?'+query,{cache:'no-store'});
  if(!response.ok||request!==menuRequest)return;
  const snapshot=await response.json();
  const list=el('menuLinks').querySelector('.drawer-categories');
  if(list&&request===menuRequest)updateMenuCategoryLinks(list,snapshot.categories,snapshot.products,snapshot);
 }catch{ /* Keep the last available menu if the connection fails. */ }
}

function renderVerticalMenu(){
 const brands=[...new Set([...((config.brands||[]).map(b=>b.name)),...articles.map(a=>a.brand)].filter(Boolean))]
  .sort((a,b)=>a.localeCompare(b));
 const brandLinks=brands.map(brand=>{
  const logo=config.brands?.find(item=>item.name===brand)?.logo;
  return '<a href="/?brand='+encodeURIComponent(brand)+'#catalogue">'+
   (logo?'<img src="'+esc(logo)+'" alt="">':'<span>'+esc(brand.slice(0,2).toUpperCase())+'</span>')+
   '<b>'+esc(brand)+'</b></a>';
 }).join('')||'<p>'+esc(tCebo('Aucune marque pour le moment.'))+'</p>';
 const menu=el('menuLinks');
 menu.innerHTML='<div class="drawer-categories"></div>'+
  '<div class="cebo-menu-utilities">'+
  '<a class="drawer-nav-link" href="/" data-cebo-copy="navHome">Accueil</a><a class="drawer-nav-link" href="/#catalogue" data-cebo-copy="navShop">Boutique</a>'+
  '<a class="drawer-nav-link" href="/?new=1#catalogue" data-cebo-copy="navNew">Nouveautés</a>'+
  '<details class="drawer-nav-section"><summary data-cebo-copy="navBrands" data-cebo-keep-icon>Marques <span aria-hidden="true">⌄</span></summary><div class="drawer-brands">'+brandLinks+'</div></details>'+
  '<a class="drawer-nav-link" href="/#cebo-about" data-cebo-copy="navStory">À propos</a><a class="drawer-nav-link" href="/#cebo-contact" data-cebo-copy="navContact">Contact</a>'+
  '<div class="drawer-language"><label for="ceboLang">'+(ceboLanguage==='ar'?'اللغة':'Langue')+'</label>'+
  '<select id="ceboLang" onchange="setCeboLanguage(this.value)"><option value="fr" '+(ceboLanguage==='fr'?'selected':'')+
  '>Français</option><option value="ar" '+(ceboLanguage==='ar'?'selected':'')+'>العربية</option></select></div></div>';
 const logo=el('menuOverlay').querySelector('.cebo-menu-logo');
 if(config.logo)logo.src=config.logo;
 updateMenuCategoryLinks(menu.querySelector('.drawer-categories'),groups,articles,config);
 applyShopCopy(menu);
}

document.getElementById('menuLinks').addEventListener('click',event=>{
 if(!event.target.closest('a'))return;
 if(event.defaultPrevented||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
 toggleMenu(false,true);
});

function renderCataloguePagination(pages){let bar=el('cataloguePagination');if(!bar){bar=document.createElement('div');bar.id='cataloguePagination';el('products').after(bar)}bar.innerHTML=pages>1?'<nav class="catalogue-pagination" aria-label="Pagination"><button data-page="'+(cataloguePage-1)+'" '+(cataloguePage===1?'disabled':'')+'>‹ '+tCebo('Précédent')+'</button>'+Array.from({length:pages},(_,i)=>i+1).filter(n=>n===1||n===pages||Math.abs(n-cataloguePage)<=2).map((n,i,arr)=>(i&&n-arr[i-1]>1?'<span aria-hidden="true">…</span>':'')+'<button data-page="'+n+'" class="'+(n===cataloguePage?'active':'')+'" '+(n===cataloguePage?'aria-current="page"':'')+'>'+n+'</button>').join('')+'<button data-page="'+(cataloguePage+1)+'" '+(cataloguePage===pages?'disabled':'')+'>'+tCebo('Suivant')+' ›</button></nav>':'';bar.querySelectorAll('[data-page]').forEach(b=>b.onclick=()=>{cataloguePage=Number(b.dataset.page);let u=new URL(location.href);if(cataloguePage===1)u.searchParams.delete('page');else u.searchParams.set('page',cataloguePage);u.hash='catalogue';history.replaceState(null,'',u);render();el('catalogue').scrollIntoView({behavior:'smooth'})})}
el('query').oninput=()=>{cataloguePage=1;render()};
el('clearSearch').onclick=()=>{
 el('query').value='';
 cataloguePage=1;
 render();
 el('query').focus();
};

(function(){if(params.has('preview'))return;let id;try{id=localStorage.getItem('ceboVisitId');if(!id){id=crypto.randomUUID();localStorage.setItem('ceboVisitId',id)}}catch{return}function ping(){if(document.visibilityState==='visible')fetch('/api/visit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id}),keepalive:true}).catch(()=>{})}ping();setInterval(ping,30000);document.addEventListener('visibilitychange',ping)})();

function shopBack(){try{if(document.referrer&&new URL(document.referrer).origin===location.origin&&history.length>1){history.back();return}}catch{}if(detail){location.href=adminStorefrontURL(product?catUrl(product.cat):'/#catalogue');return}if(params.has('favoris')||params.has('cat')||params.has('brand')||params.has('new')||params.has('search')||location.hash){location.href='/';return}window.scrollTo({top:0,behavior:'smooth'})}

function openFavorites(){showCeboLoading();location.href=adminStorefrontURL('/?favoris=1#catalogue')}

if(new URLSearchParams(location.search).get('preview')==='appearance')document.addEventListener('click',e=>{let a=e.target.closest('a[href]');if(!a||a.target==='_blank')return;let u=new URL(a.href,location.origin);if(u.origin!==location.origin||u.pathname.startsWith('/admin'))return;if(u.pathname===location.pathname&&u.search===location.search)return;u.searchParams.set('preview','appearance');a.href=u.href},true);
