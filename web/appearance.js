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

function catalogueSections(cat,sub,config){
 if(!cat||cat==='Tout'||sub||config.catalogueManualOrder?.[catalogOrderKey(cat,sub)])return [];
 return [...new Set(config.categories.find(category=>category.name===cat)?.subs||[])].filter(Boolean);
}

function catalogueSection(product,cat,sections,config){
 if(product.cat===cat&&sections.includes(product.sub))return product.sub;
 return sections.find(section=>catalogMembership(product,cat,section,config))||'';
}

function orderCatalogProducts(list,cat,sub,config,groupSections=true){
 const order=config.catalogOrders?.[catalogOrderKey(cat,sub)]||[];
 const rank=new Map(order.map((id,index)=>[id,index]));
 const sections=groupSections?catalogueSections(cat,sub,config):[];
 if(!rank.size&&!sections.length)return list;
 const sectionRank=new Map(sections.map((section,index)=>[section,index]));
 const productRanks=new Map(list.map(product=>[
  product.id,sectionRank.get(catalogueSection(product,cat,sections,config))??sections.length
 ]));
 return list.slice().sort((a,b)=>
  productRanks.get(a.id)-productRanks.get(b.id)||(rank.get(a.id)??Infinity)-(rank.get(b.id)??Infinity)
 );
}
