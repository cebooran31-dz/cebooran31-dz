/* Shared storefront/editor theme settings. The publish API is the source of truth. */
const CEBO_THEME_DEFAULTS={colors:{background:'#f8f6f0',text:'#282820',accent:'#394035',button:'#ded0bb',buttonText:'#292720',hero:'#e5dfd2',catalogue:'#efede5',footer:'#394035',sale:'#b2222b'},headingFont:'Georgia',bodyFont:'Arial',logoSize:52,logoStyle:'current',headerSticky:true,showSearch:true,showFavorites:true,showCart:true,menuMode:'click',menuLabel:'MENU',cartLabel:'AJOUTER AU PANIER',buyLabel:'ACHETER MAINTENANT',buttonRadius:0,buttonAnimation:'lift',productColumns:4,cardRadius:0,cardAnimation:'lift',cardPhotoHover:true,imageFit:'contain',saleStyle:'animated',showSpecs:true,showBuy:true,showPriceNote:true,showNewsletter:true,footerTitle:'Notre boutique',footerText:'Vaisselle · Services à café\nPoêles · Marmites · Paniers à pain',footerTagline:'Les essentiels de votre maison.',topText:'CÉBO • LES BELLES CHOSES DU QUOTIDIEN',showTop:true,deliveryTickerText:'Livraison à domicile ou en stop desk',deliveryTickerCarrier:'E-com Delivery',sectionOrder:['hero','catalogue','story'],hiddenSections:[],catalogueTitle:'Nos essentiels',catalogueEyebrow:'La sélection maison',storyTitle:'Faire de chez soi un lieu à aimer.',storyText:'Autour d’un café, d’un repas partagé ou dans la préparation d’un plat, CÉBO accompagne les petits rituels qui font les grands souvenirs.',storyButton:'Explorer nos univers',sections:[]};
const CEBO_STOREFRONT_COPY={
 homeCategoriesTitle:'Nos catégories',allProductsLabel:'Voir tous les produits',
 homeSelectionTitle:'À découvrir chez CÉBO',homeSelectionLink:'Voir les nouveautés',
 giftTitle:'Idées cadeaux',giftEmpty:'Les idées cadeaux arrivent bientôt.',
 priceNote:'Prix indicatifs en dinars algériens (DA) — à confirmer en magasin.',
 storyEyebrow:'L’esprit CÉBO',
 orderGuideTitle:'Comment commander ?',orderGuideButton:'Voir le catalogue',
 guideTitle1:'Votre panier',guideText1:'Choisissez vos articles et ajoutez-les au panier.',
 guideTitle2:'Votre commande',guideText2:'Renseignez vos coordonnées et choisissez la livraison à domicile ou en point relais.',
 guideTitle3:'À la réception',guideText3:'Réglez votre commande à la livraison.',
 footerIdentity:'Maison • Cuisine • Art de la table',contactTitle:'Contact',termsTitle:'Conditions de vente',
 newsletterTitle:'Newsletter',newsletterButton:'S’INSCRIRE',newsletterPlaceholder:'Votre e-mail',
 newsletterSuccess:'Merci pour votre inscription.',
 navHome:'Accueil',navShop:'Boutique',navNew:'Nouveautés',navBrands:'Marques',navStory:'À propos',navContact:'Contact',
 cartTitle:'Votre panier',cartCheckout:'Passer commande',cartEmpty:'Votre panier est vide.',
 checkoutTitle:'Finaliser ma commande',checkoutIntro:'Vos informations restent confidentielles.',
 checkoutHome:'À domicile',checkoutPickup:'En bureau / stop desk',
 checkoutPayment:'Paiement à la livraison',checkoutPaymentText:'Vous payez à la réception de votre commande, en dinars algériens.',
 checkoutSubmit:'Valider la commande',checkoutSummary:'Votre commande'
};
function ceBoSectionOrder(order){
 const ids=[...new Set([...(order||[]),'hero','catalogue','story'])];
 for(const id of ['delivery','orderGuide']){
  if(!ids.includes(id))ids.splice(ids.indexOf('story'),0,id);
 }
 return ids;
}
function ceBoTheme(config={}){let d=structuredClone(CEBO_THEME_DEFAULTS),a=config.appearance||{};return {...d,...a,copy:{...CEBO_STOREFRONT_COPY,...a.copy},sectionOrder:ceBoSectionOrder(a.sectionOrder),
 showHomeSelection:a.showHomeSelection!==false,showAutomaticPromotion:a.showAutomaticPromotion!==false,storyImage:a.storyImage??'/cebo-story-table.webp',storyCategory:a.storyCategory||'',
 colors:{...d.colors,...(config.color?{accent:config.color}:{}),...a.colors},topText:a.topText??(config.banner||d.topText),logo:config.logo||'',hero:{enabled:true,eyebrow:"L’art de vivre au quotidien",title:'La beauté\ndes instants\nsimples.',subtitle:'Des objets choisis pour embellir votre table, réchauffer votre maison et savourer chaque moment.',button:'Découvrir nos collections',category:'',image:'/hero.jpg',animate:false,...(config.advert?.enabled?config.advert:{})}}}

