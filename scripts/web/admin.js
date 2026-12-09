const $=id=>document.getElementById(id),esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),money=n=>n===null||n===undefined?'—':Number(n||0).toLocaleString('fr-DZ')+' DA';
const adminQuery = new URLSearchParams(location.search);
let data,tab=adminQuery.has('organiser')||adminQuery.has('cadeaux')?'Produits':'Tableau de bord',edit=null,catalogView=adminQuery.has('cadeaux')?'gifts':adminQuery.has('organiser')?'order':'products',catalogCategory='',catalogSub='',catalogBrand='',orderFilter='',orderSearch='';
const storefrontProductId=new URLSearchParams(location.search).get('fiche');
let productEditPosition=null;
let productSaveDeadline=0,productSaveEstimate=5000;
const tabs=['Tableau de bord','Produits','Commandes','Promotions','Espace publicitaire','État de la boutique','Livraisons','Clients','Apparence','Traductions','Paramètres'];
const statuses=['En attente','Confirmée','Expédiée','Livrée','Annulée'];
const adminVisit=document.querySelector('meta[name="cebo-admin-visit"]')?.content;
document.getElementById('adminStorefrontLink')?.addEventListener('click',()=>{
 if(adminVisit)sessionStorage.setItem('ceboStorefrontVisit',adminVisit);
});
document.getElementById('customerStorefrontLink')?.addEventListener('click',()=>sessionStorage.removeItem('ceboStorefrontVisit'));
let workExpires=Number(document.querySelector('meta[name="cebo-work-expires"]')?.content||0);
function updateWorkCountdown(){
 if(!workExpires)return;
 const remaining=Math.ceil((workExpires-Date.now())/1000);
 if(remaining<=0){location.replace(location.href);return}
 const output=$('workCountdown');
 if(output)output.textContent=[Math.floor(remaining/3600),Math.floor(remaining/60)%60,remaining%60]
  .map(value=>String(value).padStart(2,'0')).join(':');
}
setInterval(updateWorkCountdown,1000);
window.addEventListener('pageshow',event=>{
 if(event.persisted)location.reload();
});
function workSessionEditor(){
 return '<div class="box"><h3>Session de travail</h3>'+
  (workExpires
   ? '<p>Temps restant <strong id="workCountdown"></strong></p><button type="button" onclick="changeWorkSession(false,this)">Terminer et se déconnecter</button>'
   : '<p>Active la session pour pouvoir revenir dans l’administration pendant 2 heures sans ressaisir ton mot de passe.</p><button type="button" onclick="changeWorkSession(true,this)">Activer pour 2 heures</button>')+
  '<p id="workSessionMessage" role="status"></p></div>';
}
async function changeWorkSession(enable,button){
 button.disabled=true;
 try{
  if(enable){
   const result=await api('work-session','POST');
   workExpires=result.expires;
   if(tab==='Paramètres'){
    const box=button.closest('.box');
    box.outerHTML=workSessionEditor();
    updateWorkCountdown();
   }
  }else{
   await api('work-session','DELETE');
   location.replace('/admin');
  }
 }catch(error){
  const status=$('workSessionMessage');
  if(status)status.textContent=error.message;
 }finally{
  button.disabled=false;
 }
}
async function api(path,method='GET',body){
 const headers={'Content-Type':'application/json'};
 if(adminVisit)headers['X-Cebo-Admin-Visit']=adminVisit;
 const response=await fetch('/api/admin/'+path,{method,headers,...(body?{body:JSON.stringify(body)}:{})});
 const result=await response.json();
 if(response.status===403&&result.error==='Connexion administrateur requise')location.replace(location.href);
 if(!response.ok)throw Object.assign(new Error(result.error),{product:result.product});
 return result;
}
async function load(){try{data=await api('data');render()}catch(e){$('error').textContent=e.message}}
async function act(fn){try{$('error').textContent='';await fn();if(!storefrontProductId)await load()}catch(e){$('error').textContent=e.message;if(storefrontProductId)$('error').scrollIntoView({block:'nearest'})}}
function go(t){if(catalogView==='order'){if(!canLeaveOrder())return;reorderState=null;history.replaceState(null,'','/admin');catalogView='products'}tab=t;edit=null;orderFilter='';orderSearch='';if(t==='Produits'){catalogView='products';catalogCategory='';catalogSub='';catalogBrand=''}render()}
function table(head,rows){return '<div class="scroll"><table><thead><tr>'+head.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.join('')+'</tbody></table></div>'}
function field(label,id,value='',type='text'){const price=id==='price'||/^vprice[0-9]+$/.test(id);return '<label for="'+id+'">'+label+'</label><input id="'+id+'" type="'+type+'" value="'+esc(value)+'"'+(price?' placeholder="Prix manquant"':'')+'>'}
function area(label,id,v=''){return '<label for="'+id+'">'+label+'</label><textarea id="'+id+'">'+esc(v)+'</textarea>'}
const val=id=>$(id).value,check=id=>$(id).checked;
async function normalizePhoto(file,max=1000,maxBytes=390000){let bmp=await createImageBitmap(file),canvas=document.createElement('canvas');try{let scale=Math.min(1,max/Math.max(bmp.width,bmp.height));for(let i=0;i<8;i++){canvas.width=Math.max(1,Math.round(bmp.width*scale));canvas.height=Math.max(1,Math.round(bmp.height*scale));let ctx=canvas.getContext('2d');ctx.fillStyle='#ffffff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(bmp,0,0,canvas.width,canvas.height);for(let quality of [.82,.7,.56,.42]){let image=canvas.toDataURL('image/jpeg',quality);if(image.length<=maxBytes)return image}scale*=.8}throw Error('Impossible de redimensionner cette photo.')}finally{bmp.close()}}
async function photo(id,old=''){let input=$(id),f=input?.files[0];return f?normalizePhoto(f,input.id==='closeBackground'||input.id.startsWith('slideImage')?1200:850):old}

function render(){if(!data)return;closeRepeatOrder();renderNav();let p=data.products,o=data.orders,c=data.config;let html='<h2>'+tab+'</h2>';
if(tab==='Tableau de bord'){let delivered=o.filter(x=>x.status==='Livrée'),card=(label,n,action='',extra='')=>'<button class="dashboard-tile '+extra+'" '+(action?'onclick="'+action+'"':'disabled')+'><span>'+esc(label)+'</span><strong>'+esc(n)+'</strong>'+(action?'<i>→</i>':'')+'</button>';html+='<section class="dash-section"><h3>Produits</h3><div class="dash-grid">'+card('Total des produits',p.length,"go('Produits')",'dash-main')+c.categories.map((cat,i)=>card(cat.title,p.filter(x=>x.cat===cat.name).length,'dashboardCategory('+i+')')).join('')+'</div></section><section class="dash-section"><h3>Commandes</h3><div class="dash-grid">'+card('Total des commandes',o.length,"go('Commandes')",'dash-main')+statuses.map((st,i)=>card('Commandes '+st.toLowerCase(),o.filter(x=>x.status===st).length,'dashboardOrders('+i+')','order-status-'+i)).join('')+card('Chiffre d’affaires livré',money(delivered.reduce((s,x)=>s+x.total,0)),"dashboardOrders(3)")+'</div></section><section class="dash-section"><h3>Fréquentation <span class="live-dot"></span></h3><div class="dash-grid"><div class="dashboard-tile"><span>Visiteurs en ligne</span><strong id="trafficActive">—</strong><small>Actifs dans les 90 dernières secondes</small></div><div class="dashboard-tile"><span>Visiteurs sur 24 h</span><strong id="trafficToday">—</strong><small>Navigateurs distincts, estimation</small></div></div><p class="muted">Statistiques à partir de cette mise à jour, hors administration.</p></section>'+'<div class="box"><h3>Ventes livrées</h3><div class="toolbar"><button onclick="chart(1)">Jour</button><button onclick="chart(7)">Semaine</button><button onclick="chart(30)">Mois</button></div><div id="chart"></div></div><div class="box"><h3>Produits les plus vendus</h3>'+table(['Produit','Quantité'],Object.entries(delivered.flatMap(x=>x.items).reduce((m,i)=>(m[i.name]=(m[i.name]||0)+i.qty,m),{})).sort((a,b)=>b[1]-a[1]).map(([n,q])=>'<tr><td>'+esc(n)+'</td><td>'+q+'</td></tr>'))+'</div>'}
if(tab==='Produits'){html+=catalogNav();if(catalogView==='categories')html+=categoryEditor(c.categories);else if(catalogView==='brands')html+=catalogBrands(c);else if(catalogView==='gifts'||catalogView==='home-selection')html+=curatedProductEditor(catalogView==='gifts');else if(catalogView==='order')html+=orderWorkspace();else{html+=catalogContext();html+='<div class="toolbar"><button class="primary" onclick="openProduct()">+ Ajouter un produit</button></div>';if(edit!==null)html+=productEditorForm(edit);html+=productCardGrid(p,c)}}
if(tab==='Commandes'){html+='<div class="toolbar"><button onclick="dashboardOrders(-1)">Toutes les commandes</button>'+statuses.map((st,i)=>'<button class="'+(orderFilter===st?'primary':'')+'" onclick="dashboardOrders('+i+')">'+esc(st)+' ('+o.filter(x=>x.status===st).length+')</button>').join('')+'</div>';html+='<div class="box"><label for="orderSearch">Rechercher une commande</label><input id="orderSearch" placeholder="Référence, nom ou téléphone" value="'+esc(orderSearch)+'" oninput="orderSearch=this.value;renderOrderResults()"></div><div id="orderResults">'+orderResults()+'</div>';}
if(tab==='Espace publicitaire')html+=advertEditor(c);
if(tab==='État de la boutique')html+=availabilityEditor(c);
if(tab==='Promotions')html+='<div class="box">'+field('Texte de la bannière','banner',c.banner)+'<button onclick="saveConfig({banner:val(\'banner\')})">Enregistrer la bannière</button></div>'+promotionEditor(c.promotions||[]);

if(tab==='Livraisons')html+='<div class="notice"><strong>E-com Delivery · départ Oran</strong><br>Renseigne les prix en DA pour chaque wilaya. Une wilaya sans tarif ne peut pas être choisie à la commande.</div>'+listEditor('delivery',['wilaya','domicile','bureau','delai'],c.delivery);
if(tab==='Clients')html+='<div class="toolbar"><button onclick="exportClients()">Exporter les clients CSV</button><button onclick="exportNewsletter()">Exporter newsletter CSV</button></div>'+table(['Client','Téléphone','Wilaya','Commandes'],Object.values(o.reduce((m,x)=>{let a=m[x.phone]||{name:x.name,phone:x.phone,wilaya:x.wilaya,count:0};a.count++;m[x.phone]=a;return m},{})).map(x=>'<tr><td>'+esc(x.name)+'</td><td>'+esc(data.config.categories.find(c=>c.name===x.cat)?.title||x.cat)+(x.sub?'<br><small>'+esc(x.sub)+'</small>':'')+'</td><td>'+esc(x.phone)+'</td><td>'+esc(x.wilaya)+'</td><td>'+x.count+'</td></tr>'))+'<h3>Newsletter</h3>'+table(['Email','Date'],data.newsletter.map(x=>'<tr><td>'+esc(x.email)+'</td><td>'+esc(x.created)+'</td></tr>'));
if(tab==='Apparence')html+=appearanceEditor();
if(tab==='Traductions')html+=translationEditor();
if(tab==='Paramètres'){queueMicrotask(()=>{if($('paginationMode'))previewPagination();updateWorkCountdown()})}if(tab==='Paramètres')html+=workSessionEditor()+'<div class="box"><h3>Pagination du catalogue</h3><p class="muted">Réglage appliqué à chaque catégorie et sous-catégorie. Les variantes comptent comme un seul produit.</p><label for="paginationMode">Mode de pagination</label><select id="paginationMode" onchange="previewPagination()"><option value="size" '+(c.cataloguePaginationMode!=='pages'?'selected':'')+'>Nombre de produits par page</option><option value="pages" '+(c.cataloguePaginationMode==='pages'?'selected':'')+'>Nombre de pages souhaité</option></select><div id="paginationSize"><label for="pageSize">Produits par page (1 à 400)</label><input id="pageSize" type="number" min="1" max="400" value="'+esc(c.cataloguePageSize||20)+'" oninput="previewPagination()"></div><div id="paginationPages"><label for="targetPages">Nombre de pages souhaité (1 à 400)</label><input id="targetPages" type="number" min="1" max="400" value="'+esc(c.catalogueTargetPages||2)+'" oninput="previewPagination()"></div><div id="paginationPreview"></div><button class="primary" onclick="savePagination()">Enregistrer la pagination</button></div><div class="box">'+field('Téléphone','phone',c.phone)+field('E-mail','email',c.email)+field('Adresse','address',c.address)+field('Réseaux sociaux','social',c.social)+area('Conditions de vente','terms',c.terms)+field('Couleur principale','color',c.color,'color')+'<label>Logo</label><input id="logo" type="file" accept="image/*"><div class="toolbar"><button class="primary" onclick="saveSettings()">Enregistrer</button></div><p class="muted">Accès réservé au compte ChatGPT propriétaire. Aucun mot de passe dans le code.</p></div>';
$('app').innerHTML=html;if(tab==='Produits'&&catalogView==='categories')updateHomeTilePreview();if(tab==='État de la boutique')initAvailabilityPreview();if(tab==='Apparence')initAppearance();if(tab==='Espace publicitaire'){renderAds();initAdPreview();}if(tab==='Traductions')renderTranslationRows();if(tab==='Tableau de bord'){chart(7);refreshTraffic()}if(tab==='Produits'&&catalogView==='order')initOrderWorkspace();if(tab==='Produits'&&catalogView==='products'&&edit!==null){placeProductEditor();initializeProductEditor()}}
function chart(days){let o=data.orders.filter(x=>x.status==='Livrée'),b=[];for(let i=6;i>=0;i--){let end=Date.now()-i*days*864e5,start=end-days*864e5;b.push({label:new Date(start).toLocaleDateString('fr-FR'),total:o.filter(x=>Date.parse(x.created)>start&&Date.parse(x.created)<=end).reduce((s,x)=>s+x.total,0)})}let max=Math.max(1,...b.map(x=>x.total));$('chart').innerHTML=b.map(x=>'<div class="chartrow"><span>'+x.label+'</span><div class="bar" style="width:'+100*x.total/max+'%"></div><span>'+money(x.total)+'</span></div>').join('')}
function productEditorForm(q){
 return '<div class="box edit"><h3>Fiche produit</h3><div class="formgrid"><div>'+field('Nom','name',q.name)+field('Marque','brand',q.brand)+categoryFields(q)+'</div><div>'+field('Prix final de vente (DA)','price',q.price,'number')+field('Ancien prix avant réduction (DA) — facultatif','originalPrice',q.originalPrice||'', 'number')+'<div class="promo-preview" id="promoPreview"></div>'+field('Prix d’achat DA','cost',q.cost,'number')+'<label>Marge unitaire : '+money(q.price==null?null:q.price-q.cost)+'</label><label><input id="visible" type="checkbox" '+(q.visible?'checked':'')+'> Visible</label><label><input id="featured" type="checkbox" '+(q.featured?'checked':'')+'> Mis en avant <small title="Priorité dans le catalogue général">ⓘ</small></label></div><div class="wide">'+area('Description','desc',q.desc)+area('Étiquettes de caractéristiques (une par ligne)','specs',q.specs)+ '<div id="productPhotoEditor"></div><h3>Variantes</h3><label>Type de variante</label><select id="variantKind"><option value="color">Coloris</option><option value="size" '+(q.variantKind==='size'?'selected':'')+'>Taille</option><option value="matrix" '+(q.variantKind==='matrix'?'selected':'')+'>Taille + couleur</option></select>'+field('Libellé affiché au client (facultatif)','variantLabel',q.variantLabel)+'<div id="variants"></div><button onclick="addVariant()">+ Variante</button></div></div><div class="toolbar"><button class="primary" id="saveProductButton" onclick="saveProduct()" '+(productSaveDeadline?'disabled':'')+'>Enregistrer</button><span id="productSaveStatus" class="muted" role="status">'+productSaveMessage()+'</span><button onclick="closeProductEditor()">Annuler</button></div></div>';
}
function initializeProductEditor(){
 renderProductPhotos();
 renderVariants();
 $('cat').onchange=()=>refreshSubs('');
 $('price').oninput=previewDiscount;
 $('originalPrice').oninput=previewDiscount;
 previewDiscount();
}
// Let the wheel scroll the form without stepping a focused price field.
$('app').addEventListener('wheel',event=>{
 const field=event.target;
 if(field===document.activeElement&&field.matches('.box.edit input[type="number"]')&&
    /^(?:price|originalPrice|cost|v(?:price|old|cost)\d+)$/.test(field.id))field.blur();
},{passive:true});
let storefrontEditorSnapshot;
function storefrontEditorState(){
 const fields=[...$('app').querySelectorAll('input,select,textarea')].map(field=>[
  field.id,
  field.type==='checkbox'?field.checked:field.value
 ]);
 return JSON.stringify([fields,edit.img,edit.photos,edit.hoverPhoto,edit.hoverImage,edit.variants.map(v=>v.img)]);
}
function requestStorefrontEditorClose(){
 if(productSaveDeadline||$('confirmStorefrontClose'))return;
 const close=()=>parent.postMessage({type:'CEBO_PRODUCT_EDIT_CLOSED'},location.origin);
 if(!edit||storefrontEditorSnapshot===undefined||storefrontEditorSnapshot===storefrontEditorState()){
  close();
  return;
 }
 const dialog=document.createElement('dialog');
 dialog.id='confirmStorefrontClose';
 dialog.setAttribute('aria-labelledby','storefrontCloseQuestion');
 dialog.innerHTML='<h3 id="storefrontCloseQuestion">Voulez-vous enregistrer vos modifications ?</h3><div class="toolbar"><button type="button" class="primary" data-action="save">Enregistrer</button><button type="button" data-action="discard">Quitter sans enregistrer</button><button type="button" data-action="keep" autofocus>Continuer à modifier</button></div>';
 dialog.addEventListener('click',event=>{
  const action=event.target.closest('[data-action]')?.dataset.action;
  if(!action)return;
  dialog.close();
  if(action==='save')saveProduct();
  if(action==='discard')close();
 });
 dialog.addEventListener('close',()=>dialog.remove(),{once:true});
 document.body.append(dialog);
 dialog.showModal();
}
async function loadStorefrontEditor(){
 document.body.classList.add('storefront-editor');
 window.addEventListener('message',event=>{
  if(event.origin===location.origin&&event.source===parent&&event.data?.type==='CEBO_PRODUCT_EDIT_REQUEST_CLOSE'){
   requestStorefrontEditorClose();
  }
 });
 document.addEventListener('keydown',event=>{
  if(event.key!=='Escape'||$('confirmStorefrontClose'))return;
  event.preventDefault();
  requestStorefrontEditorClose();
 });
 try{
  data=await api('product?id='+encodeURIComponent(storefrontProductId));
  edit=data.product;
  $('app').innerHTML=productEditorForm(edit);
  initializeProductEditor();
  storefrontEditorSnapshot=storefrontEditorState();
 }catch(e){
  $('app').textContent='';
  $('error').textContent=e.message;
 }
}
function productCardGrid(products,config){
 const cards=orderCatalogProducts(products,catalogCategory,catalogSub,config)
  .filter(product=>catalogMembership(product,catalogCategory,catalogSub,config)&&(!catalogBrand||product.brand===catalogBrand));
 if(!cards.length)return '<p class="muted">Aucun produit dans cette sélection.</p>';
 return '<div class="admin-product-collection"><div class="admin-product-grid">'+cards.map(product=>{
  const index=products.indexOf(product);
  const offers=product.variants?.length?product.variants:[product];
  const prices=offers.filter(offer=>offer.price!=null).map(offer=>offer.price);
  const missingPrices=offers.length-prices.length;
  const price=prices.length?(offers.length>1?money(Math.min(...prices))+
   (Math.min(...prices)!==Math.max(...prices)?' à '+money(Math.max(...prices)):''):
   (product.originalPrice>product.price?'<del>'+money(product.originalPrice)+'</del> ':'')+money(product.price)):'';
  const priceWarning=missingPrices===0?'':(!prices.length?'Prix manquant':missingPrices===1?
   '1 variante sans prix':missingPrices+' variantes sans prix');
  const photo=product.img?'<img loading="lazy" decoding="async" alt="" src="'+esc(product.img)+'">':'';
  return '<article class="admin-product-card'+(priceWarning?' admin-price-missing':'')+'" data-admin-product="'+esc(product.id)+'">'+
   '<div class="admin-product-photo">'+photo+'</div><div class="admin-product-info"><h3>'+esc(product.name)+'</h3>'+
   '<dl><div><dt>Prix</dt><dd>'+price+(priceWarning?' <span class="admin-price-warning">'+priceWarning+'</span>':'')+'</dd></div>'+
   '<div><dt>Marge</dt><dd>'+money(product.price==null?null:product.price-product.cost)+'</dd></div></dl>'+
   inlineCategory(product,index)+
   '<div class="admin-product-actions"><button type="button" data-edit-product onclick="openProduct('+index+')">Modifier</button>'+
   '<button type="button" class="danger" onclick="removeProduct('+index+')">Supprimer</button></div></div></article>';
 }).join('')+'</div></div>';
}
function adminProductRow(id){
 return document.querySelector('[data-admin-product="'+CSS.escape(id)+'"]');
}
function placeProductEditor(){
 if(!edit?.id)return;
 const card=adminProductRow(edit.id);
 const editor=document.querySelector('.box.edit');
 if(!card||!editor)return;
 const grid=card.parentElement;
 const cards=[...grid.querySelectorAll('[data-admin-product]')];
 const columns=getComputedStyle(grid).gridTemplateColumns.split(' ').length;
 const lastIndex=Math.min(cards.length,Math.ceil((cards.indexOf(card)+1)/columns)*columns)-1;
 const anchor=cards[lastIndex];
 if(editor.previousElementSibling!==anchor)anchor.after(editor);
}
window.addEventListener('resize',placeProductEditor);
function restoreProductPosition(position,focus=true){
 if(!position)return;
 const row=adminProductRow(position.id);
 if(row){
  window.scrollBy({top:row.getBoundingClientRect().top-position.top,behavior:'instant'});
  if(focus)row.querySelector('[data-edit-product]')?.focus({preventScroll:true});
 }else window.scrollTo({top:position.y,behavior:'instant'});
}
function closeProductEditor(){
 if(storefrontProductId){
  requestStorefrontEditorClose();
  return;
 }
 const position=productEditPosition;
 productEditPosition=null;
 edit=null;
 render();
 restoreProductPosition(position);
}
function openProduct(i){
 const row=i===undefined?null:adminProductRow(data.products[i].id);
 productEditPosition=row?{id:data.products[i].id,top:row.getBoundingClientRect().top,y:scrollY}:null;
 edit=i===undefined?{id:'',name:'',brand:catalogBrand||'',cat:catalogCategory||data.config.categories[0]?.name||'',sub:catalogSub||'',price:null,cost:0,img:'',desc:'',specs:'',visible:true,featured:false,variants:[],photos:[]}:structuredClone(data.products[i]);
 render();
 if(row)restoreProductPosition(productEditPosition,false);
 else requestAnimationFrame(()=>document.querySelector('.box.edit')?.scrollIntoView({block:'start'}));
}
function renderVariants(){let root=$('variants');if(!root)return;root.innerHTML=edit.variants.map((v,i)=>'<section class="variant-editor"><div class="variant-editor-head"><b>Variante '+(i+1)+'</b><button type="button" class="danger" onclick="removeVariant('+i+')">Supprimer</button></div><div class="variant-editor-grid"><div>'+field('Nom de la variante','vname'+i,v.name)+field('Taille / format','vsize'+i,v.size||'')+field('Nom du coloris','vcolorname'+i,v.colorName||'')+'<label><input type="checkbox" id="vavailable'+i+'" '+(v.available!==false?'checked':'')+'> Variante disponible</label>'+field('Couleur','vcolor'+i,v.color||'#888888','color')+'</div><div>'+field('Prix (DA)','vprice'+i,v.price,'number')+field('Ancien prix','vold'+i,v.originalPrice||'','number')+field('Prix d’achat','vcost'+i,v.cost||0,'number')+'</div><div><label>Photo de la variante</label>'+productPhotoTile(v.img,'variant',i)+'<input type="file" id="vimg'+i+'" accept="image/*" onchange="uploadVariantPhoto(this,'+i+')"></div></div></section>').join('')}
function syncVariants(){edit.variants.forEach((v,i)=>{if(!$('vname'+i))return;v.name=val('vname'+i);v.size=val('vsize'+i);v.colorName=val('vcolorname'+i);v.available=check('vavailable'+i);v.color=val('vcolor'+i);v.price=val('vprice'+i).trim()===''?null:Number(val('vprice'+i));v.originalPrice=Number(val('vold'+i));v.cost=Number(val('vcost'+i))})}
function addVariant(){syncVariants();edit.variants.push({name:'',color:'#888888',price:val('price').trim()===''?null:Number(val('price')),img:''});renderVariants()}
function removeVariant(i){syncVariants();edit.variants.splice(i,1);renderVariants()}
async function uploadVariantPhoto(input,i){try{let f=input.files[0];if(!f)return;input.disabled=true;let im=await normalizePhoto(f,850);syncVariants();edit.variants[i].img=im;renderVariants()}catch(e){$('error').textContent=e.message;input.disabled=false}}
function productSaveMessage(){
 if(!productSaveDeadline)return '';
 const seconds=Math.ceil((productSaveDeadline-performance.now())/1000);
 return seconds>0?'Enregistrement… environ '+seconds+' s restantes':'Enregistrement toujours en cours…';
}
async function saveProduct(){
 if(productSaveDeadline)return;
 const started=performance.now();
 productSaveDeadline=started+productSaveEstimate;
 const update=()=>{
  const button=$('saveProductButton'), status=$('productSaveStatus');
  if(button)button.disabled=Boolean(productSaveDeadline);
  const message=productSaveMessage();
  if(status&&status.textContent!==message)status.textContent=message;
 };
 update();
 const timer=setInterval(update,250);
 const position=productEditPosition;
 let saved=false;
 try{
  await act(async()=>{let q={...edit};for(let k of ['name','brand','cat','sub','desc','specs','variantLabel'])q[k]=val(k);for(let k of ['originalPrice','cost'])q[k]=Number(val(k));q.price=val('price').trim()===''?null:Number(val('price'));if(q.originalPrice&&q.originalPrice<=q.price)throw Error('L’ancien prix doit être supérieur au prix final.');q.variantKind=val('variantKind');q.hoverPhoto=edit.hoverPhoto||'none';q.hoverImage=edit.hoverImage||'';q.visible=check('visible');q.featured=check('featured');for(let i=0;i<q.variants.length;i++){let v=q.variants[i];v.name=val('vname'+i);v.size=val('vsize'+i);v.colorName=val('vcolorname'+i);v.available=check('vavailable'+i);if(q.variantKind==='matrix'&&v.size&&v.colorName)v.name=v.size+' — '+v.colorName;v.color=val('vcolor'+i);v.price=val('vprice'+i).trim()===''?null:Number(val('vprice'+i));v.originalPrice=Number(val('vold'+i));v.cost=Number(val('vcost'+i));v.img=await photo('vimg'+i,v.img)}await api('product','POST',q);saved=true;edit=null;productEditPosition=null});
  if(saved&&storefrontProductId)parent.postMessage({type:'CEBO_PRODUCT_EDIT_SAVED'},location.origin);
  if(saved&&tab==='Produits'&&catalogView==='products'&&!edit)restoreProductPosition(position);
 }finally{
  clearInterval(timer);
  if(saved)productSaveEstimate=Math.max(1000,Math.ceil((performance.now()-started)/1000)*1000);
  productSaveDeadline=0;
  update();
 }
}
function removeProduct(i){let p=data.products[i];if(!p)return;let d=document.createElement('dialog');d.className='delete-product-dialog';d.innerHTML='<h3>Supprimer le produit ?</h3><p>'+esc(p.name)+'</p><p>Cette action retire le produit du catalogue.</p><div class="toolbar"><button type="button" class="danger" id="deleteConfirm">Supprimer définitivement</button><button type="button" id="deleteCancel">Annuler</button></div><p id="deleteError" role="alert"></p>';document.body.append(d);d.showModal();d.onclose=()=>d.remove();d.querySelector('#deleteCancel').onclick=()=>d.close();d.querySelector('#deleteConfirm').onclick=async()=>{let b=d.querySelector('#deleteConfirm');b.disabled=true;try{await api('product','DELETE',{id:p.id});d.close();if(edit?.id===p.id)edit=null;await load()}catch(e){d.querySelector('#deleteError').textContent=e.message;b.disabled=false}}}
function productPhotoTile(im,kind,i=0){return '<div class="photo-editor-tile">'+(im?'<img src="'+esc(im)+'" alt="Photo"><button type="button" class="photo-trash" aria-label="Supprimer la photo" title="Supprimer la photo" onclick="deleteEditorPhoto(&quot;'+kind+'&quot;,'+i+')">🗑</button>':'<div class="photo-empty">Aucune photo</div>')+'</div>'}
function renderProductPhotos(){let root=$('productPhotoEditor');if(!root||!edit)return;let q=edit,enabled=q.hoverPhoto&&q.hoverPhoto!=='none',hover=q.hoverImage||(/^[0-9]$/.test(q.hoverPhoto||'')?q.photos?.[Number(q.hoverPhoto)]:(q.photos||[]).find(x=>x!==q.img)||q.variants?.find(v=>v.img&&v.img!==q.img)?.img||'');root.innerHTML='<section class="product-photo-editor"><h3>Photos du produit</h3><label class="theme-check"><input type="checkbox" '+(enabled?'checked':'')+' onchange="toggleProductHover(this.checked)"> Activer le changement de photo au survol</label><div class="photo-editor-pair"><div><h4>Photo principale</h4>'+productPhotoTile(q.img,'main')+'<input type="file" accept="image/*" onchange="uploadEditorPhoto(this,&quot;main&quot;)"></div>'+(enabled?'<div><h4>Photo au survol</h4>'+productPhotoTile(hover,'hover')+'<input type="file" accept="image/*" onchange="uploadEditorPhoto(this,&quot;hover&quot;)"><label>Ou choisir dans la galerie</label><select onchange="selectHoverEditor(this.value)"><option value="">Choisir une photo</option>'+(q.photos||[]).map((im,i)=>'<option value="'+i+'" '+(im===hover?'selected':'')+'>Photo '+(i+1)+'</option>').join('')+'</select></div>':'')+'</div><h4>Galerie — ordre des photos</h4>'+(q.img&&q.photos?.some(im=>im&&im!==q.img)?'<p class="muted">En définissant une nouvelle photo principale, l’ancienne prend sa place dans la galerie.</p>':'')+'<div class="photo-editor-grid">'+(q.photos||[]).map((im,i)=>'<div>'+productPhotoTile(im,'gallery',i)+'<div class="photo-order"><strong>Photo '+(i+1)+'</strong><button type="button" onclick="moveEditorPhoto('+i+',-1)" '+(i===0?'disabled':'')+' title="Monter">↑</button><button type="button" onclick="moveEditorPhoto('+i+',1)" '+(i===q.photos.length-1?'disabled':'')+' title="Descendre">↓</button></div>'+(im&&im!==q.img?'<button type="button" class="photo-make-main" onclick="promoteEditorPhoto('+i+')" aria-label="Définir la photo '+(i+1)+' comme principale">Définir comme principale</button>':'')+'</div>').join('')+'</div><label>Ajouter des photos (10 maximum)</label><input type="file" accept="image/*" multiple onchange="uploadEditorPhoto(this,&quot;gallery&quot;)"><p class="muted">Les modifications sont enregistrées avec la fiche produit.</p></section>'}
function toggleProductHover(enabled){edit.hoverPhoto=enabled?'auto':'none';renderProductPhotos()}
function selectHoverEditor(i){if(i==='')return;edit.hoverImage=edit.photos[Number(i)]||'';edit.hoverPhoto='auto';renderProductPhotos()}
function deleteEditorPhoto(kind,i){if(kind==='variant'){syncVariants();edit.variants[i].img='';renderVariants();return}if(kind==='main')edit.img='';else if(kind==='hover'){edit.hoverImage='';edit.hoverPhoto='none'}else{let old=edit.photos[i];edit.photos.splice(i,1);if(edit.hoverImage===old){edit.hoverImage='';edit.hoverPhoto='none'}else if(/^[0-9]$/.test(edit.hoverPhoto||'')){let n=Number(edit.hoverPhoto);edit.hoverPhoto=n===i?'none':String(n>i?n-1:n)}}renderProductPhotos()}
function moveEditorPhoto(i,d){let j=i+d;if(j<0||j>=edit.photos.length)return;let n=Number(edit.hoverPhoto);[edit.photos[i],edit.photos[j]]=[edit.photos[j],edit.photos[i]];if(/^[0-9]$/.test(edit.hoverPhoto||''))edit.hoverPhoto=String(n===i?j:n===j?i:n);renderProductPhotos()}
function promoteEditorPhoto(index){
 const next=edit?.photos?.[index];
 if(!next||next===edit.img)return;
 const previous=edit.img;
 edit.img=next;
 if(previous)edit.photos[index]=previous;
 else edit.photos.splice(index,1);
 if(edit.hoverImage===next)edit.hoverImage=previous||'';
 if(!previous&&/^[0-9]$/.test(edit.hoverPhoto||'')){
  const hoverIndex=Number(edit.hoverPhoto);
  if(hoverIndex===index)edit.hoverPhoto='auto';
  else if(hoverIndex>index)edit.hoverPhoto=String(hoverIndex-1);
 }
 renderProductPhotos();
}
async function uploadEditorPhoto(input,kind){try{let files=Array.from(input.files||[]);if(!files.length)return;input.disabled=true;if(kind==='gallery'){edit.photos=edit.photos||[];for(let f of files.slice(0,Math.max(0,10-edit.photos.length)))edit.photos.push(await normalizePhoto(f,850,100000))}else{let im=await normalizePhoto(files[0],850);if(kind==='main')edit.img=im;else{edit.hoverImage=im;edit.hoverPhoto='auto'}}renderProductPhotos()}catch(e){$('error').textContent=e.message;input.disabled=false}}

function changeStatus(i,status){act(()=>api('status','POST',{id:data.orders[i].id,status}))}
function listEditor(k,fields,rows){return '<div class="box"><h3>'+({promotions:'Promotions',categories:'Catégories',brands:'Marques',delivery:'Tarifs de livraison'}[k])+'</h3><p class="muted">'+fields.join(' · ')+'</p>'+table(fields.concat('Actions'),rows.map((r,i)=>'<tr>'+fields.map(f=>'<td>'+esc(Array.isArray(r[f])?r[f].join(', '):r[f])+'</td>').join('')+'<td><button onclick="editRow(\''+k+'\','+i+')">Modifier</button> <button onclick="deleteRow(\''+k+'\','+i+')">Supprimer</button></td></tr>'))+'<button onclick="editRow(\''+k+'\',-1)">+ Ajouter</button><div id="edit-'+k+'"></div></div>'}
const configFields={promotions:['productId','mode','value','code','start','end','active'],categories:['name','title','subs','image'],brands:['name','logo'],delivery:['wilaya','domicile','bureau','delai']};
function editRow(k,i){let r=data.config[k][i]||{},fields=configFields[k];$('edit-'+k).innerHTML=fields.map(f=>f==='active'?'<label><input type="checkbox" id="row-active" '+(r.active?'checked':'')+'> Active</label>':f==='image'||f==='logo'?'<label>'+f+'</label><input id="row-'+f+'" type="file" accept="image/*">':field(f,'row-'+f,Array.isArray(r[f])?r[f].join(', '):r[f],['start','end'].includes(f)?'date':['value','domicile','bureau'].includes(f)?'number':'text')).join('')+'<button class="primary" onclick="saveRow(\''+k+'\','+i+')">Enregistrer</button>'}
async function saveRow(k,i){let rows=structuredClone(data.config[k]),r=rows[i]||{};for(let f of configFields[k])r[f]=f==='active'?check('row-active'):f==='subs'?val('row-'+f).split(',').map(s=>s.trim()).filter(Boolean):['image','logo'].includes(f)?await photo('row-'+f,r[f]||''):['value','domicile','bureau'].includes(f)?(val('row-'+f).trim()===''?null:Number(val('row-'+f))):val('row-'+f);if(i<0)rows.push(r);else rows[i]=r;saveConfig({[k]:rows})}
function deleteRow(k,i){if(confirm('Supprimer cette entrée ?'))saveConfig({[k]:data.config[k].filter((_,n)=>n!==i)})}
function previewPagination(){let mode=val('paginationMode'),size=Math.max(1,Math.min(400,Number(val('pageSize'))||20)),target=Math.max(1,Math.min(400,Number(val('targetPages'))||2));$('paginationSize').hidden=mode==='pages';$('paginationPages').hidden=mode!=='pages';let products=data.products.filter(x=>x.visible),rows=[{name:'Tout le catalogue',n:products.length},...data.config.categories.flatMap(c=>[{name:c.title,n:products.filter(x=>x.cat===c.name).length},...c.subs.map(sub=>({name:'↳ '+sub,n:products.filter(x=>x.cat===c.name&&x.sub===sub).length}))])].filter(x=>x.n>0);$('paginationPreview').innerHTML='<p class="muted">Aperçu du nombre de pages avec les produits visibles :</p>'+table(['Catégorie','Produits','Pages'],rows.map(x=>'<tr><td>'+esc(x.name)+'</td><td>'+x.n+'</td><td>'+(mode==='pages'?Math.max(Math.ceil(x.n/400),Math.min(x.n,target)):Math.ceil(x.n/size))+'</td></tr>'))}
function savePagination(){let size=Number(val('pageSize')),pages=Number(val('targetPages'));if(!Number.isInteger(size)||size<1||size>400||!Number.isInteger(pages)||pages<1||pages>400){$('error').textContent='Saisissez un nombre entier entre 1 et 400.';return}saveConfig({cataloguePageSize:size,catalogueTargetPages:pages,cataloguePaginationMode:val('paginationMode')})}
function saveConfig(b){act(()=>api('config','POST',b))}
async function saveSettings(){let b={};for(let k of ['phone','email','address','social','terms','color'])b[k]=val(k);b.logo=await photo('logo',data.config.logo);saveConfig(b)}
function csv(name,rows){let b=new Blob([rows.map(r=>r.map(x=>'"'+String(x??'').replace(/"/g,'""')+'"').join(';')).join('\n')],{type:'text/csv;charset=utf-8'});let a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name+'.csv';a.click();URL.revokeObjectURL(a.href)}
function exportClients(){csv('clients',[['Nom','Téléphone','Wilaya','Commune','Adresse'],...data.orders.map(x=>[x.name,x.phone,x.wilaya,x.commune,x.address])])}function exportNewsletter(){csv('newsletter',[['Email','Date'],...data.newsletter.map(x=>[x.email,x.created])])}
if(storefrontProductId)loadStorefrontEditor();else load();

function categoryFields(q){let cats=data.config.categories;return '<label>Catégorie du produit</label><select id="cat">'+cats.map(c=>'<option value="'+esc(c.name)+'" '+(q.cat===c.name?'selected':'')+'>'+esc(c.title)+'</option>').join('')+'</select><label>Sous-catégorie</label><select id="sub">'+subOptions(cats.find(c=>c.name===q.cat)||cats[0],q.sub)+'</select>'}
function subOptions(cat,selected){return '<option value="">Aucune / catégorie principale</option>'+((cat?.subs)||[]).map(s=>'<option '+(s===selected?'selected':'')+' value="'+esc(s)+'">'+esc(s)+'</option>').join('')}
function refreshSubs(selected){$('sub').innerHTML=subOptions(data.config.categories.find(c=>c.name===val('cat')),selected)}
function previewDiscount(){let a=Number(val('originalPrice')),b=Number(val('price'));$('promoPreview').innerHTML=val('price')!==''&&a>b&&b>=0?'<del>'+money(a)+'</del> <strong>'+money(b)+'</strong> <span class="discount">−'+Math.round(100*(a-b)/a)+' %</span>':'<span class="muted">Aucune réduction affichée</span>'}
function catalogNav(){return '<div class="catalog-tabs"><button class="'+(catalogView==='products'?'active':'')+'" onclick="showCatalog(0)">Tous les produits</button><button class="'+(catalogView==='categories'?'active':'')+'" onclick="showCatalog(1)">Catégories</button><button class="'+(catalogView==='brands'?'active':'')+'" onclick="showCatalog(2)">Marques</button><button class="'+(catalogView==='gifts'?'active':'')+'" onclick="showCatalog(3)">Idées cadeaux</button><button class="'+(catalogView==='home-selection'?'active':'')+'" onclick="showCatalog(4)">Sélection d’accueil</button></div>'}
function showCatalog(i){if(catalogView==='order'){if(!canLeaveOrder())return;reorderState=null;history.replaceState(null,'','/admin')}catalogView=['products','categories','brands','gifts','home-selection'][i];catalogCategory='';catalogSub='';catalogBrand='';edit=null;render()}
function catalogContext(){if(!catalogCategory&&!catalogBrand)return '<div class="catalog-context"><button onclick="openOrderEditor()">↕ Réorganiser le catalogue</button></div>';let c=data.config.categories.find(x=>x.name===catalogCategory);return '<div class="catalog-context"><button onclick="showCatalog('+(catalogBrand?2:1)+')">← Retour</button><strong>'+esc(c?.title||catalogBrand)+(catalogSub?' / '+esc(catalogSub):'')+'</strong>'+(catalogCategory?'<button onclick="openCategoryPicker()">+ Ajouter des produits</button><button onclick="openOrderEditor()">↕ Modifier l’ordre</button>':'')+'<span class="muted">'+data.products.filter(p=>catalogMembership(p,catalogCategory,catalogSub,data.config)&&(!catalogBrand||p.brand===catalogBrand)).length+' produit(s)</span></div>'}
function openCategoryProducts(i,j,create=false){let c=data.config.categories[i];catalogCategory=c.name;catalogSub=j<0?'':c.subs[j];catalogBrand='';catalogView='products';edit=null;if(create){render();openCategoryPicker()}else render()}
function adminSubcategoryRows(category,index,shown){
 const row=(name,position)=>{
  const subIndex=category.subs.indexOf(name);
  return '<div class="catalog-subrow"><button class="subrow-name" onclick="openCategoryProducts('+index+','+subIndex+')">'+
   esc(name)+(position? ' <small>· '+position+'</small>':'')+
   '</button><button class="primary" onclick="openCategoryProducts('+index+','+subIndex+',true)">+ Ajouter</button></div>';
 };
 const hidden=[...new Set(category.subs)].filter(name=>!shown.includes(name));
 return '<h4>Menu client</h4>'+(shown.map((name,i)=>row(name,i+1)).join('')||'<p class="muted">Aucune sous-catégorie visible.</p>')+
  (hidden.length?'<details><summary>Sous-catégories sans produit visible ('+hidden.length+')</summary>'+
   hidden.map(name=>row(name)).join('')+'</details>':'');
}
function categoryEditor(cats){return '<div class="box"><div class="toolbar"><h3>Catégories</h3><button class="primary" onclick="editCategory(-1)">+ Nouvelle catégorie</button></div><p class="muted">L’ordre des catégories ici est celui du menu des trois barres. Les sous-catégories sans article visible sont masquées pour les clients.</p>' + homeTileEditor() + '<div class="category-tree">'+cats.map((c,i)=>{const shown=storefrontSubcategories(c,data.products,data.config);return '<details class="category-accordion"><summary><img class="category-admin-thumb" src="'+esc(c.image||'/hero.jpg')+'" alt=""><strong>'+esc(c.title)+'</strong><span class="category-count">'+data.products.filter(p=>catalogMembership(p,c.name,'',data.config)).length+' produit(s)</span><span class="chevron">⌄</span></summary><div class="category-content"><div class="toolbar"><button onclick="openCategoryProducts('+i+',-1)">Voir tous les produits</button><button class="primary" onclick="openCategoryProducts('+i+',-1,true)">+ Ajouter un produit</button></div><div class="subcategory-list">'+adminSubcategoryRows(c,i,shown)+'</div><div class="toolbar category-order"><button type="button" onclick="moveCategory('+i+',-1)" '+(i===0?'disabled':'')+'>↑ Monter la catégorie</button><button type="button" onclick="moveCategory('+i+',1)" '+(i===cats.length-1?'disabled':'')+'>↓ Descendre la catégorie</button><button type="button" onclick="editCategory('+i+')">Modifier / ajouter une sous-catégorie</button><button class="danger" onclick="removeCategory('+i+')">Supprimer</button></div></div></details>'}).join('')+giftCategoryRow()+'</div><div id="categoryEdit"></div></div>'}
function giftCategoryRow(){
 const config=data.config;
 const title=ceBoTheme(config).copy.giftTitle;
 const ids=config.giftProductIds||[];
 const selected=data.products.filter(product=>ids.includes(product.id));
 const image=config.giftCoverImage||HomeTiles.giftCover(selected,ids)||'/hero.jpg';
 return '<details class="category-accordion"><summary><img class="category-admin-thumb" src="'+esc(image)+'" alt="">'+
  '<strong>'+esc(title)+'</strong><span class="category-count">'+selected.length+' produit(s)</span><span class="chevron">⌄</span></summary>'+
  '<div class="category-content"><div class="toolbar"><button type="button" class="primary" onclick="showCatalog(3)">'+
  'Modifier la rubrique et ses produits</button></div></div></details>';
}
function homeTileEditor(){
 const categories = HomeTiles.categoriesWithGifts(data.config.categories);
 const selected = HomeTiles.dominantCategories(data.config,categories);
 const fieldsets = [['mobile','Téléphone'],['desktop','Ordinateur']].map(([device,title])=>
  '<fieldset><legend>'+title+'</legend>'+
  categories.map(({name,title})=>'<label class="home-tile-choice"><input type="checkbox" name="'+device+'" value="'+
   esc(name)+'" '+(selected[device].includes(name)?'checked':'')+'><span>'+esc(title)+'</span></label>').join('')+'</fieldset>'
 ).join('');
 return '<form id="homeTileEditor" class="box" oninput="updateHomeTilePreview()" onsubmit="saveHomeTileDominance(event)">'+
  '<h3>Vignettes de l’accueil</h3><p class="muted">Coche les catégories qui doivent prendre toute la largeur. Décoche-les toutes pour garder des vignettes de taille normale.</p>'+
  '<div class="home-tile-fields">'+fieldsets+'</div>'+
  '<label for="homeTileDevice">Aperçu client</label><select id="homeTileDevice" onchange="updateHomeTilePreview()">'+
  '<option value="mobile">Téléphone</option><option value="desktop">Ordinateur</option></select>'+
  '<div class="home-tile-preview-scroll"><iframe id="homeTilePreview" title="Aperçu des vignettes de l’accueil" sandbox="allow-same-origin" onload="updateHomeTilePreview()"></iframe></div>'+
  '<div class="toolbar"><button id="saveHomeTiles" class="primary" type="submit">Enregistrer les catégories dominantes</button>'+
  '<p id="homeTileStatus" role="status"></p></div></form>';
}
function readHomeTileDominance(){
 const form = new FormData($('homeTileEditor'));
 return {mobile:form.getAll('mobile'),desktop:form.getAll('desktop')};
}
function updateHomeTilePreview(){
 const frame = $('homeTilePreview');
 if(!frame)return;
 frame.style.width = val('homeTileDevice')==='mobile' ? '390px' : '1100px';
 const tiles = frame.contentDocument?.getElementById('homeCategories');
 const categories = HomeTiles.categoriesWithGifts(data.config.categories);
 if(tiles){
  HomeTiles.apply(tiles, {...data.config,homeTileDominance:readHomeTileDominance()}, categories);
  return;
 }
 if(frame.hasAttribute('srcdoc'))return;
 frame.srcdoc = '<!doctype html><html lang="fr"><meta charset="utf-8"><link rel="stylesheet" href="/mobile.css">'+
  '<link rel="stylesheet" href="/storefront.css?v=20261206-photos-categories"><style>'+
  ':root{--cebo-heading:Georgia,serif;--cebo-body:Arial,sans-serif}body{margin:0;padding:16px;background:#faf8f2;font:16px Arial,sans-serif}'+
  '#homeCategories.home-categories{display:grid;margin-inline:auto}.category-tile span{display:flex;align-items:center;gap:6px}'+
  '.category-tile img{display:block;box-shadow:0 5px 18px #30372d18}.category-all{grid-column:1/-1;justify-self:center;margin-top:10px;border:1px solid #394035}'+
  'a{color:inherit;text-decoration:none}</style><div id="homeCategories" class="home-categories">'+
  HomeTiles.markup(categories,data.products,{
   escape:esc,giftProductIds:data.config.giftProductIds,giftCoverImage:data.config.giftCoverImage,
   giftTitle:ceBoTheme(data.config).copy.giftTitle
  })+'</div></html>';
}
async function saveHomeTileDominance(event){
 event.preventDefault();
 const button = $('saveHomeTiles'), status = $('homeTileStatus'), dominance = readHomeTileDominance();
 button.disabled = true;
 status.textContent = 'Enregistrement…';
 try{
  const saved = await api('home-tile-dominance','POST',{dominance});
  data.config.homeTileDominance = saved.dominance;
  status.textContent = 'Rendu client enregistré.';
 }catch(error){
  status.textContent = error.message;
 }finally{
  button.disabled = false;
 }
}
function giftCategorySettings(){
 const config=data.config, title=ceBoTheme(config).copy.giftTitle;
 const cover=config.giftCoverImage||HomeTiles.giftCover(data.products,config.giftProductIds)||'/hero.jpg';
 return '<form id="giftCategoryForm" class="box"><h3>Modifier la rubrique Idées cadeaux</h3>'+
  '<label for="giftCategoryTitle">Nom de la rubrique</label><input id="giftCategoryTitle" required maxlength="100" value="'+esc(title)+'">'+
  '<label for="giftCoverPhoto">Photo de la rubrique</label><img class="category-edit-photo" src="'+esc(cover)+'" alt="Aperçu de la photo">'+
  '<input id="giftCoverPhoto" type="file" accept="image/*">'+
  (config.giftCoverImage?'<label class="theme-check"><input id="giftCoverReset" type="checkbox"> Revenir à la photo automatique</label>':'')+
  '<div class="toolbar"><button class="primary" type="submit">Enregistrer la rubrique</button>'+
  '<p id="giftCategoryStatus" role="status"></p></div></form>';
}
async function saveGiftCategory(event){
 event.preventDefault();
 const form=event.target;
 const button=form.querySelector('button[type="submit"]'),status=form.querySelector('[role="status"]');
 if(button.disabled)return;
 button.disabled=true;
 status.textContent='Enregistrement…';
 try{
  const payload={title:val('giftCategoryTitle').trim()};
  if(!payload.title)throw Error('Nom obligatoire.');
  if($('giftCoverPhoto').files.length)payload.coverImage=await photo('giftCoverPhoto');
  else if($('giftCoverReset')?.checked)payload.coverImage='';
  const saved=await api('gift-category','POST',payload);
  const config=data.config;
  config.appearance={...config.appearance,copy:{...config.appearance?.copy,giftTitle:saved.title}};
  config.giftCoverImage=saved.coverImage;
  if(form.isConnected){
   form.outerHTML=giftCategorySettings();
   $('giftCategoryStatus').textContent='Rubrique enregistrée.';
  }
 }catch(error){status.textContent=error.message}
 finally{button.disabled=false}
}
function curatedProductEditor(gifts){
 const selected = new Set((gifts?data.config.giftProductIds:data.config.homeSelectionIds)||[]);
 const products = data.products.slice().sort((a,b)=>Number(selected.has(b.id))-Number(selected.has(a.id)));
 const title=gifts?'Idées cadeaux':'Sélection d’accueil';
 const description=gifts?'Coche les produits à proposer dans le cadeau à ouvrir sur l’accueil.':'Choisis jusqu’à quatre articles à présenter sous les catégories de l’accueil.';
 const automatic=!gifts&&!Array.isArray(data.config.homeSelectionIds);
 return (gifts?giftCategorySettings():'')+'<form id="curatedProducts" class="box" data-selection="'+(gifts?'gifts':'home')+'"><h3>'+title+'</h3>'+
  '<p class="muted">'+description+'</p>'+
  (gifts?'':'<label class="theme-check"><input name="automatic" type="checkbox" '+(automatic?'checked':'')+'> Sélection automatique</label>')+
  '<label for="curatedSearch">Rechercher un produit</label><input id="curatedSearch" type="search" oninput="searchCuratedProducts(this.value)">'+
  '<div class="catalog-pick-list curated-product-list">'+products.map(product=>
   '<label class="catalog-pick-row" data-search="'+esc(giftSearchText([product.name,product.brand,product.cat].join(' ')))+'">'+
   '<input type="checkbox" name="products" value="'+esc(product.id)+'" '+(selected.has(product.id)?'checked':'')+(gifts?'':' onchange="this.form.elements.automatic.checked=false"')+'>'+
   (product.img?'<img src="'+esc(product.img)+'" loading="lazy" alt="">':'')+
   '<span>'+esc(product.name)+'<small>'+esc(product.visible?product.cat:'Masqué dans la boutique')+'</small></span></label>'
  ).join('')+'</div>'+
  '<div class="toolbar"><button class="primary" type="submit">Enregistrer la sélection</button>'+
  '<p id="curatedProductStatus" role="status"></p></div></form>';
}
function giftSearchText(text){
 return text.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').trim();
}
function searchCuratedProducts(value){
 const search = giftSearchText(value);
 for(const row of $('curatedProducts').querySelectorAll('.catalog-pick-row')){
  row.hidden = !row.dataset.search.includes(search);
 }
}
$('app').addEventListener('submit',event=>{
 const form=event.target;
 if(form.id==='giftCategoryForm')saveGiftCategory(event);
 if(form.id==='curatedProducts')saveCuratedProducts(event);
});
async function saveCuratedProducts(event){
 event.preventDefault();
 const form=event.target;
 const button=form.querySelector('button[type="submit"]'),status=form.querySelector('[role="status"]');
 if(button.disabled)return;
 const gifts=form.dataset.selection==='gifts';
 const values=new FormData(form);
 const ids=!gifts&&values.has('automatic')?null:values.getAll('products');
 button.disabled = true;
 status.textContent = 'Enregistrement…';
 try{
  const saved = await api(gifts?'gift-products':'home-selection','POST',{ids});
  data.config[gifts?'giftProductIds':'homeSelectionIds'] = saved.ids;
  status.textContent = 'Sélection enregistrée.';
 }catch(error){
  status.textContent = error.message;
 }finally{
  button.disabled = false;
 }
}
let catalogBrandNames=[];
function catalogBrands(c){
 catalogBrandNames=[...new Set([...(c.brands||[]).map(b=>b.name),...data.products.map(p=>p.brand)].filter(Boolean))].sort((a,b)=>a.localeCompare(b));
 return '<div class="box"><div class="toolbar"><h3>Gestion des marques</h3><button class="primary" onclick="editBrand(-1)">+ Nouvelle marque</button></div><p class="muted">Ajoute le logo depuis ton appareil, modifie une marque ou supprime-la sans supprimer ses produits.</p><div id="brandEditor"></div><div class="brand-admin-list">'+catalogBrandNames.map((name,i)=>{let logo=c.brands?.find(b=>b.name===name)?.logo;return '<div class="brand-manage-row">'+(logo?'<img src="'+esc(logo)+'" alt="">':'<span class="brand-placeholder">'+esc(name.slice(0,2).toUpperCase())+'</span>')+'<div><strong>'+esc(name)+'</strong><small>'+data.products.filter(p=>p.brand===name).length+' produit(s)</small></div><div class="toolbar"><button onclick="openBrandProducts('+i+')">Voir</button><button onclick="openBrandProducts('+i+',true)">+ Produit</button><button onclick="editBrand('+i+')">Modifier</button><button class="danger" onclick="removeBrand('+i+')">Supprimer</button></div></div>'}).join('')+'</div></div>';
}
let brandLogoDraft='';
function editBrand(i){let name=catalogBrandNames[i]||'',row=data.config.brands?.find(b=>b.name===name)||{};brandLogoDraft=row.logo||'';let root=$('brandEditor');root.innerHTML='<div class="box"><h3>'+(i<0?'Nouvelle marque':'Modifier '+esc(name))+'</h3>'+field('Nom de la marque','brandEditName',name)+'<label>Logo de la marque</label><img id="brandLogoPreview" class="brand-logo-preview" '+(brandLogoDraft?'src="'+esc(brandLogoDraft)+'"':'hidden')+' alt="Aperçu du logo"><input type="file" id="brandLogoFile" accept="image/*"><div class="toolbar"><button onclick="clearBrandLogo()">Retirer le logo</button><button class="primary" onclick="saveBrand('+i+')">Enregistrer</button><button onclick="closeBrandEditor()">Annuler</button></div><p id="brandError" role="alert"></p></div>';root.scrollIntoView({behavior:'smooth',block:'start'});$('brandLogoFile').onchange=async()=>{try{let f=$('brandLogoFile').files[0];if(!f)return;let bmp=await createImageBitmap(f),c=document.createElement('canvas'),scale=Math.min(1,320/Math.max(bmp.width,bmp.height));c.width=Math.max(1,Math.round(bmp.width*scale));c.height=Math.max(1,Math.round(bmp.height*scale));c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);bmp.close();brandLogoDraft=c.toDataURL('image/webp',.8);$('brandLogoPreview').src=brandLogoDraft;$('brandLogoPreview').hidden=false;$('brandError').textContent=''}catch(e){$('brandError').textContent='Image illisible.'}}}
function clearBrandLogo(){brandLogoDraft='';$('brandLogoPreview').hidden=true;$('brandLogoFile').value=''}
async function saveBrand(i){let name=val('brandEditName').trim();if(!name){$('brandError').textContent='Indique un nom.';return}try{await api('brands','POST',{oldName:catalogBrandNames[i]||'',name,logo:brandLogoDraft});await load()}catch(e){$('brandError').textContent=e.message}}
async function removeBrand(i){let name=catalogBrandNames[i];if(!confirm('Supprimer la marque « '+name+' » ? Les produits resteront dans le catalogue, sans cette marque.'))return;await act(()=>api('brands','DELETE',{name}))}
function openBrandProducts(i,create=false){catalogBrand=catalogBrandNames[i];catalogCategory='';catalogSub='';catalogView='products';edit=null;if(create)openProduct();else render()}
function editCategory(i){
 const category=data.config.categories[i]||{title:'',subs:[],image:''};
 const editor=$('categoryEdit');
 editor.innerHTML='<div class="box"><h3>'+(i<0?'Nouvelle catégorie':'Modifier '+esc(category.title))+'</h3>'+
  field('Nom de la catégorie','categoryTitle',category.title)+
  '<label for="categoryPhoto">Photo de la catégorie (accueil)</label><img id="categoryPhotoPreview" class="category-edit-photo" src="'+esc(category.image||'/hero.jpg')+'" alt="Aperçu"><input id="categoryPhoto" type="file" accept="image/*">'+
  '<h4>Ordre dans le menu client</h4><p class="muted">Pour renommer une sous-catégorie, modifie son nom sur la même ligne. Ses produits suivront automatiquement. Une sous-catégorie sans article visible n’a pas de numéro.</p><div id="subRows" data-category="'+esc(category.name||'')+'">'+(category.subs.length?category.subs:['']).map(subRow).join('')+'</div>'+
  '<button type="button" onclick="addSubRow()">+ Sous-catégorie</button><div class="toolbar"><button id="categorySave" type="button" class="primary" onclick="saveCategory('+i+')">Enregistrer</button><button type="button" onclick="closeCategoryEditor()">Annuler</button></div><p id="categoryError" role="alert"></p></div>';
 refreshSubRowControls();
 $('subRows').oninput=refreshSubRowControls;
 $('categoryPhoto').onchange=async()=>{
  try{$('categoryPhotoPreview').src=await photo('categoryPhoto',category.image||'/hero.jpg')}
  catch(e){$('categoryError').textContent=e.message}
 };
 $('categoryTitle').focus({preventScroll:true});
 editor.scrollIntoView({block:'start'});
}
function subRow(name){
 return '<div class="sub-row" data-original-sub="'+esc(name)+'"><span class="sub-menu-position"></span><input class="sub-value" maxlength="80" aria-label="Nom de la sous-catégorie" value="'+esc(name)+'" placeholder="Nom de la sous-catégorie">'+
  '<button type="button" data-move="up" aria-label="Monter cette sous-catégorie" onclick="moveSubRow(this,-1)">↑</button>'+
  '<button type="button" data-move="down" aria-label="Descendre cette sous-catégorie" onclick="moveSubRow(this,1)">↓</button>'+
  '<button type="button" aria-label="Retirer cette sous-catégorie" onclick="this.parentElement.remove();refreshSubRowControls()">×</button></div>';
}
function refreshSubRowControls(){
 const list=$('subRows'),rows=[...list.children];
 const visible=data.products.filter(product=>product.visible);
 let position=0;
 rows.forEach((row,index)=>{
  const name=row.querySelector('.sub-value').value.trim();
  const original=row.dataset.originalSub||name;
  const inMenu=Boolean(name&&list.dataset.category&&visible.some(product=>
   catalogMembership(product,list.dataset.category,original,data.config)));
  const label=row.querySelector('.sub-menu-position');
  label.textContent=inMenu?String(++position):'—';
  label.title=inMenu?'Position client '+position:'Masquée côté client';
  row.querySelector('[data-move="up"]').disabled=index===0;
  row.querySelector('[data-move="down"]').disabled=index===rows.length-1;
 });
}
function moveSubRow(button,direction){
 const row=button.parentElement;
 const adjacent=direction<0?row.previousElementSibling:row.nextElementSibling;
 if(!adjacent)return;
 if(direction<0)adjacent.before(row);
 else adjacent.after(row);
 refreshSubRowControls();
 (button.disabled?row.querySelector('input'):button).focus();
}
function addSubRow(){
 const rows=$('subRows');
 rows.insertAdjacentHTML('beforeend',subRow(''));
 refreshSubRowControls();
 rows.lastElementChild.querySelector('input').focus();
}
function showCategorySaveError(container,error){
 container.textContent=error.message;
 if(!error.product?.id)return;
 const link=document.createElement('a');
 link.href='/admin?fiche='+encodeURIComponent(error.product.id);
 link.textContent=error.product.name;
 link.target='_blank';
 link.rel='noopener';
 const nameAt=error.message.indexOf('« '+error.product.name+' »');
 if(nameAt>=0){
  const start=nameAt+2,end=start+error.product.name.length;
  container.replaceChildren(error.message.slice(0,start),link,error.message.slice(end));
 }else container.append(' ',link);
 if(typeof adminVisit!=='undefined'&&adminVisit)link.addEventListener('click',async event=>{
  event.preventDefault();
  const tab=window.open('about:blank','_blank');
  if(tab)tab.opener=null;
  try{
   await api('continue','POST');
   if(tab)tab.location.href=link.href;
   else location.assign(link.href);
  }catch(error){
   tab?.close();
   container.append(' ',error.message);
  }
 });
}
async function saveCategory(i){
 const button=$('categorySave'),error=$('categoryError');
 button.disabled=true;
 error.textContent='';
 try{
  const cats=structuredClone(data.config.categories),title=val('categoryTitle').trim();
  if(!title)throw Error('Nom obligatoire');
  const existing=cats[i];
  const rows=[...$('subRows').children].map(row=>({
   from:row.dataset.originalSub,to:row.querySelector('.sub-value').value.trim()
  })).filter(row=>row.to);
  const subs=rows.map(row=>row.to);
  if(new Set(subs).size!==subs.length)throw Error('Deux sous-catégories ont le même nom.');
  const subcategoryRenames=rows.filter(row=>row.from&&row.from!==row.to)
   .map(row=>({category:existing.name,...row}));
  const category={name:existing?.name||title,title,subs,image:await photo('categoryPhoto',existing?.image||'/hero.jpg')};
  if(existing)cats[i]=category;
  else cats.push(category);
  await api('config','POST',{categories:cats,subcategoryRenames});
  await load();
 }catch(e){showCategorySaveError(error,e)}
 finally{button.disabled=false}
}
function moveCategory(i,d){let cats=structuredClone(data.config.categories),j=i+d;if(j<0||j>=cats.length)return;[cats[i],cats[j]]=[cats[j],cats[i]];saveConfig({categories:cats})}
async function removeCategory(i){
 if(!confirm('Supprimer cette catégorie ?'))return;
 const error=$('error');
 error.textContent='';
 try{
  await api('config','POST',{categories:data.config.categories.filter((_,index)=>index!==i)});
  await load();
 }catch(e){showCategorySaveError(error,e)}
}
let adDraft=[],adPreviewIndex=0,adDraftSaved=null;
function adShowcaseFields(ad,index){
 const products=data.products.filter(product=>product.visible&&product.img);
 const slots=[...ad.productIds||[]];
 return '<label for="adLayout'+index+'">Format</label><select id="adLayout'+index+'" data-ad="'+index+'" data-key="layout">'+
  '<option value="image">Image de publicité</option><option value="showcase" '+(ad.layout==='showcase'?'selected':'')+'>Vitrine de produits animée</option></select>'+
  '<label><input type="checkbox" data-ad="'+index+'" data-key="animate" '+(ad.animate!==false?'checked':'')+'> Animer l’arrivée de la publicité</label>'+
  '<fieldset data-ad-showcase-fields '+(ad.layout==='showcase'?'':'hidden')+'><legend>Produits de la vitrine</legend>'+
  '<label><input type="checkbox" data-ad="'+index+'" data-key="moveCards" '+(ad.moveCards?'checked':'')+'> Faire tourner les cartes</label>'+
  '<label for="adProductSource'+index+'">Sélection des produits</label><select id="adProductSource'+index+'" data-ad="'+index+'" data-key="productSource">'+
  '<option value="random">Au hasard dans le catalogue</option><option value="manual" '+(ad.productSource==='manual'?'selected':'')+'>Choisir les produits</option></select>'+
  '<div data-ad-manual '+(ad.productSource==='manual'?'':'hidden')+'>'+Array.from({length:4},(_,slot)=>{
   const id='adProduct'+index+'-'+slot;
   return '<label for="'+id+'">'+('Produit '+(slot+1))+'</label>'+
    '<select id="'+id+'" data-ad-product="'+index+'" data-slot="'+slot+'"><option value="">Sélection automatique</option>'+
    products.map(product=>'<option value="'+esc(product.id)+'" '+(slots[slot]===product.id?'selected':'')+'>'+esc(product.name)+'</option>').join('')+'</select>';
  }).join('')+'</div></fieldset>';
}
function advertEditor(c){adDraft=structuredClone((adDraftSaved||c.adDraft)?.adverts|| (Array.isArray(c.adverts)?c.adverts:[c.advert||{enabled:false,eyebrow:"L’art de vivre au quotidien",title:'La beauté des instants simples.',subtitle:'',button:'Découvrir nos collections',category:'',image:'',animate:true}]));adDraft.forEach(ad=>{ad.moveCards??=ad.animate!==false});c={...c,carousel:(adDraftSaved||c.adDraft)?.carousel||c.carousel};return '<div class="box"><h3>Publicités de l’accueil</h3><p class="muted">La première publicité active s’affiche à l’ouverture. Les visiteurs peuvent ensuite parcourir les autres.</p><div class="box"><h3>Aperçu réel de la boutique</h3><p class="muted">Les changements restent privés jusqu’à la publication.</p><div class="toolbar"><button onclick="previewAdSize(false)">Ordinateur</button><button onclick="previewAdSize(true)">Téléphone</button><button onclick="sendAdPreview(true)">Voir toutes les publicités</button></div><div style="overflow:auto;background:#eee;padding:8px"><iframe id="adPreview" title="Aperçu de la boutique" src="/?preview=ads" style="width:100%;height:650px;border:0;background:white;display:block;margin:auto"></iframe></div></div><div id="adList"></div><div class="toolbar"><button onclick="addAd()">+ Ajouter une publicité</button><button onclick="saveAds(false)">Enregistrer le brouillon</button><button class="primary" onclick="saveAds(true)">Publier les publicités</button></div><p id="adsMessage"></p></div>'}
function renderAds(){let node=$('adList');if(!node)return;node.innerHTML=adDraft.map((a,i)=>'<details class="category-accordion" '+(i===0?'open':'')+'><summary><strong>Publicité '+(i+1)+' — '+esc(a.title||'Sans titre')+'</strong><span class="category-count">'+(a.enabled?'Active':'Masquée')+'</span><span class="chevron">⌄</span></summary><div class="category-content"><div class="toolbar"><button onclick="moveAd('+i+',-1)">↑</button><button onclick="moveAd('+i+',1)">↓</button><button onclick="removeAd('+i+')">Supprimer</button></div><label><input type="checkbox" data-ad="'+i+'" data-key="enabled" '+(a.enabled?'checked':'')+'> Active</label>'+[['eyebrow','Petit titre'],['title','Titre principal'],['subtitle','Présentation'],['button','Texte du bouton']].map(([k,label])=>'<label>'+label+'</label><input data-ad="'+i+'" data-key="'+k+'" value="'+esc(a[k])+'">').join('')+adDestination(a,i)+adShowcaseFields(a,i)+'<label>Image pour le format classique ou de remplacement</label>'+(a.image?'<img style="max-width:230px;max-height:180px;object-fit:contain" src="'+esc(a.image)+'">':'')+'<input type="file" accept="image/*" id="slideImage'+i+'" data-ad-photo="'+i+'"></div></details>').join('')||'<p>Aucune publicité. La bannière originale reste visible.</p>';node.querySelectorAll('details').forEach((d,i)=>d.addEventListener('toggle',()=>{if(d.open){adPreviewIndex=i;sendAdPreview()}}));node.querySelectorAll('[data-key]').forEach(x=>x.oninput=()=>{adDraft[Number(x.dataset.ad)][x.dataset.key]=x.type==='checkbox'?x.checked:x.value;adPreviewIndex=Number(x.dataset.ad);if(x.dataset.key==='layout')x.parentElement.querySelector('[data-ad-showcase-fields]').hidden=x.value!=='showcase';if(x.dataset.key==='productSource')x.closest('fieldset').querySelector('[data-ad-manual]').hidden=x.value!=='manual';queueAdPreview()});node.querySelectorAll('[data-ad-product]').forEach(input=>input.onchange=()=>{const index=Number(input.dataset.adProduct);adDraft[index].productIds=[...input.closest('[data-ad-manual]').querySelectorAll('[data-ad-product]')].map(field=>field.value);adPreviewIndex=index;queueAdPreview()});node.querySelectorAll('[data-ad-photo]').forEach(x=>x.onchange=async()=>{try{let i=Number(x.dataset.adPhoto);adDraft[i].image=await photo(x.id,adDraft[i].image);adPreviewIndex=i;renderAds();sendAdPreview()}catch(e){$('adsMessage').textContent=e.message}})}
function addAd(){if(adDraft.length>=8){$('adsMessage').textContent='Maximum 8 publicités.';return}adDraft.push({enabled:true,eyebrow:'CÉBO',title:'Nouvelle publicité',subtitle:'',button:'Découvrir',category:'',image:'',animate:true,moveCards:true});renderAds();$('adList').lastElementChild.open=true}
function moveAd(i,d){let j=i+d;if(j<0||j>=adDraft.length)return;[adDraft[i],adDraft[j]]=[adDraft[j],adDraft[i]];renderAds()}
function removeAd(i){adDraft.splice(i,1);renderAds()}
function adPayload(){return {adverts:adDraft,carousel:{autoplay:false,seconds:5,transition:'fade'}}}
let adPreviewTimer;
function queueAdPreview(){clearTimeout(adPreviewTimer);adPreviewTimer=setTimeout(sendAdPreview,250)}
function sendAdPreview(all=false){let f=$('adPreview');if(f)f.contentWindow.postMessage({type:'CEBO_AD_PREVIEW',...adPayload(),index:adPreviewIndex,all:all===true},location.origin)}
function previewAdSize(mobile){$('adPreview').style.width=mobile?'390px':'100%';$('adPreview').style.maxWidth='100%';sendAdPreview()}
function initAdPreview(){$('adPreview').onload=sendAdPreview}
window.addEventListener('message',e=>{if(e.origin===location.origin&&e.source===$('adPreview')?.contentWindow&&e.data?.type==='CEBO_READY')sendAdPreview()});
async function saveAds(publish){try{let payload=adPayload();await api('adverts','POST',{...payload,publish});data=await api('data');adDraftSaved=publish?null:structuredClone(payload);$('adsMessage').textContent=publish?'Publicités publiées sur la boutique.':'Brouillon enregistré. La boutique reste inchangée.'}catch(e){$('adsMessage').textContent=e.message}}



function closeCategoryEditor(){$('categoryEdit').innerHTML=''}

function inlineCategory(p,i){let cats=data.config.categories;return '<div class="inline-category"><select id="inlineCat'+i+'" aria-label="Catégorie de '+esc(p.name)+'" onchange="inlineCategoryChange('+i+',true)">'+cats.map(c=>'<option value="'+esc(c.name)+'" '+(c.name===p.cat?'selected':'')+'>'+esc(c.title)+'</option>').join('')+'</select><select id="inlineSub'+i+'" aria-label="Sous-catégorie de '+esc(p.name)+'" onchange="inlineCategoryChange('+i+',false)">'+subOptions(cats.find(c=>c.name===p.cat),p.sub)+'</select><select id="inlineBrand'+i+'" aria-label="Marque de '+esc(p.name)+'" onchange="inlineBrandChange('+i+')"><option value="">Sans marque</option>'+[...new Set([...(data.config.brands||[]).map(b=>b.name),...data.products.map(p=>p.brand)].filter(Boolean))].sort().map(b=>'<option '+(b===p.brand?'selected':'')+' value="'+esc(b)+'">'+esc(b)+'</option>').join('')+'<option value="__new">+ Nouvelle marque…</option></select><small id="inlineStatus'+i+'" role="status"></small></div>'}
async function inlineCategoryChange(i,categoryChanged){let p=data.products[i],cat=$('inlineCat'+i),sub=$('inlineSub'+i),msg=$('inlineStatus'+i);if(!p||!cat||!sub)return;let previous={cat:p.cat,sub:p.sub};if(categoryChanged)sub.innerHTML=subOptions(data.config.categories.find(c=>c.name===cat.value),'');cat.disabled=sub.disabled=true;msg.textContent='Enregistrement…';try{await api('assign','POST',{id:p.id,cat:cat.value,sub:sub.value});p.cat=cat.value;p.sub=sub.value;if(edit?.id===p.id){edit.cat=p.cat;edit.sub=p.sub;if($('cat')){$('cat').value=p.cat;refreshSubs(p.sub)}}msg.textContent='✓ Enregistré'}catch(e){cat.value=previous.cat;sub.innerHTML=subOptions(data.config.categories.find(c=>c.name===previous.cat),previous.sub);msg.textContent=e.message}finally{cat.disabled=sub.disabled=false}}

let translationDraft=[];
function translationEditor(){let c=data.config,existing=new Map((c.translations||[]).map(x=>[x.fr,x.ar])),strings=new Set();let add=x=>{if(typeof x==='string'&&x.trim())strings.add(x.trim())};
for(let p of data.products){[p.name,p.desc,p.specs].forEach(add);for(let v of p.variants||[]){[v.name,v.size,v.colorName].forEach(add)}}for(let g of c.categories){add(g.title);g.subs.forEach(add)}for(let a of c.adverts||[c.advert].filter(Boolean)){[a.title,a.subtitle,a.eyebrow,a.button].forEach(add)}for(let k of ['banner','terms'])add(c[k]);for(let k of ['menuLabel','cartLabel','buyLabel','footerTitle','footerText','footerTagline','topText','deliveryTickerText','deliveryTickerCarrier','catalogueTitle','catalogueEyebrow','storyTitle','storyText','storyButton'])add(c.appearance?.[k]);for(let x of c.appearance?.sections||[]){[x.title,x.text,x.button].forEach(add)}for(let d of c.delivery||[])add(d.wilaya);
for(let x of existing.keys())strings.add(x);translationDraft=[...strings].map(fr=>({fr,ar:existing.get(fr)||''}));return '<div class="box"><h3>Traductions françaises / arabes</h3><p class="muted">Les traductions intégrées s’affichent automatiquement. Pour les textes personnalisés et les futurs produits, renseigne ici leur version arabe. Les champs vides conservent la traduction intégrée lorsqu’elle existe.</p><input id="translationQuery" placeholder="Rechercher un texte" oninput="renderTranslationRows()"><div id="translationRows"></div><button class="primary" onclick="saveTranslations()">Enregistrer les traductions</button><p id="translationStatus"></p></div>'}
function renderTranslationRows(){let q=$('translationQuery').value.toLowerCase();$('translationRows').innerHTML=translationDraft.map((x,i)=>({x,i})).filter(({x})=>x.fr.toLowerCase().includes(q)).map(({x,i})=>'<div class="translation-row"><div>'+esc(x.fr)+'</div><textarea dir="rtl" placeholder="الترجمة العربية" oninput="translationDraft['+i+'].ar=this.value">'+esc(x.ar)+'</textarea></div>').join('')}
async function saveTranslations(){try{await api('config','POST',{translations:translationDraft});data=await api('data');$('translationStatus').textContent='Traductions enregistrées.'}catch(e){$('translationStatus').textContent=e.message}}

function availabilityEditor(c){let a=c.availability||{},mode=a.mode==='closed'||(a.mode==='countdown'&&Date.parse(a.reopenAt)>Date.now())?a.mode:'open';return '<div class="box"><h3>État actuel : '+({'open':'Ouverte','closed':'Fermée temporairement','countdown':'Fermée avec compte à rebours'}[mode])+'</h3><p>Les commandes sont bloquées pendant la fermeture. L’administration reste accessible.</p>'+field('Titre de la page de fermeture','closeTitle',a.title||'À très bientôt !')+area('Message aux visiteurs','closeMessage',a.message||'Nous préparons de belles nouveautés pour vous.')+'<div class="toolbar"><button type="button" id="saveCloseText" onclick="saveCloseText()">Enregistrer le texte</button><span id="closeTextStatus" role="status"></span></div>'+field('Réouverture (heure d’Algérie)','closeTime',a.reopenAt?new Date(Date.parse(a.reopenAt)+3600000).toISOString().slice(0,16):'','datetime-local')+'<label>Photo de fond</label><input id="closeBackground" type="file" accept="image/*"><div class="toolbar"><button onclick="resetCloseBackground()">Photo par défaut</button><button onclick="saveCloseBackground()">Enregistrer la photo</button></div><div class="toolbar"><button class="danger" onclick="setAvailability(\'closed\')">Fermer temporairement</button><button class="primary" onclick="setAvailability(\'countdown\')">Fermer avec compte à rebours</button><button onclick="setAvailability(\'open\')">Rouvrir maintenant</button></div></div><div class="box"><h3>Aperçu de la boutique</h3><p class="muted">Teste les trois états sans modifier la boutique.</p><div class="toolbar"><button onclick="previewAvailability(\'open\')">Ouverte</button><button onclick="previewAvailability(\'closed\')">Fermée</button><button onclick="previewAvailability(\'countdown\')">Compte à rebours</button></div><div id="availabilityPreview"></div></div>'}
async function saveCloseText(){
 const button=$('saveCloseText'),status=$('closeTextStatus');
 const title=val('closeTitle').trim(),message=val('closeMessage').trim();
 button.disabled=true;
 status.textContent='Enregistrement…';
 try{
  await api('config','POST',{availabilityText:{title,message}});
  data.config.availability={...(data.config.availability||{mode:'open'}),title,message};
  status.textContent='Texte enregistré.';
 }catch(error){
  status.textContent=error.message;
 }finally{
  button.disabled=false;
 }
}
function setAvailability(mode){if(mode!=='open'&&!confirm('Confirmer la fermeture de la boutique aux visiteurs ?'))return;let date=val('closeTime');if(mode==='countdown'&&(!date||Date.parse(date+'+01:00')<=Date.now())){$('error').textContent='Choisissez une date future.';return}saveConfig({availability:{mode,title:val('closeTitle'),message:val('closeMessage'),background:closeBg,reopenAt:date?date+'+01:00':''}})}

let navEditing=false,navDragged=null;
function navOrder(){let saved=data.config.adminNavOrder||[];return [...new Set([...saved.filter(t=>tabs.includes(t)),...tabs])]}
function renderNav(){let order=navOrder();$('nav').innerHTML=order.map((t,i)=>'<div class="nav-row" data-index="'+i+'" '+(navEditing?'draggable="true"':'')+'><button class="nav-label '+(tab===t?'active':'')+'" onclick="go('+esc(JSON.stringify(t))+')">'+(navEditing?'⠿ ':'')+esc(t)+'</button>'+(navEditing?'<button class="nav-move" aria-label="Monter" onclick="moveNav('+i+',-1)" '+(i===0?'disabled':'')+'>↑</button><button class="nav-move" aria-label="Descendre" onclick="moveNav('+i+',1)" '+(i===order.length-1?'disabled':'')+'>↓</button>':'')+'</div>').join('')+'<button class="nav-edit" onclick="navEditing=!navEditing;renderNav()">'+(navEditing?'✓ Terminer':'↕ Réorganiser le menu admin')+'</button>';if(navEditing)$('nav').querySelectorAll('.nav-row').forEach(row=>{row.ondragstart=e=>{navDragged=Number(row.dataset.index);e.dataTransfer.setData('text/plain',String(navDragged));e.dataTransfer.effectAllowed='move'};row.ondragover=e=>{e.preventDefault();row.classList.add('nav-target')};row.ondragleave=()=>row.classList.remove('nav-target');row.ondrop=e=>{e.preventDefault();row.classList.remove('nav-target');if(navDragged!==null)moveNav(navDragged,Number(row.dataset.index)-navDragged);navDragged=null};row.ondragend=()=>{navDragged=null;$('nav').querySelectorAll('.nav-target').forEach(x=>x.classList.remove('nav-target'))}})}
async function moveNav(i,delta){let order=navOrder(),j=i+delta;if(j<0||j>=order.length||i===j)return;order.splice(j,0,order.splice(i,1)[0]);try{await api('config','POST',{adminNavOrder:order});data.config.adminNavOrder=order;renderNav()}catch(e){$('error').textContent=e.message}}

let closeBg='',previewMode='closed',previewTimer;
function initAvailabilityPreview(){clearInterval(previewTimer);let a=data.config.availability||{};closeBg=a.background||'';previewMode=a.mode==='countdown'&&Date.parse(a.reopenAt)<=Date.now()?'open':a.mode||'open';$('closeBackground').onchange=async()=>{try{closeBg=await photo('closeBackground',closeBg);if(previewMode==='open')previewMode='closed';previewAvailability(previewMode)}catch(e){$('error').textContent=e.message}};$('closeTitle').maxLength=120;$('closeMessage').maxLength=500;
 for(const id of ['closeTitle','closeMessage'])$(id).oninput=()=>{
  $('closeTextStatus').textContent='';
  previewAvailability(previewMode==='open'?'closed':previewMode);
 };
 $('closeTime').oninput=()=>{if(previewMode==='countdown')previewAvailability(previewMode)};
 previewAvailability(previewMode)}
function resetCloseBackground(){closeBg='';$('closeBackground').value='';previewAvailability('closed')}
function saveCloseBackground(){saveConfig({availabilityBackground:closeBg})}
function previewAvailability(mode){clearInterval(previewTimer);previewMode=mode;let root=$('availabilityPreview');if(!root)return;if(mode==='open'){root.innerHTML='<iframe title="Aperçu de la boutique ouverte" src="/?preview=availability" loading="lazy" style="width:100%;height:500px;border:1px solid #ddd;pointer-events:none" tabindex="-1" sandbox="allow-scripts allow-same-origin"></iframe>';return}root.innerHTML='<div class="close-preview"><div class="close-preview-card"><strong><img src="/cebo-sign.svg" alt="Cébo" style="width:145px;height:70px;object-fit:contain"></strong><h2>'+esc(val('closeTitle')||'À très bientôt !')+'</h2><p>'+esc(val('closeMessage'))+'</p><div id="previewClock"></div></div></div>';root.firstElementChild.style.backgroundImage='linear-gradient(125deg,#1c231a59,#1c231a85),url('+JSON.stringify(closeBg||'/hero.jpg')+')';if(mode==='countdown'){let update=()=>{let clock=$('previewClock');if(!clock){clearInterval(previewTimer);return}let n=Math.max(0,Math.ceil((Date.parse(val('closeTime')+'+01:00')-Date.now())/1000));if(!Number.isFinite(n))n=86400;clock.innerHTML=[['Jours',Math.floor(n/86400)],['Heures',Math.floor(n/3600)%24],['Minutes',Math.floor(n/60)%60],['Secondes',n%60]].map(([k,v])=>'<span><b>'+String(v).padStart(2,'0')+'</b>'+k+'</span>').join('')};update();previewTimer=setInterval(update,1000)}}

document.addEventListener('change',async e=>{let input=e.target;if(input.tagName!=='INPUT'||input.type!=='file'||!input.accept.includes('image')||!input.files.length)return;let parent=input.parentElement;parent.querySelectorAll('.upload-scale-preview').forEach(x=>{if(x.previousElementSibling===input)x.remove()});let preview=document.createElement('div');preview.className='upload-scale-preview';preview.textContent='Adaptation de la photo…';input.after(preview);try{let imgs=await Promise.all(Array.from(input.files).slice(0,8).map(f=>normalizePhoto(f,850)));if(!preview.isConnected)return;preview.replaceChildren();for(let src of imgs){let im=document.createElement('img');im.src=src;im.alt='Aperçu redimensionné';preview.append(im)}let caption=document.createElement('small');caption.textContent='Proportions conservées · taille optimisée automatiquement';preview.append(caption)}catch(e){preview.textContent=e.message}});

function dashboardCategory(i){tab='Produits';openCategoryProducts(i,-1)}
function dashboardOrders(i){tab='Commandes';orderFilter=statuses[i]||'';render()}
async function refreshTraffic(){if(tab!=='Tableau de bord')return;try{let t=await api('traffic');if($('trafficActive')){$('trafficActive').textContent=t.active;$('trafficToday').textContent=t.today}}catch{if($('trafficActive'))$('trafficActive').textContent='—'}}
setInterval(refreshTraffic,15000);

function adDestination(a,i){let options=[['/#catalogue','Accueil — catégories'],['/?cat=Tout#catalogue','Tous les produits'],['/?new=1#catalogue','Nouveautés'],['/?favoris=1#catalogue','Favoris'],['/#cebo-about','À propos'],['/#cebo-contact','Contact']];for(let c of data.config.categories){options.push(['/?cat='+encodeURIComponent(c.name)+'#catalogue',c.title]);for(let sub of c.subs)options.push(['/?cat='+encodeURIComponent(c.name)+'&sub='+encodeURIComponent(sub)+'#catalogue',c.title+' / '+sub])}for(let p of data.products)options.push(['/produit-'+encodeURIComponent(p.id)+'.html','Produit : '+p.name]);let current=a.destination||(a.category?'/?cat='+encodeURIComponent(a.category)+'#catalogue':'/#catalogue');return '<label>Destination du bouton</label><select data-ad="'+i+'" data-key="destination">'+options.map(([v,n])=>'<option value="'+esc(v)+'" '+(current===v?'selected':'')+'>'+esc(n)+'</option>').join('')+'</select><p class="muted">Choisis la page à ouvrir lorsque le visiteur clique sur le bouton.</p>'}

async function inlineBrandChange(i){let p=data.products[i],sel=$('inlineBrand'+i),msg=$('inlineStatus'+i),brand=sel.value;if(brand==='__new'){brand=prompt('Nom de la nouvelle marque :');if(!brand?.trim()){sel.value=p.brand||'';return}brand=brand.trim()}sel.disabled=true;try{await api('brand','POST',{id:p.id,brand});p.brand=brand;if(edit?.id===p.id){edit.brand=brand;if($('brand'))$('brand').value=brand}if(![...sel.options].some(o=>o.value===brand))sel.add(new Option(brand,brand),sel.options.length-1);sel.value=brand;msg.textContent='✓ Marque enregistrée'}catch(e){sel.value=p.brand||'';msg.textContent=e.message}finally{sel.disabled=false}}
function promotionEditor(rows){return '<div class="box"><h3>Réductions et codes promotionnels</h3><p class="muted">Choisis une réduction automatique ou un code privé à communiquer à tes clients. Les remises s’appliquent aux articles, hors livraison.</p><div class="toolbar"><button class="primary" onclick="openPromotion(-1,false)">+ Promotion automatique</button><button onclick="openPromotion(-1,true)">+ Code de réduction</button></div><div id="promoForm"></div>'+table(['Offre','Application','Réduction','Période','État','Actions'],rows.map((r,i)=>'<tr><td><strong>'+esc(r.code||'Automatique')+'</strong></td><td>'+esc(promoScopeLabel(r))+'</td><td>'+esc(r.value)+' '+esc(r.mode)+'</td><td>'+esc(r.start||'Sans début')+' — '+esc(r.end||'Sans fin')+'</td><td>'+(r.active?'Active':'Désactivée')+'</td><td><button onclick="openPromotion('+i+')">Modifier</button> <button onclick="togglePromotion('+i+')">'+(r.active?'Désactiver':'Activer')+'</button> <button type="button" class="promo-delete" onclick="removePromotion('+i+')">Supprimer</button></td></tr>'))+'</div>'}
function promoScopeLabel(r){return r.scope==='all'?'Toute la boutique':r.scope==='category'?r.category:r.scope==='brand'?r.brand:data.products.find(p=>p.id===r.productId)?.name||'Produit'}
function openPromotion(i,code=false){let r=data.config.promotions[i]||{scope:'all',mode:'%',value:10,code:'',active:true};let opts=(vals,val)=>vals.map(([v,n])=>'<option value="'+esc(v)+'" '+(v===val?'selected':'')+'>'+esc(n)+'</option>').join('');$('promoForm').innerHTML='<div class="box"><h3>'+ (i<0?'Nouvelle offre':'Modifier l’offre')+'</h3><label>Type d’offre</label><select id="promoKind" onchange="promoFields()">'+opts([['auto','Réduction automatique'],['code','Code de réduction']],r.code||code?'code':'auto')+'</select><div id="promoCodeBox">'+field('Code à communiquer au client','promoCode',r.code||'')+'<button onclick="generatePromoCode()">Générer un code</button></div><label>Appliquer à</label><select id="promoScope" onchange="promoFields()">'+opts([['all','Toute la boutique'],['product','Un produit'],['category','Une catégorie'],['brand','Une marque']],r.scope||'product')+'</select><div id="promoProductBox">'+promotionProductPicker(r.productId)+'</div><div id="promoCategoryBox"><label>Catégorie</label><select id="promoCategory">'+opts(data.config.categories.map(c=>[c.name,c.title]),r.category)+'</select></div><div id="promoBrandBox"><label>Marque</label><select id="promoBrand">'+opts([...new Set(data.products.map(p=>p.brand).filter(Boolean))].map(b=>[b,b]),r.brand)+'</select></div><label>Type de remise</label><select id="promoMode">'+opts([['%','Pourcentage (%)'],['DA','Montant fixe (DA) par article']],r.mode)+'</select>'+field('Valeur de la réduction','promoValue',r.value,'number')+field('Date de début (facultative)','promoStart',r.start||'','date')+field('Date de fin (facultative)','promoEnd',r.end||'','date')+'<label><input type="checkbox" id="promoActive" '+(r.active?'checked':'')+'> Offre active</label><div class="toolbar"><button class="primary" onclick="savePromotion('+i+')">Enregistrer l’offre</button><button onclick="closePromoForm()">Annuler</button></div></div>';bindPromotionProductPicker();promoFields()}
function promotionProductPicker(id){
 const selected=data.products.find(p=>p.id===id)||(!id?data.products[0]:null);
 const image=p=>p?.img?'<img src="'+esc(p.img)+'" alt="" loading="lazy" decoding="async">':'<span class="promo-product-placeholder">Photo indisponible</span>';
 return '<label>Produit</label><input type="hidden" id="promoProduct" value="'+esc(selected?.id||id||'')+'">'+
  '<details class="promo-product-picker"><summary><span class="promo-product-selected">'+image(selected)+'<strong>'+esc(selected?.name||'Choisir un produit')+'</strong></span></summary>'+
  '<label for="promoProductSearch">Rechercher un produit</label><input id="promoProductSearch" type="search">'+
  '<div class="promo-product-grid">'+data.products.map(p=>
   '<button type="button" class="promo-product-option" data-product-id="'+esc(p.id)+'" aria-pressed="'+(p===selected)+'">'+image(p)+'<span>'+esc(p.name)+'</span></button>'
  ).join('')+'</div><p id="promoEmpty" hidden>Aucun produit trouvé.</p></details>';
}
function bindPromotionProductPicker(){
 const picker=$('promoProductBox').querySelector('details');
 const search=$('promoProductSearch');
 const options=[...picker.querySelectorAll('[data-product-id]')];
 const normalize=value=>value.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'');
 search.oninput=()=>{
  const query=normalize(search.value.trim());
  options.forEach(button=>button.hidden=!normalize(button.textContent).includes(query));
  $('promoEmpty').hidden=options.some(button=>!button.hidden);
 };
 picker.addEventListener('click',event=>{
  const option=event.target.closest('[data-product-id]');
  if(!option)return;
  $('promoProduct').value=option.dataset.productId;
  options.forEach(button=>button.setAttribute('aria-pressed',String(button===option)));
  picker.querySelector('.promo-product-selected').replaceChildren(...Array.from(option.children,node=>node.cloneNode(true)));
  picker.open=false;
  picker.querySelector('summary').focus();
 });
}
function promoFields(){$('promoCodeBox').hidden=val('promoKind')!=='code';for(let [id,scope] of [['promoProductBox','product'],['promoCategoryBox','category'],['promoBrandBox','brand']])$(id).hidden=val('promoScope')!==scope}
function savePromotion(i){let r={scope:val('promoScope'),productId:val('promoProduct'),category:val('promoCategory'),brand:val('promoBrand'),mode:val('promoMode'),value:Number(val('promoValue')),code:val('promoKind')==='code'?val('promoCode').trim().toUpperCase():'',start:val('promoStart'),end:val('promoEnd'),active:check('promoActive')};if(!r.value||r.value<0||(r.mode==='%'&&r.value>100)||(val('promoKind')==='code'&&!r.code)||(r.start&&r.end&&r.start>r.end)){$('error').textContent='Vérifie la valeur, le code et les dates.';return}let rows=[...data.config.promotions];if(i<0)rows.push(r);else rows[i]=r;saveConfig({promotions:rows})}
function togglePromotion(i){let rows=structuredClone(data.config.promotions);rows[i].active=!rows[i].active;saveConfig({promotions:rows})}
function removePromotion(i){
 const promotions=data.config.promotions;
 const offer=promotions[i];
 if(!offer)return;
 const dialog=document.createElement('dialog');
 dialog.className='delete-product-dialog';
 dialog.setAttribute('aria-labelledby','deletePromoTitle');
 dialog.innerHTML='<h3 id="deletePromoTitle">Supprimer cette offre ?</h3><p>'+esc(offer.code||promoScopeLabel(offer))+'</p>'+
  '<div class="toolbar"><button type="button" data-cancel autofocus>Annuler</button><button type="button" class="promo-delete" data-delete>Supprimer</button></div><p role="alert" data-error></p>';
 const cancel=dialog.querySelector('[data-cancel]');
 const remove=dialog.querySelector('[data-delete]');
 cancel.onclick=()=>dialog.close();
 dialog.onclose=()=>dialog.remove();
 dialog.oncancel=event=>{if(remove.disabled)event.preventDefault()};
 remove.onclick=async()=>{
  cancel.disabled=remove.disabled=true;
  const error=dialog.querySelector('[data-error]');
  error.textContent='';
  try{
   const remaining=promotions.filter((_,index)=>index!==i);
   await api('config','POST',{promotions:remaining});
   data.config.promotions=remaining;
   dialog.close();
   render();
  }catch(e){
   error.textContent=e.message;
   cancel.disabled=remove.disabled=false;
  }
 };
 document.body.append(dialog);
 dialog.showModal();
}

function generatePromoCode(){$('promoCode').value='CEBO-'+crypto.randomUUID().slice(0,8).toUpperCase()}function closePromoForm(){$('promoForm').innerHTML=''}


function orderReference(x){return x.reference||(x.id.length>13?'CB-'+x.id.slice(3).replaceAll('-','').slice(0,10).toUpperCase():x.id)}
function orderResults(){let q=orderSearch.trim().toLowerCase(),compact=q.replace(/[^a-z0-9]/g,''),filtered=data.orders.map((x,i)=>({x,i})).filter(({x})=>(!orderFilter||x.status===orderFilter)&&(!q||[x.id,orderReference(x),x.name,x.phone].some(v=>String(v||'').toLowerCase().includes(q)||(compact&&String(v||'').toLowerCase().replace(/[^a-z0-9]/g,'').includes(compact)))));return '<p class="muted">'+filtered.length+' commande(s)</p>'+(filtered.length?table(['Référence / date','Client','Livraison','Articles','Total','Statut'],filtered.map(({x,i})=>'<tr><td>'+esc(orderReference(x))+'<br>'+esc(x.created.slice(0,10))+'</td><td>'+esc(x.name)+'<br>'+esc(x.phone)+'</td><td>'+esc(x.wilaya+' / '+x.commune)+'<br>'+esc(x.address)+'<br>'+money(x.fees)+'</td><td>'+x.items.map(orderItemPhoto).join('')+'</td><td>'+money(x.total)+'</td><td><select class="order-status-select order-status-'+statuses.indexOf(x.status)+'" aria-label="Statut de la commande" onchange="changeStatus('+i+',this.value)">'+statuses.map(s=>'<option '+(x.status===s?'selected':'')+'>'+s+'</option>').join('')+'</select></td></tr>')):'<div class="box">Aucune commande dans cette sélection.</div>')}
function renderOrderResults(){let node=$('orderResults');if(node)node.innerHTML=orderResults()}

function orderItemPhoto(z){let p=data.products.find(p=>p.id===z.id),im=z.img||p?.variants?.find(v=>v.name===z.variant)?.img||p?.img;return '<div class="admin-order-item">'+(im?'<img loading="lazy" src="'+esc(im)+'" alt="'+esc(z.name)+'">':'<span class="admin-order-placeholder">—</span>')+'<span>'+esc(z.name)+'<small>'+esc(z.variant||'')+' × '+esc(z.qty)+'</small></span></div>'}

function makeCatalogDialog(title){let d=document.createElement('dialog');d.className='catalog-dialog';d.innerHTML='<h3>'+esc(title)+'</h3><div id="catalogDialogBody"></div><div class="toolbar"><button class="primary" id="catalogDialogSave">Enregistrer</button><button id="catalogDialogCancel">Annuler</button></div><p id="catalogDialogError" role="alert"></p>';document.body.append(d);d.onclose=()=>d.remove();d.querySelector('#catalogDialogCancel').onclick=()=>d.close();d.showModal();return d}
function openCategoryPicker(){let cat=catalogCategory,sub=catalogSub,d=makeCatalogDialog('Ajouter des produits — '+cat+(sub?' / '+sub:'')),body=d.querySelector('#catalogDialogBody');body.innerHTML='<p>Choisis les produits existants. Un produit peut apparaître dans plusieurs catégories sans créer de doublon.</p><input placeholder="Rechercher un produit" id="catalogPickSearch"><div class="catalog-pick-list">'+data.products.map((p,i)=>{let here=catalogMembership(p,cat,sub,data.config),elsewhere=!here&&p.cat;return '<label class="catalog-pick-row" data-search="'+esc(p.name.toLowerCase())+'"><input type="checkbox" value="'+i+'" '+(here?'checked disabled':'')+'><img src="'+esc(p.img)+'" alt=""><span>'+esc(p.name)+'<small>'+ (here?'Déjà dans cette catégorie':elsewhere?'⚠ Déjà classé : '+esc(p.cat+(p.sub?' / '+p.sub:'')):'')+'</small></span></label>'}).join('')+'</div><button type="button" id="catalogNew">+ Créer un nouveau produit</button>';body.querySelector('#catalogPickSearch').oninput=e=>body.querySelectorAll('.catalog-pick-row').forEach(x=>x.hidden=!x.dataset.search.includes(e.target.value.toLowerCase()));body.querySelector('#catalogNew').onclick=()=>{d.close();openProduct()};d.querySelector('#catalogDialogSave').onclick=async()=>{let ids=[...body.querySelectorAll('input[type=checkbox]:checked:not(:disabled)')].map(x=>data.products[Number(x.value)].id);try{await api('category-membership','POST',{cat,sub,ids});d.close();await load()}catch(e){d.querySelector('#catalogDialogError').textContent=e.message}}}
let reorderState=null;
let repeatOrder=null;
function openOrderEditor(){reorderState=null;catalogView='order';edit=null;history.pushState(null,'','/admin?organiser=1'+(catalogCategory?'&cat='+encodeURIComponent(catalogCategory):'')+(catalogSub?'&sub='+encodeURIComponent(catalogSub):''));render();window.scrollTo(0,0)}
function orderWorkspace(){let q=new URLSearchParams(location.search),cat=catalogCategory||q.get('cat')||'',sub=catalogSub||q.get('sub')||'';if(!reorderState){reorderState={cat,sub,list:[],dirty:false};resetOrderList()}let r=reorderState;return '<section class="box reorder-workspace"><div class="toolbar"><button onclick="leaveOrderWorkspace()">← Retour aux produits</button><h3>Réorganiser le catalogue</h3></div><p>Choisis une catégorie ou une sous-catégorie. Clique sur une flèche pour déplacer un produit. La grille suit le produit. Tu peux recliquer au même endroit pour continuer.</p><div class="reorder-controls"><label>Catégorie<select id="reorderCat">'+['<option value="">Tout le catalogue</option>',...data.config.categories.map(c=>'<option value="'+esc(c.name)+'" '+(r.cat===c.name?'selected':'')+'>'+esc(c.title)+'</option>')].join('')+'</select></label><label>Sous-catégorie<select id="reorderSub"></select></label><label>Page<select id="reorderPage"></select></label><a id="reorderPublic" class="btn" target="_blank" rel="noopener">Voir dans la boutique ↗</a></div><div class="toolbar reorder-save"><button class="primary" onclick="saveOrderWorkspace()">Enregistrer l’ordre</button><button onclick="resetOrderWorkspace()">Annuler les changements</button><span id="reorderStatus" role="status"></span></div><div id="reorderGrid"></div></section>'}
function resetOrderList(){closeRepeatOrder();let r=reorderState,list=data.products.filter(p=>p.visible&&catalogMembership(p,r.cat,r.sub,data.config));if(!r.cat)list.sort((a,b)=>Number(b.featured)-Number(a.featured));r.list=orderCatalogProducts(list,r.cat,r.sub,data.config);r.dirty=false}
function canLeaveOrder(){return !reorderState?.dirty||confirm('Quitter sans enregistrer cet ordre ?')}
function leaveOrderWorkspace(){if(!canLeaveOrder())return;reorderState=null;catalogView='products';history.replaceState(null,'','/admin');render();window.scrollTo(0,0)}
function resetOrderWorkspace(){resetOrderList();drawOrderGrid()}
function initOrderWorkspace(){let r=reorderState,cat=$('reorderCat'),sub=$('reorderSub');function fillSub(){let c=data.config.categories.find(x=>x.name===r.cat);sub.innerHTML='<option value="">Toute la catégorie</option>'+(c?.subs||[]).map(x=>'<option value="'+esc(x)+'" '+(x===r.sub?'selected':'')+'>'+esc(x)+'</option>').join('');sub.disabled=!c}fillSub();cat.onchange=()=>{if(!canLeaveOrder()){cat.value=r.cat;return}r.cat=cat.value;r.sub='';fillSub();resetOrderList();drawOrderGrid()};sub.onchange=()=>{if(!canLeaveOrder()){sub.value=r.sub;return}r.sub=sub.value;resetOrderList();drawOrderGrid()};$('reorderPage').onchange=()=>{$('reorder-section-'+$('reorderPage').value)?.scrollIntoView({behavior:'smooth',block:'start'});updateOrderURL()};drawOrderGrid()}
function orderPages(){let n=reorderState.list.length,c=data.config,size=Math.max(1,Math.min(400,Number(c.cataloguePageSize)||20)),by=c.cataloguePaginationMode==='pages',pages=by?Math.max(1,Math.ceil(n/400),Math.min(n,Number(c.catalogueTargetPages)||2)):Math.max(1,Math.ceil(n/size));return Array.from({length:pages},(_,i)=>[by?Math.floor(i*n/pages):i*size,by?Math.floor((i+1)*n/pages):Math.min(n,(i+1)*size)])}
function updateOrderURL(){let r=reorderState,q=new URLSearchParams({cat:r.cat||'Tout'});if(r.sub)q.set('sub',r.sub);if(Number($('reorderPage').value)>1)q.set('page',$('reorderPage').value);$('reorderPublic').href='/?'+q+'#catalogue';let adminQ=new URLSearchParams({organiser:'1'});if(r.cat)adminQ.set('cat',r.cat);if(r.sub)adminQ.set('sub',r.sub);history.replaceState(null,'','/admin?'+adminQ)}
function moveOrder(from,to){let r=reorderState;if(!Number.isInteger(from)||!Number.isInteger(to)||from===to||from<0||to<0||from>=r.list.length||to>=r.list.length)return;r.list.splice(to,0,r.list.splice(from,1)[0]);r.dirty=true;drawOrderGrid()}
function drawOrderGrid(){let r=reorderState,pages=orderPages(),pg=$('reorderPage'),previous=Number(pg.value)||1;pg.innerHTML=pages.map((_,i)=>'<option value="'+(i+1)+'">Page '+(i+1)+'</option>').join('');pg.value=Math.min(previous,pages.length);updateOrderURL();$('reorderStatus').textContent=r.dirty?'Modifications non enregistrées':r.list.length+' produits visibles';let grid=$('reorderGrid');grid.innerHTML=pages.map(([start,end],pi)=>'<section class="reorder-section" id="reorder-section-'+(pi+1)+'"><h3>Page '+(pi+1)+' <small>('+Math.max(0,end-start)+' produits)</small></h3><div class="reorder-grid">'+r.list.slice(start,end).map((p,i)=>{let j=start+i;return '<article class="reorder-card" draggable="true" data-index="'+j+'"><div class="reorder-handle">⠿ <b>'+ (j+1)+'</b></div><img draggable="false" src="'+esc(p.img)+'" alt=""><strong>'+esc(p.name)+'</strong><span>'+money(p.price)+'</span><div class="reorder-card-actions"><button aria-label="Monter" '+(!j?'disabled':'')+' data-move="'+j+','+(j-1)+'">↑</button><button aria-label="Descendre" '+(j===r.list.length-1?'disabled':'')+' data-move="'+j+','+(j+1)+'">↓</button><select aria-label="Déplacer vers la page" data-page-move="'+j+'"><option value="">Page…</option>'+pages.map((_,k)=>'<option value="'+k+'">'+(k+1)+'</option>').join('')+'</select></div></article>'}).join('')+'</div></section>').join('');refreshRepeatOrder();if(!r.list.length)grid.innerHTML='<p>Aucun produit visible dans cette sélection.</p>';let dragged=-1;grid.querySelectorAll('.reorder-card').forEach(card=>{card.ondragstart=e=>{dragged=Number(card.dataset.index);e.dataTransfer.setData('text/plain',String(dragged));e.dataTransfer.effectAllowed='move';card.classList.add('dragging')};card.ondragend=()=>grid.querySelectorAll('.reorder-card').forEach(x=>x.classList.remove('dragging','drop-target'));card.ondragover=e=>{if(dragged<0)return;e.preventDefault();card.classList.add('drop-target')};card.ondragleave=()=>card.classList.remove('drop-target');card.ondrop=e=>{e.preventDefault();moveOrder(dragged,Number(card.dataset.index))};let handle=card.querySelector('.reorder-handle');let target=-1;handle.onpointerdown=e=>{if(e.pointerType==='mouse')return;e.preventDefault();dragged=Number(card.dataset.index);target=dragged;handle.setPointerCapture(e.pointerId);card.classList.add('dragging')};handle.onpointermove=e=>{if(e.pointerType==='mouse'||!handle.hasPointerCapture(e.pointerId))return;let dest=document.elementFromPoint(e.clientX,e.clientY)?.closest('.reorder-card');grid.querySelectorAll('.drop-target').forEach(x=>x.classList.remove('drop-target'));if(dest){target=Number(dest.dataset.index);dest.classList.add('drop-target')}if(e.clientY<70)window.scrollBy(0,-12);if(e.clientY>innerHeight-70)window.scrollBy(0,12)};handle.onpointerup=e=>{if(e.pointerType==='mouse')return;card.classList.remove('dragging');grid.querySelectorAll('.drop-target').forEach(x=>x.classList.remove('drop-target'));moveOrder(dragged,target);dragged=-1};handle.onpointercancel=()=>{dragged=-1;grid.querySelectorAll('.reorder-card').forEach(x=>x.classList.remove('dragging','drop-target'))}});grid.querySelectorAll('[data-move]').forEach(b=>b.onclick=()=>openRepeatOrder(b));grid.querySelectorAll('[data-page-move]').forEach(b=>b.onchange=()=>{if(b.value!=='')moveOrder(Number(b.dataset.pageMove),Math.min(r.list.length-1,pages[Number(b.value)][0]))})}
function closeRepeatOrder(restoreFocus=false){
 if(!repeatOrder)return;
 const {panel,events,id,direction}=repeatOrder;
 repeatOrder=null;
 events.abort();
 panel.remove();
 const card=$('reorderGrid')?.querySelector('.reorder-card.reorder-selected');
 card?.classList.remove('reorder-selected');
 if(restoreFocus&&reorderState){
  const index=reorderState.list.findIndex(p=>p.id===id);
  $('reorderGrid')?.querySelector('[data-move="'+index+','+(index+direction)+'"]')?.focus({preventScroll:true});
 }
}
function refreshRepeatOrder(){
 if(!repeatOrder)return;
 const {id,panel}=repeatOrder;
 const index=reorderState.list.findIndex(p=>p.id===id);
 panel.querySelector('[role=status]').textContent=reorderState.list[index].name+' · Position '+(index+1)+' / '+reorderState.list.length;
 panel.querySelector('[data-step="-1"]').setAttribute('aria-disabled',String(index===0));
 panel.querySelector('[data-step="1"]').setAttribute('aria-disabled',String(index===reorderState.list.length-1));
 $('reorderGrid').querySelector('[data-index="'+index+'"]')?.classList.add('reorder-selected');
}
function moveAndFollowOrder(from,to){
 const grid=$('reorderGrid');
 const before=grid.querySelector('[data-index="'+from+'"]');
 const top=before?.getBoundingClientRect().top;
 moveOrder(from,to);
 if(top===undefined||from===to||to<0||to>=reorderState.list.length)return;
 const after=grid.querySelector('.reorder-selected');
 if(after)window.scrollBy({top:after.getBoundingClientRect().top-top,behavior:'instant'});
}
function openRepeatOrder(button){
 closeRepeatOrder();
 const [from,to]=button.dataset.move.split(',').map(Number);
 const direction=to-from;
 const actions=button.closest('.reorder-card-actions');
 const bounds=actions.getBoundingClientRect();
 const panel=document.createElement('div');
 panel.className='reorder-repeat';
 panel.setAttribute('aria-label','Déplacer le produit sélectionné');
 panel.style.left=bounds.left+'px';
 panel.style.top=bounds.top+'px';
 const controls=actions.cloneNode(true);
 controls.querySelectorAll('button').forEach((arrow,index)=>{
  delete arrow.dataset.move;
  arrow.disabled=false;
  arrow.dataset.step=index===0?-1:1;
  arrow.onclick=()=>{
   const position=reorderState.list.findIndex(p=>p.id===repeatOrder.id);
   moveAndFollowOrder(position,position+Number(arrow.dataset.step));
  };
 });
 const pageSelect=controls.querySelector('select');
 const finish=document.createElement('button');
 finish.textContent='Terminer';
 finish.onclick=()=>closeRepeatOrder(true);
 pageSelect.replaceWith(finish);
 const status=document.createElement('div');
 status.className='reorder-repeat-status';
 status.setAttribute('role','status');
 panel.append(controls,status);
 actions.closest('.reorder-workspace').append(panel);
 const events=new AbortController();
 repeatOrder={id:reorderState.list[from].id,panel,events,direction};
 document.addEventListener('pointerdown',event=>{
  if(!panel.contains(event.target))closeRepeatOrder();
 },{signal:events.signal});
 document.addEventListener('keydown',event=>{
  if(event.key==='Escape')closeRepeatOrder(true);
 },{signal:events.signal});
 window.addEventListener('resize',()=>closeRepeatOrder(),{signal:events.signal});
 moveAndFollowOrder(from,to);
 panel.querySelector('[data-step="'+direction+'"]').focus({preventScroll:true});
}
async function saveOrderWorkspace(){closeRepeatOrder();let r=reorderState;try{let ids=r.list.map(p=>p.id);await api('catalog-order','POST',{cat:r.cat,sub:r.sub,ids});const key=catalogOrderKey(r.cat,r.sub);data.config.catalogOrders={...(data.config.catalogOrders||{}),[key]:ids};data.config.catalogueManualOrder={...(data.config.catalogueManualOrder||{}),[key]:true};r.dirty=false;$('reorderStatus').textContent='✓ Ordre enregistré sur la boutique'}catch(e){$('reorderStatus').textContent=e.message}}

function closeBrandEditor(){ $("brandEditor").innerHTML="" }