function catalogMembership(p,cat,sub,config){if(!cat||cat==='Tout')return !sub||p.sub===sub;return (p.cat===cat&&(!sub||p.sub===sub))||(config.categoryMemberships||[]).some(m=>m.id===p.id&&m.cat===cat&&(!sub||m.sub===sub))}
function storefrontSubcategories(category,products,config){
 const visibleProducts=products.filter(product=>product.visible);
 return [...new Set(category.subs||[])].filter(name=>
  name&&visibleProducts.some(product=>catalogMembership(product,category.name,name,config))
 );
}
function catalogOrderKey(cat,sub){return JSON.stringify([cat||'Tout',sub||''])}
const clearHandleThermosIds=[
 'duo-thermos-ivoire-anses-transparentes',
 'duo-thermos-ivoire-dore-anses-transparentes',
 'duo-thermos-argent-miroir-anses-transparentes'
];

function keepClearHandleThermosTogether(list){
 const entries=clearHandleThermosIds.map(id=>list.find(product=>product.id===id)).filter(Boolean);
 if(entries.length<2)return list;
 return list.flatMap(product=>product===entries[0]?entries:entries.includes(product)?[]:[product]);
}

const catalogueFamilyRules={
 'vaisselle':[
  ['Thermos et carafes isolantes','الترامس والأباريق الحرارية',/\b(?:thermos|isothermes?|carafes? isolantes?)\b/],
  ['Services à café et à thé','أطقم القهوة والشاي',/\bservices? a cafe et the\b/],
  ['Théières','أباريق الشاي',/\btheieres?\b/],
  ['Verres à thé','كؤوس الشاي',/\bverres? a the\b/],
  ['Verres','الكؤوس',/^(?:verres?)$/],
  ['Services à eau','أطقم الماء',/\bservices? a eau\b/],
  ['Carafes, pichets et distributeurs','الأباريق وموزعات المشروبات',/\b(?:carafes?|pichets?|distributeurs? de boissons|brocs?)\b/],
  ['Assiettes, bols et services de table','الصحون والأوعية وأطقم المائدة',/\b(?:assiettes?|bols?|services? de table)\b/],
  ['Tasses et soucoupes','الفناجين والصحون الصغيرة',/\b(?:mugs|tasses? et soucoupes)\b/],
  ['Couverts et ménagères','أدوات المائدة',/\b(?:couverts?|menageres?)\b/],
  ['Sucriers, crémiers et pots à miel','أوعية السكر والحليب والعسل',/\b(?:sucriers?|cremiers?|pots? a miel)\b/],
  ['Porte-cuillères et porte-serviettes','حوامل الملاعق والمناديل',/\bporte (?:cuilleres?|serviettes?)\b/],
  ['Huiliers, moulins et condiments','عبوات الزيت والمطاحن والتوابل',/\b(?:huiliers?|pulverisateurs? d huile|moulins? a poivre|salieres?|condiments?|assaisonnement)\b/],
  ['Cloches, présentoirs et bonbonnières','أغطية التقديم والحوامل وأوعية الحلوى',/\b(?:cloches?|presentoirs?|bonbonnieres?|services? a gateau|beurriers?)\b/],
  ['Dessous-de-plat','قواعد الأواني الساخنة',/\bdessous de plat\b/],
  ['Décoration et service de table','زينة المائدة وأدوات التقديم',/\b(?:centre de table|ensembles? de table|plateaux? de service|tajines?|cristal)\b/]
 ],
 'ustensiles de cuisine':[
  ['Cafetières','آلات تحضير القهوة',/\bcafetieres?\b/],
  ['Couteaux et planches','السكاكين وألواح التقطيع',/\b(?:couteaux?|planches? a decouper)\b/],
  ['Découpe, râpes et presse-ail','أدوات التقطيع والبشر وعصر الثوم',/\b(?:coupe legumes|rapes?|presse ail|roulettes? a pizza)\b/],
  ['Louches, spatules et cuillères','المغارف والملاعق وأدوات التقليب',/\b(?:louches?|spatules?|ecumoires?|cuilleres? de service|sets? de \d+ ustensiles)\b/],
  ['Passoires','المصافي',/\bpassoires?\b/],
  ['Pâtisserie et préparation','أدوات الحلويات والتحضير',/\b(?:fouets?|presse puree|patisserie|bols? a mixer|mesureurs?)\b/]
 ],
 'cuisson':[
  ['Casseroles','قدور بمقبض',/\bcasseroles?\b/],
  ['Poêles et crêpières','المقالي ومقالي الكريب',/\b(?:poeles?|crepieres?)\b/],
  ['Cocottes-minute et autocuiseurs','قدور الضغط',/\b(?:cocottes? minute|autocuiseurs?)\b/],
  ['Faitouts, marmites et batteries','القدور وأطقم الطهي',/\b(?:faitouts?|marmites?|batteries? de cuisine|cocottes?)\b/],
  ['Couscoussiers et cuisson vapeur','قدور الكسكس والطهي بالبخار',/\b(?:couscoussiers?|vapeur)\b/],
  ['Plats à four et moules','أطباق الفرن والقوالب',/\b(?:plats? a four|moules?)\b/]
 ],
 'rangement de cuisine':[
  ['Boîtes et corbeilles à pain','علب وسلال الخبز',/\b(?:boites?(?: a gateau et)? a pain|corbeilles? a pain)\b/],
  ['Paniers et corbeilles','السلال',/\b(?:paniers?|corbeilles?|pots? cylindriques? tresses?)\b/],
  ['Pots à épices et assaisonnement','أوعية التوابل',/\b(?:pots? a epices|assaisonnement)\b/],
  ['Bocaux, pots et boîtes de conservation','المرطبانات وعلب الحفظ',/\b(?:bocaux|bocals?|pots?|boites?)\b/],
  ['Plateaux','الصواني',/\bplateau[x]?\b/],
  ['Porte-tasses','حوامل الفناجين',/\bporte tasses\b/],
  ['Égouttoirs','مصفّيات الأطباق',/\begouttoirs?\b/]
 ],
 'maison':[
  ['Vases','المزهريات',/\bvases?\b/],
  ['Statuettes et objets décoratifs','التماثيل الصغيرة وقطع الزينة',/\b(?:statuettes?|decoratifs?)\b/],
  ['Salle de bain et buanderie','الحمّام وغرفة الغسيل',/\b(?:salle de bain|lessive)\b/]
 ]
};

function catalogueWords(value=''){
 return value.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
}

function catalogueFamilySorting(cat,sub,config){
 return Boolean(cat&&cat!=='Tout'&&!config.catalogueManualOrder?.[catalogOrderKey(cat,sub)]);
}

function catalogueFamily(product,cat,sub,config){
 const membership=product.cat===cat?product.sub:config.categoryMemberships?.find(item=>item.id===product.id&&item.cat===cat)?.sub;
 const section=sub||membership||'';
 const name=catalogueWords(product.name);
 const sectionWords=catalogueWords(section);
 const rules=catalogueFamilyRules[catalogueWords(cat)]||[];
 // These broad sections can contain several distinct kinds of products.
 const useNameFirst=sectionWords==='accessoires de table'||sectionWords==='carafes bouteilles et brocs'||
  sectionWords==='carafes isolantes thermos'||sectionWords==='bocaux et pots'||
  sectionWords==='paniers et corbeilles'||sectionWords==='ustensiles';
 const matchName=()=>rules.findIndex(([, ,pattern])=>pattern.test(name));
 const matchSection=()=>rules.findIndex(([, ,pattern])=>pattern.test(sectionWords));
 let index=useNameFirst?matchName():matchSection();
 if(index<0)index=useNameFirst?matchSection():matchName();
 if(index>=0){
  const [label,arabic]=rules[index];
  const series=label==='Thermos et carafes isolantes'
   ? (clearHandleThermosIds.includes(product.id)?-1:/\balpha\b/.test(name)?1:/\bduo\b/.test(name)?0:2)
   : 0;
  return {label,arabic,index,series};
 }
 return {label:section||'Autres articles',arabic:section?'':'منتجات أخرى',index:rules.length,series:0};
}

function orderCatalogProducts(list,cat,sub,config,groupFamilies=true){
 const order=config.catalogOrders?.[catalogOrderKey(cat,sub)];
 const rank=new Map((order||[]).map((id,index)=>[id,index]));
 const manuallyOrdered=(a,b)=>(rank.get(a.id)??Infinity)-(rank.get(b.id)??Infinity);
 if(!groupFamilies||!catalogueFamilySorting(cat,sub,config)){
  const ordered=rank.size?list.slice().sort(manuallyOrdered):list;
  return groupFamilies&&!config.catalogueManualOrder?.[catalogOrderKey(cat,sub)]
   ?keepClearHandleThermosTogether(ordered):ordered;
 }
 const families=new Map();
 for(const product of list){
  const family=catalogueFamily(product,cat,sub,config);
  families.set(product.id,family);
 }
 return keepClearHandleThermosTogether(list.slice().sort((a,b)=>{
  const first=families.get(a.id),second=families.get(b.id);
  return first.index-second.index||first.label.localeCompare(second.label,'fr')||first.series-second.series||manuallyOrdered(a,b); }));
}
