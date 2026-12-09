const json=(x,status=200)=>Response.json(x,{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
const statuses=['En attente','Confirmée','Expédiée','Livrée','Annulée'];
const seed=[
{id:'11',name:'Casserole FAM inox 18/10 — petite',brand:'FAM',cat:'Cuisine',sub:'Casseroles',img:'/casserole-petite.jpg',price:1800,desc:'Casserole en acier inoxydable 18/10, petit format.'},
{id:'12',name:'Casserole FAM inox 18/10 — grande',brand:'FAM',cat:'Cuisine',sub:'Casseroles',img:'/casserole-grande.jpg',price:2500,desc:'Casserole en acier inoxydable 18/10, grand format.'},
{id:'13',name:'Porte-tasses à café doré',brand:'',cat:'Café',sub:'Porte-tasses',img:'/porte-tasses.jpg',price:2200,desc:'Support doré avec base ronde effet bois et ornement transparent.'},
{id:'14',name:'Boîte à pain blanche et bois',brand:'',cat:'Paniers',sub:'Boîtes à pain',img:'/boite-pain.jpg',price:3800,desc:'Boîte à pain à façade blanche et cadre effet bois.'}
].map(x=>({...x,cost:0,stock:0,visible:true,variants:[],photos:[],specs:'',featured:true}));
const defaults={categories:[{name:'Vaisselle',title:'Art de la table',subs:['Services de table','Assiettes & bols','Verres & couverts']},{name:'Café',title:'Café & thé',subs:['Services à café','Tasses & verres','Porte-tasses']},{name:'Cuisine',title:'Cuisine',subs:['Casseroles','Poêles','Marmites','Ustensiles de cuisine']},{name:'Paniers',title:'Paniers & accessoires',subs:['Boîtes à pain','Paniers à pain','Rangement & accessoires']}],brands:[{name:'FAM',logo:''}],delivery:[],promotions:[],banner:'',phone:'',email:'',address:'',social:'',terms:'',logo:'',color:'#394035'};
async function get(db,id){let r=await db.prepare('SELECT data FROM settings WHERE id=?').bind(id).first();return r?JSON.parse(r.data):null}
async function init(database){
 const {results}=await database.prepare("SELECT id FROM settings WHERE data = 'true'").all();
 const db={
  completedMigrations:new Set(results.map(({id})=>id)),
  prepare:database.prepare.bind(database),
  batch:database.batch.bind(database)
 };
 if(!db.completedMigrations.has('initialized'))await db.batch([...seed.map(p=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(p.id,JSON.stringify(p))),db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('config',JSON.stringify(defaults)),db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('initialized','true')]);await mergeFam(db);await fixFamPhotos(db);await updateBreadSet(db);await updateBasketPhotos(db);await addAgaraCrepiere(db);await addAgaraPans(db);await addStorageJars(db);await addCanisterSet(db);await addTieredBaskets(db);await addFloralCupSet(db);await fixFloralOrder(db);await addThermosDuos(db);await addSenstanPans(db);await removeSenstanBottomPhoto(db);await addThermosInterior(db);await fixSilverThermosInterior(db);await addAgaraSaucepans(db);await reorganizeCollections(db);await installCategoryPhotos(db);await clearEstimatedPrices(db);await addSenstanPackaging(db);await removeRawSenstanPackaging(db);await addBysCafetiere(db);await addFourCoffeeMakers(db);await addThreeCoffeeMakers(db);await addGatCoffeeMakers(db);await addLemonSpoons(db);await migratePagination(db);await updateCategoryStudioPhotos(db);await fixGlassCoffeePhotos(db);await activateEcomRates(db);await provisionalStock(db);await addMagefesaInoxtar(db);await magefesaStudioPhotos(db);await magefesaLabelPhotos(db);await magefesaFlatPhotos(db);await selectHoverProducts(db);await addThreeCookwareProducts(db);await addBbfPressureCooker(db);await mergeThermosDuos(db);await catalogueCorrections(db);await addDrainPotsAndBaroly(db);await addFourNov30Products(db);await refineNov30Products(db);await addVintageBiscuits(db);await correctVintageMix(db);await addDec1Cookware(db);await addFamLowPotsAndMs(db);await fixDec1Photos(db);await addMsBlackAndKitchenLab(db);await addDecGlassSets(db);await addRoundSaucepans(db);await addJadcoSet(db);await addRoundSeriesAndFixBasket(db);await addRoundSeriesPhotos(db);await addTeaCollection(db);await updateTeaStudioPhotos(db);await addFloralWaterSet(db);await addGlassCoffrets(db);await replacePackagedTeaGlassPhoto(db);await updateFacetedTeaHero(db);await addDecoratedTeaGlasses(db);await addReliefGlassCollection(db);await addSwanSpoonHolders(db);await addTableAccessories(db);await addSugarAndHoneyAccessories(db);await addBlackGoldTableAccessories(db);await refineSwanAndSugarPhotos(db);await addServingAndThermosCollection(db);await addJarsAndFlowerThermos(db);await addNewTimeSugarBowl(db);await refineTableCatalogue(db);await addHoneyJars(db);await addHeartBoxAndThermosSets(db);await addInsulatedCarafeDuos(db);await addDecoratedThermosAndBowSet(db);await addDomeAndOrnateThermosDuos(db);await addThreeServingCarafes(db);await addGlassAndCondimentSets(db);await addHeartSpoonHolders(db);await refineAnnotatedTableProducts(db);await zoomFacetedTagines(db);await addDecoratedTrivets(db);await refreshTrivetCover(db);await addBambooTileTrivets(db);await addSquareBambooTrivets(db);await addGoldDecorAndStorage(db);await updateGoldDecorPhotos(db);await arrangeIllustratedTrivets(db);await addRingGlassModelsAndPadella(db);await refineAnnotatedProductPhotos(db);await addStainlessCookware(db);await removePadellaRawPhoto(db);await addFloralDrinkDispensers(db);await addSilverDrinkDispenser(db);await addCrescentCakeStand(db);await addWaterServicesAndCovers(db);await addGlasswareCollection(db);await showCompleteWaterServices(db);await centerWaterServiceCarafes(db);await correctGoldWaterServicePhotos(db);await addSculptedGlassVase(db);await addWhiteBackgroundThermosCollection(db);await retouchGoldCherryReflections(db);await addFourThermosDuos(db);await addAlphaThermosAndTurquoiseGlasses(db);await addNineGlassModels(db);await addRcrGlassesAndCandyDish(db);await addPrintedGlassesAndGoldClocheCollection(db);await addBambooCoversAndVintageTeapots(db);await addGoldServingPiecesAndSpiceJars(db);await addKitchenAccessoriesAndGoldSpoons(db);await addWoodHandledUtensils(db);await addKitchenToolsAndKnifeSet(db);await addSpiceCarouselsAndOilDispensers(db);await updateUtensilPhotos(db);await addGoldUtensilsAndPlanter(db);await addVasesAndSeasoningAccessories(db);await addJarsAndOliveOilBottles(db);await addGlassJarsAndKitchenRacks(db);await addStorageJarSets(db);await addRosetteJarsAndWovenBaskets(db);await addHandledBasketsAndWovenTray(db);await addWovenServingPieces(db);await addServingTraysAndPalmDishes(db);await addGinghamTraySets(db);await addDecoratedCupSets(db);await addSpeckledSaucepansAndCrescentCupSet(db);await updateSmallCupHandlePhotos(db);await updateGoldArabesqueCover(db);await splitClearHandleThermos(db);await correctSwanNapkinHolder(db);await centerAnnotatedCataloguePhotos(db);await addFragranceAndServingProducts(db);await addGlassDipSetAndWoodenUtensils(db);await addBlackSilverDishRack(db);await updateDishRackCover(db);await addDecorAndKitchenCollection(db);await addScentSetsAndTablePieces(db);await correctSkaakarBowl(db);await addFigurinesAndKitchenPieces(db);await updateHomeAromaticCover(db);await addMirrorTraysAndVaseSets(db);await addPlantersAndMirrorDome(db);await updatePetrolVasePhotos(db);await addEssenceGiftBox(db);await addGoldCandleHolders(db);await addCandleHolderTriosAndKitchenStands(db);await addTablewareAndRefreshGiftBox(db);await addShowcaseAdvert(db);await addCeboPublishedProducts(db)}
async function mergeFam(db){if(db.completedMigrations.has('fam_sizes_merged_v1'))return;let rows=(await db.prepare("SELECT id,data FROM products WHERE id IN ('11','12')").all()).results,p=rows.find(r=>r.id==='11'),g=rows.find(r=>r.id==='12');if(!p||!g){await db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('fam_sizes_merged_v1','true').run();return}let small=JSON.parse(p.data),large=JSON.parse(g.data);if(small.brand!=='FAM'||large.brand!=='FAM')return;
let size=(name,x)=>({name,color:'#c5c4bf',img:x.img,price:x.price,stock:x.stock,cost:x.cost,originalPrice:x.originalPrice||0}),variants=[size('Petite',small),size('Grande',large)];for(let [prefix,record] of [['Petite',small],['Grande',large]])for(let v of record.variants||[])variants.push({...v,name:prefix+' · '+v.name});
let merged={...small,name:'Casserole FAM inox 18/10',img:'/casseroles-fam.jpg',photos:[...new Set([small.img,large.img,...(small.photos||[]),...(large.photos||[])].filter(Boolean))],desc:'Casserole FAM en acier inoxydable 18/10, disponible en deux tailles. Choisissez le petit ou le grand format.',price:Math.min(small.price,large.price),originalPrice:0,stock:0,visible:small.visible||large.visible,featured:small.featured||large.featured,variantKind:'size',variants};
await db.batch([db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('fam_sizes_backup_v1',JSON.stringify([small,large])),db.prepare('UPDATE products SET data=? WHERE id=? AND data=?').bind(JSON.stringify(merged),'11',p.data),db.prepare("DELETE FROM products WHERE id='12' AND data=? AND (SELECT json_extract(data,'$.variantKind') FROM products WHERE id='11')='size'").bind(g.data),db.prepare("INSERT OR IGNORE INTO settings SELECT ?,? WHERE NOT EXISTS (SELECT 1 FROM products WHERE id='12')").bind('fam_sizes_merged_v1','true')])}
// One-time correction of the existing FAM variants; other product fields are preserved.
async function fixFamPhotos(db){if(db.completedMigrations.has('fam_variant_photos_v2'))return;let row=await db.prepare("SELECT data FROM products WHERE id='11'").first();if(!row)return;let p=JSON.parse(row.data);if(p.variantKind!=='size'||p.brand!=='FAM')return;let photos={Petite:'/casserole-petite.jpg',Grande:'/casserole-grande.jpg'};if(!p.variants.some(v=>v.name==='Petite')||!p.variants.some(v=>v.name==='Grande'))return;let next={...p,variants:p.variants.map(v=>photos[v.name]?{...v,img:photos[v.name]}:v)};let result=await db.prepare("UPDATE products SET data=? WHERE id='11' AND data=?").bind(JSON.stringify(next),row.data).run();if(result.meta.changes)await db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('fam_variant_photos_v2','true').run()}
// Preserve the existing product ID, pricing and inventory while updating the composition of the set.
async function updateBreadSet(db){if(db.completedMigrations.has('bread_cake_set_v1'))return;let row=await db.prepare("SELECT data FROM products WHERE id='14'").first();if(!row)return;let p=JSON.parse(row.data);let next={...p,name:'Ensemble boîtes à pain et à gâteau',desc:'Ensemble de deux pièces vendu uniquement en lot : une boîte à pain blanche avec cadre et poignée effet bois, et une boîte à gâteau crème « CAKE » avec poignée et petits pieds en bois. Les deux boîtes sont incluses dans le prix.',img:'/ensemble-pain-gateau.jpg',photos:[...new Set([p.img,...(p.photos||[])].filter(Boolean))]};let result=await db.prepare("UPDATE products SET data=? WHERE id='14' AND data=?").bind(JSON.stringify(next),row.data).run();if(result.meta.changes)await db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('bread_cake_set_v1','true').run()}
// Target only the user's existing corbeille with a transparent cloche; never create a duplicate.
async function updateBasketPhotos(db){if(db.completedMigrations.has('basket_3_sizes_v1'))return;let rows=(await db.prepare('SELECT id,data FROM products').all()).results;let row=rows.find(r=>{let n=String(JSON.parse(r.data).name||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();return n.includes('corbeille')&&n.includes('cloche')});if(!row)return;let p=JSON.parse(row.data),old=p.variants||[],sizes=[['Petite',2400,'petite'],['Moyenne',3000,'moyenne'],['Grande',3800,'grande']];let variants=sizes.map(([name,price,file],i)=>{let found=old.find(v=>Number(v.price)===price)||old.find(v=>String(v.name).toLowerCase()===name.toLowerCase())||{};return {...found,name,price,stock:found.stock??0,cost:found.cost??0,color:'#c9ac7b',img:'/corbeille-'+file+'.jpg'}});let next={...p,name:'Corbeille à pain avec cloche transparente',desc:'Corbeille tressée avec tissu vichy rouge et blanc et cloche transparente à bouton facetté. Disponible en trois tailles, vendues à l’unité.',img:'/corbeille-ensemble.jpg',photos:variants.map(v=>v.img),variantKind:'size',price:2400,stock:0,variants};let result=await db.prepare('UPDATE products SET data=? WHERE id=? AND data=?').bind(JSON.stringify(next),row.id,row.data).run();if(result.meta.changes)await db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('basket_3_sizes_v1','true').run()}
// One-time addition of the requested AGARA crêpière; future admin edits are preserved.
async function addAgaraCrepiere(db){if(db.completedMigrations.has('agara_crepiere_28_v1'))return;let config=await get(db,'config')||defaults;let cats=config.categories||[];let category=cats.find(c=>c.name==='Cuisine'||c.title.toLowerCase().includes('cuisine'))||cats[0];if(!category)return;let sub=category.subs.find(s=>/po[eê]les/i.test(s))||'';let p={id:'agara-crepiere-28',name:'Crêpière AGARA Finestra 28 cm',brand:'AGARA',cat:category.name,sub,price:2000,cost:0,stock:0,visible:true,featured:true,variants:[],photos:['/crepiere-agara-dessous.jpg'],img:'/crepiere-agara.jpg',desc:'Crêpière ronde AGARA Finestra, avec revêtement antiadhérent et poignée noire. Diamètre de 28 cm. Deux vues du même article.',specs:'Diamètre : 28 cm\nMarque : AGARA\nRevêtement : antiadhérent',variantKind:'color',originalPrice:0};await db.batch([db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(p.id,JSON.stringify(p)),db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('agara_crepiere_28_v1','true')])}
async function addAgaraPans(db){if(db.completedMigrations.has('agara_pans_v1'))return;let config=await get(db,'config')||defaults;let cats=config.categories||[],c=cats.find(c=>c.name==='Cuisine'||c.title.toLowerCase().includes('cuisine'))||cats[0];if(!c)return;let sub=c.subs.find(s=>/po[eê]les/i.test(s))||'';let variants=[[20,1500],[24,1800],[26,1950],[28,2200]].map(([diameter,price])=>({name:diameter+' cm',price,stock:0,cost:0,originalPrice:0,color:'#333333',img:'/poele-agara-'+diameter+'.jpg'}));let p={id:'agara-poeles',name:'Poêle AGARA Finestra antiadhérente',brand:'AGARA',cat:c.name,sub,price:1500,cost:0,stock:0,visible:true,featured:true,variants,variantKind:'size',photos:[...variants.map(v=>v.img),'/poele-agara-dessous.jpg'],img:'/poeles-agara-ensemble.jpg',desc:'Poêle AGARA Finestra au revêtement antiadhérent, finition gris moucheté et poignée noire. Disponible en quatre diamètres, vendue à l’unité.',specs:'Diamètres : 20, 24, 26 ou 28 cm.\nMarque : AGARA.\nRevêtement : antiadhérent.',originalPrice:0};await db.batch([db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(p.id,JSON.stringify(p)),db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('agara_pans_v1','true')])}
async function addStorageJars(db){if(db.completedMigrations.has('storage_jars_v1'))return;let config=await get(db,'config')||defaults;let cats=config.categories||[],c=cats.find(c=>c.subs.some(x=>/bocaux|rangement/i.test(x)))||cats.find(c=>c.name==='Paniers'||c.title.toLowerCase().includes('accessoires'))||cats[0];if(!c)return;let sub=c.subs.find(x=>/bocaux|rangement/i.test(x))||'';let variants=[['Petit',1300,'petit'],['Grand',1500,'grand']].map(([name,price,file])=>({name,price,stock:0,cost:0,originalPrice:0,color:'#493323',img:'/bocal-storage-'+file+'.jpg'}));let p={id:'bocaux-my-storage',name:'Bocal My Storage brun et doré',brand:'',cat:c.name,sub,price:1300,cost:0,stock:0,visible:true,featured:true,variants,variantKind:'size',photos:variants.map(v=>v.img),img:'/bocaux-storage-ensemble.jpg',desc:'Bocal brun avec inscription dorée My Storage et fermeture à clip métallique dorée. Disponible en deux tailles, vendu à l’unité.',specs:'Deux formats : petit et grand.\nColoris : brun et doré.\nFermeture à clip.',originalPrice:0};await db.batch([db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(p.id,JSON.stringify(p)),db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('storage_jars_v1','true')])}
async function addCanisterSet(db){if(db.completedMigrations.has('canister_set_7_v1'))return;let config=await get(db,'config')||defaults;let cats=config.categories||[],c=cats.find(c=>c.subs.some(x=>/bocaux|rangement/i.test(x)))||cats.find(c=>c.name==='Paniers'||c.title.toLowerCase().includes('accessoires'))||cats[0];if(!c)return;let sub=c.subs.find(x=>/bocaux|rangement/i.test(x))||'';let p={id:'set-7-pots-bambou',name:'Set de 7 pots de rangement avec support bambou',brand:'JIAYUANBAO',cat:c.name,sub,price:6200,cost:0,stock:0,visible:true,featured:true,variants:[],variantKind:'color',photos:[],img:'/set-7-pots-bambou.jpg',desc:'Ensemble de sept pots blancs avec couvercles effet bambou et support en bambou. Trois grands pots pour le sucre, le café et le thé, et quatre petits pots pour le sel, le poivre, le basilic et les herbes. Vendu en ensemble complet.',specs:'7 pots avec couvercles et support.\nColoris : blanc et bois naturel.\nRéférence : JC8049-Y736.',originalPrice:0};await db.batch([db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(p.id,JSON.stringify(p)),db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('canister_set_7_v1','true')])}
async function addTieredBaskets(db){if(db.completedMigrations.has('tiered_baskets_v1'))return;let config=await get(db,'config')||defaults,cats=config.categories||[],c=cats.find(c=>c.name==='Paniers'||c.title.toLowerCase().includes('accessoires'))||cats[0];if(!c)return;let sub=c.subs.find(x=>/corbeille|panier|rangement/i.test(x))||'';let variants=[['2 étages','Doré',3950,true,'/corbeille-etages-doree.jpg'],['2 étages','Noir',3950,false,''],['3 étages','Doré',4500,false,''],['3 étages','Noir',4500,true,'/corbeille-etages-noire.jpg']].map(([size,colorName,price,available,img])=>({name:size+' — '+colorName,size,colorName,price,available,img,stock:0,cost:0,originalPrice:0,color:colorName==='Doré'?'#c7a13c':'#252525'}));let p={id:'corbeille-fruits-etages',name:'Corbeille à fruits à étages',brand:'',cat:c.name,sub,price:3950,cost:0,stock:0,visible:true,featured:true,variants,variantKind:'matrix',photos:['/corbeille-etages-doree.jpg','/corbeille-etages-noire.jpg'],img:'/corbeilles-etages-ensemble.jpg',desc:'Présentoir à fruits en métal ajouré et disques effet bois. Choisissez le nombre d’étages et le coloris. Les combinaisons grisées ne sont pas disponibles.',specs:'2 étages : doré.\n3 étages : noir.',originalPrice:0};await db.batch([db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(p.id,JSON.stringify(p)),db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('tiered_baskets_v1','true')])}
async function addFloralCupSet(db){if(db.completedMigrations.has('floral_cup_set_v1'))return;let config=await get(db,'config')||defaults,cats=config.categories||[],c=cats.find(c=>c.subs.some(x=>/services? à caf[eé]/i.test(x)))||cats.find(c=>/caf[eé]/i.test(c.title))||cats[0];if(!c)return;let sub=c.subs.find(x=>/services? à caf[eé]/i.test(x))||c.subs.find(x=>/tasses/i.test(x))||'';let p={id:'coffret-tasses-floral',name:'Coffret floral de tasses et soucoupes Yousra Ménage',brand:'Yousra Ménage',cat:c.name,sub,price:6500,cost:0,stock:0,visible:true,featured:true,variants:[],variantKind:'color',photos:['/coffret-tasses-floral-ferme.jpg'],img:'/coffret-tasses-floral.jpg',desc:'Coffret de tasses et soucoupes assorties, décor de roses mauves et roses avec finitions dorées. Deux formats de tasses, présentés dans une boîte cadeau fleurie. Vendu en ensemble complet.',specs:'Décor floral rose et mauve.\nFinitions dorées.\nCoffret cadeau inclus.',originalPrice:0};await db.batch([db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(p.id,JSON.stringify(p)),db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('floral_cup_set_v1','true')])}
async function fixFloralOrder(db){if(db.completedMigrations.has('floral_order_v2'))return;let row=await db.prepare("SELECT data FROM products WHERE id='coffret-tasses-floral'").first();if(!row)return;let p=JSON.parse(row.data),next={...p,img:'/coffret-tasses-floral-ferme.jpg',photos:['/coffret-tasses-floral.jpg',...(p.photos||[]).filter(x=>!['/coffret-tasses-floral.jpg','/coffret-tasses-floral-ferme.jpg'].includes(x))]};let r=await db.prepare("UPDATE products SET data=? WHERE id='coffret-tasses-floral' AND data=?").bind(JSON.stringify(next),row.data).run();if(r.meta.changes)await db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('floral_order_v2','true').run()}
async function addThermosDuos(db){if(db.completedMigrations.has('thermos_duos_v1'))return;let config=await get(db,'config')||defaults,cats=config.categories||[],c=cats.find(c=>c.subs.some(x=>/thermos|isotherme/i.test(x)))||cats.find(c=>/caf[eé]|th[eé]/i.test(c.title))||cats[0];if(!c)return;let sub=c.subs.find(x=>/thermos|isotherme/i.test(x))||'';let rows=[['duo-thermos-dore','Duo de thermos doré et rose marbré',7800,'Doré et rose marbré'],['duo-thermos-argente','Duo de thermos argenté et vert',7200,'Argenté et vert foncé']].map(([id,name,price,color])=>({id,name,price,brand:'',cat:c.name,sub,cost:0,stock:0,visible:true,featured:true,variants:[],variantKind:'color',photos:[],img:'/'+id+'.jpg',desc:'Ensemble de deux thermos assortis, petit et grand format, avec finition brillante et poignées décoratives. Vendu en duo.',specs:'2 thermos assortis.\nColoris : '+color+'.\nCapacités à confirmer.',originalPrice:0}));await db.batch([...rows.map(p=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(p.id,JSON.stringify(p))),db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('thermos_duos_v1','true')])}
async function addSenstanPans(db){if(db.completedMigrations.has('senstan_pans_v1'))return;let config=await get(db,'config')||defaults,cats=config.categories||[],c=cats.find(c=>c.subs.some(x=>/casseroles/i.test(x)))||cats.find(c=>/cuisine/i.test(c.title))||cats[0];if(!c)return;let sub=c.subs.find(s=>/casseroles/i.test(s))||'';let variants=[[16,1800],[18,2100],[20,2350]].map(([d,price])=>({name:d+' cm',price,stock:0,cost:0,originalPrice:0,available:true,color:'#a3444b',img:'/senstan-'+d+'.jpg'}));let p={id:'casserole-senstan-rouge',name:'Casserole Senstan rouge effet nid d’abeille',brand:'Senstan',cat:c.name,sub,price:1800,cost:0,stock:0,visible:true,featured:true,variants,variantKind:'size',photos:variants.map(v=>v.img),img:'/senstan-ensemble.jpg',desc:'Casserole rouge à extérieur strié, intérieur noir à motif nid d’abeille et poignée noire. Disponible en trois diamètres, vendue à l’unité.',specs:'Diamètres : 16, 18 et 20 cm.\nMarque : Senstan.\nColoris : rouge et noir.',originalPrice:0};await db.batch([db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(p.id,JSON.stringify(p)),db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('senstan_pans_v1','true')])}
async function removeSenstanBottomPhoto(db){if(db.completedMigrations.has('senstan_bottom_removed_v2'))return;let row=await db.prepare("SELECT data FROM products WHERE id='casserole-senstan-rouge'").first();if(!row)return;let p=JSON.parse(row.data),next={...p,photos:(p.photos||[]).filter(x=>x!='/senstan-dessous.jpg')};let r=await db.prepare("UPDATE products SET data=? WHERE id='casserole-senstan-rouge' AND data=?").bind(JSON.stringify(next),row.data).run();if(r.meta.changes)await db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('senstan_bottom_removed_v2','true').run()}
async function addThermosInterior(db){if(db.completedMigrations.has('thermos_interior_v1'))return;let rows=(await db.prepare("SELECT id,data FROM products WHERE id IN ('duo-thermos-dore','duo-thermos-argente')").all()).results;if(!rows.length)return;let updates=rows.map(row=>{let p=JSON.parse(row.data),next={...p,photos:[...new Set([...(p.photos||[]),'/thermos-interieur.jpg'])]};return db.prepare('UPDATE products SET data=? WHERE id=? AND data=?').bind(JSON.stringify(next),row.id,row.data)});let r=await db.batch(updates);if(r.every(x=>x.meta.changes))await db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('thermos_interior_v1','true').run()}
async function fixSilverThermosInterior(db){if(db.completedMigrations.has('silver_thermos_interior_v2'))return;let row=await db.prepare("SELECT data FROM products WHERE id='duo-thermos-argente'").first();if(!row)return;let p=JSON.parse(row.data),next={...p,photos:[...new Set((p.photos||[]).map(x=>x==='/thermos-interieur.jpg'?'/thermos-interieur-argente.jpg':x))]};if(!next.photos.includes('/thermos-interieur-argente.jpg'))next.photos.push('/thermos-interieur-argente.jpg');let r=await db.prepare("UPDATE products SET data=? WHERE id='duo-thermos-argente' AND data=?").bind(JSON.stringify(next),row.data).run();if(r.meta.changes)await db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('silver_thermos_interior_v2','true').run()}
async function addAgaraSaucepans(db){if(db.completedMigrations.has('agara_saucepans_v1'))return;let config=await get(db,'config')||defaults,cats=config.categories||[],c=cats.find(c=>c.subs.some(x=>/casseroles/i.test(x)))||cats.find(c=>/cuisine/i.test(c.title))||cats[0];if(!c)return;let sub=c.subs.find(s=>/casseroles/i.test(s))||'';let variants=[[16,1400],[18,1900]].map(([d,price])=>({name:d+' cm',price,stock:0,cost:0,originalPrice:0,available:true,color:'#555555',img:'/casserole-agara-'+d+'.jpg'}));let p={id:'casseroles-agara-grises',name:'Casserole AGARA Finestra gris moucheté',brand:'AGARA',cat:c.name,sub,price:1400,cost:0,stock:0,visible:true,featured:true,variants,variantKind:'size',photos:[...variants.map(v=>v.img),'/casserole-agara-dessous.jpg'],img:'/casseroles-agara-ensemble.jpg',desc:'Casserole AGARA Finestra profonde, finition gris moucheté et poignée noire. Disponible en deux diamètres, vendue à l’unité.',specs:'Diamètres : 16 ou 18 cm.\nMarque : AGARA.\nColoris : gris moucheté.',originalPrice:0};await db.batch([db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(p.id,JSON.stringify(p)),db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('agara_saucepans_v1','true')])}
// Reorganize the live collections once, retaining all products and custom subcategory names.
async function reorganizeCollections(db){if(db.completedMigrations.has('collections_vertical_v1'))return;let config=await get(db,'config')||defaults,old=config.categories||[],norm=x=>String(x||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
let cats=[
{name:'Vaisselle',title:'Vaisselle',subs:['Accessoires de table','Assiettes et bols','Carafes, bouteilles et brocs','Carafes isolantes (thermos)','Centre de table','Coupes à glace et dessert','Coupelles et verrines','Couverts et ménagères','Cristal','Cuivre','Mugs et tasses','Services à café et thé','Services à eau','Services à gâteau','Services de table','Tasses et soucoupes','Théières','Verres']},
{name:'Ustensiles de cuisine',title:'Ustensiles de cuisine',subs:['Bols à mixer et verres mesureurs','Cafetières','Couteaux de cuisine','Matériel de pâtisserie','Balances et minuteurs de cuisine','Passoires','Planches à découper','Ustensiles']},
{name:'Cuisson',title:'Cuisson',subs:['Casseroles','Cocottes','Couscoussiers','Couvercles et paniers vapeur','Faitouts et marmites','Moules','Plats à four','Plaques de cuisson','Poêles','Terre cuite']},
{name:'Rangement de cuisine',title:'Rangement de cuisine',subs:['Bocaux et pots','Boîtes à pain','Boîtes de conservation','Égouttoirs','Plateaux','Paniers et corbeilles','Porte-tasses']},
{name:'Maison',title:'Maison',subs:['Accessoires de salle de bain','Bougies et porte-bougies','Décoration murale','Miroirs','Objets décoratifs','Lampes de table et lampadaires','Poubelles','Tapis','Vases']}];
let groupFor=(cat,sub='')=>{let x=norm(cat+' '+sub);if(/machine|electromenager|air fryer|aspirateur/.test(x))return 'Ustensiles de cuisine';if(/casserol|poele|marmite|cuisson|cocotte|couscoussier|faitout|plat.*four|moule|terre cuite/.test(x))return 'Cuisson';if(/rangement|panier|corbeille|bocal|bocaux|boite|egouttoir|plateau|porte.tasse|storage|accessoires$/.test(x))return 'Rangement de cuisine';if(/maison|salle de bain|bougie|miroir|lampe|tapis|vase|deco/.test(x))return 'Maison';if(/ustensile|couteau|passoire|planche|patisserie|balance/.test(x))return 'Ustensiles de cuisine';if(/cafe|the|vaisselle|table|tasse|verre|thermos|assiette|couvert/.test(x))return 'Vaisselle';if(/cuisine/.test(x))return 'Cuisson';return 'Maison'};
let alias=(s)=>{let x=norm(s);if(/thermos|isotherme/.test(x))return 'Carafes isolantes (thermos)';if(/services? a cafe|cafe et the/.test(x))return 'Services à café et thé';if(/services? (de|a) table/.test(x))return 'Services de table';if(/tasses? et verres/.test(x))return 'Mugs et tasses';if(/verres? et couverts|verres? & couverts/.test(x))return 'Couverts et ménagères';if(/assiettes? ?(&|et) bols/.test(x))return 'Assiettes et bols';if(/marmites?/.test(x))return 'Faitouts et marmites';if(/boites? a pain/.test(x))return 'Boîtes à pain';if(/bocaux|pots|rangement/.test(x))return 'Bocaux et pots';if(/panier|corbeille/.test(x))return 'Paniers et corbeilles';return s};
let addSub=(group,sub)=>{if(!sub)return '';let c=cats.find(x=>x.name===group),v=c.subs.find(x=>norm(x)===norm(sub));if(v)return v;c.subs.push(sub);return sub};
for(let c of old){let g=groupFor(c.title||c.name);let target=cats.find(x=>x.name===g);if(c.image&&!target.image)target.image=c.image;for(let sub of c.subs||[]){if(/machine|electromenager|air fryer|aspirateur|blender|robot|grill|pet(r|rin)|fer a repasser/.test(norm(sub)))continue;addSub(groupFor(c.title||c.name,sub),alias(sub))}}
let mapped=(p)=>{let x=norm(p.name),group,sub;if(/thermos/.test(x)){group='Vaisselle';sub='Carafes isolantes (thermos)'}else if(/porte.tasse/.test(x)){group='Rangement de cuisine';sub='Porte-tasses'}else if(/coffret.*tasses|service.*cafe/.test(x)){group='Vaisselle';sub='Services à café et thé'}else if(/casserole/.test(x)){group='Cuisson';sub='Casseroles'}else if(/poele|crepiere/.test(x)){group='Cuisson';sub='Poêles'}else if(/boite.*pain/.test(x)){group='Rangement de cuisine';sub='Boîtes à pain'}else if(/corbeille|panier/.test(x)){group='Rangement de cuisine';sub='Paniers et corbeilles'}else if(/bocal|bocaux|pots de rangement/.test(x)){group='Rangement de cuisine';sub='Bocaux et pots'}else{let oldCat=old.find(c=>c.name===p.cat);group=groupFor(oldCat?.title||p.cat,p.sub);sub=alias(p.sub)}return {...p,cat:group,sub:addSub(group,sub)}};
let rows=(await db.prepare('SELECT id,data FROM products').all()).results,updates=rows.map(row=>{let p=JSON.parse(row.data),next=mapped(p);return db.prepare('UPDATE products SET data=? WHERE id=?').bind(JSON.stringify(next),row.id)});let catMap=value=>value?groupFor(old.find(c=>c.name===value)?.title||value):'';let next={...config,categories:cats};if(next.advert)next.advert={...next.advert,category:catMap(next.advert.category)};if(Array.isArray(next.adverts))next.adverts=next.adverts.map(a=>({...a,category:catMap(a.category)}));if(next.appearance)next.appearance={...next.appearance,menuMode:'click',sections:(next.appearance.sections||[]).map(a=>({...a,category:catMap(a.category)}))};
await db.batch([...updates,db.prepare('INSERT INTO settings VALUES (?,?) ON CONFLICT(id) DO UPDATE SET data=excluded.data').bind('config',JSON.stringify(next)),db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('collections_vertical_v1','true')])}
async function installCategoryPhotos(db){if(db.completedMigrations.has('category_visuals_v4'))return;let c=await get(db,'config')||defaults;let photos={'Vaisselle':'/cebo-stock-vaisselle.jpg','Ustensiles de cuisine':'/cebo-stock-ustensiles.jpg','Cuisson':'/cebo-stock-cuisson.jpg','Rangement de cuisine':'/cebo-stock-rangement.jpg','Maison':'/cebo-stock-maison.jpg'};let next={...c,categoryTileSize:Math.max(245,Number(c.categoryTileSize)||0),categories:c.categories.map(x=>({...x,image:photos[x.name]||x.image||'/hero.jpg'}))};let slides=Array.isArray(c.adverts)?structuredClone(c.adverts):c.advert?[structuredClone(c.advert)]:[];let i=slides.findIndex(a=>a.enabled);let update={enabled:true,eyebrow:'CÉBO · MAISON & TABLE',title:'L’art de vivre, au quotidien.',subtitle:'Des essentiels choisis pour une maison qui vous ressemble.',image:'/cebo-stock-hero.jpg',button:'Découvrir les collections',category:'',animate:true};if(i<0)slides.unshift(update);else slides[i]={...slides[i],...update};next.adverts=slides;next.advert=slides[0];await db.batch([db.prepare('INSERT INTO settings VALUES (?,?) ON CONFLICT(id) DO UPDATE SET data=excluded.data').bind('config',JSON.stringify(next)),db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('category_visuals_v4','true')])}
async function clearEstimatedPrices(db){if(db.completedMigrations.has('confirmed_prices_v1'))return;let rows=(await db.prepare('SELECT id,data FROM products').all()).results;let estimated=new Set(['11','13','14','agara-crepiere-28','agara-poeles','coffret-tasses-floral','duo-thermos-dore','duo-thermos-argente']);let updates=[];for(let row of rows){if(!estimated.has(row.id))continue;let p=JSON.parse(row.data);p.price=null;p.originalPrice=0;p.variants=(p.variants||[]).map(v=>({...v,price:null,originalPrice:0}));updates.push(db.prepare('UPDATE products SET data=? WHERE id=? AND data=?').bind(JSON.stringify(p),row.id,row.data))}await db.batch([...updates,db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('confirmed_prices_v1','true')])}
async function addSenstanPackaging(db){if(db.completedMigrations.has('senstan_packaging_v1'))return;let row=await db.prepare("SELECT data FROM products WHERE id='casserole-senstan-rouge'").first();if(!row)return;let p=JSON.parse(row.data);let next={...p,photos:[...new Set([...(p.photos||[]),'/senstan-emballage-detail-20.jpg','/senstan-emballage-vue-16.jpg','/senstan-emballage-vue-20.jpg','/senstan-emballage-ensemble.jpg'])]};let r=await db.prepare("UPDATE products SET data=? WHERE id='casserole-senstan-rouge' AND data=?").bind(JSON.stringify(next),row.data).run();if(r.meta.changes)await db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('senstan_packaging_v1','true').run()}
async function removeRawSenstanPackaging(db){if(db.completedMigrations.has('senstan_packaging_white_v2'))return;let row=await db.prepare("SELECT data FROM products WHERE id='casserole-senstan-rouge'").first();if(!row)return;let p=JSON.parse(row.data),next={...p,photos:(p.photos||[]).filter(x=>!x.startsWith('/senstan-emballage-'))};let r=await db.prepare("UPDATE products SET data=? WHERE id='casserole-senstan-rouge' AND data=?").bind(JSON.stringify(next),row.data).run();if(r.meta.changes)await db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('senstan_packaging_white_v2','true').run()}
async function addBysCafetiere(db){if(db.completedMigrations.has('bys_cafetiere_3_v1'))return;let config=await get(db,'config')||defaults,c=config.categories.find(x=>x.name==='Ustensiles de cuisine')||config.categories.find(x=>x.subs.some(s=>/cafeti[eè]res/i.test(s)))||config.categories[0];if(!c)return;let sub=c.subs.find(x=>/cafeti[eè]res/i.test(x))||'';let variants=[['Crème','#e8dfc9','creme'],['Noir et argenté','#242424','noir-argent'],['Crème et noir','#8f8270','creme-noir']].map(([colorName,color,file])=>({name:'3 tasses — '+colorName,size:'3 tasses',colorName,color,img:'/cafetiere-bys-3-'+file+'.jpg',available:true,price:1750,stock:0,cost:0,originalPrice:0}));let p={id:'cafetiere-bys',name:'Cafetière italienne BYS Cafeteria',brand:'BYS Cafeteria',cat:c.name,sub,price:1750,cost:0,stock:0,visible:true,featured:true,variantKind:'matrix',variants,photos:variants.map(v=>v.img),img:'/cafetiere-bys-3-ensemble.jpg',desc:'Cafetière italienne BYS Cafeteria, contenance 3 tasses. Trois finitions au choix : crème avec détails effet bois, noir et argenté, ou crème et noir avec détails effet bois. Vendue à l’unité.',specs:'Contenance : 3 tasses.\n3 coloris au choix.\nMarque : BYS Cafeteria.\nVendue à l’unité.',originalPrice:0};await db.batch([db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(p.id,JSON.stringify(p)),db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('bys_cafetiere_3_v1','true')])}
async function addFourCoffeeMakers(db){if(db.completedMigrations.has('four_cafetiere_models_v1'))return;let config=await get(db,'config')||defaults,c=config.categories.find(x=>x.name==='Ustensiles de cuisine')||config.categories.find(x=>x.subs.some(s=>/cafeti[eè]res/i.test(s)))||config.categories[0];if(!c)return;let sub=c.subs.find(x=>/cafeti[eè]res/i.test(x))||'';let v=(prefix,capacity,price)=>({name:capacity+' tasses',size:capacity+' tasses',price,stock:0,cost:0,available:true,color:'#888888',originalPrice:0,img:'/cafetiere-'+prefix+'-'+capacity+'.jpg'});let base={cat:c.name,sub,cost:0,stock:0,visible:true,featured:true,originalPrice:0,brand:'',variants:[],variantKind:'color'};let ps=[
{...base,id:'cafetiere-italienne-classique',name:'Cafetière italienne argentée classique',price:2100,img:'/cafetiere-classique-ensemble.jpg',variantKind:'size',variants:[v('classique',3,2100),v('classique',6,2850)],photos:['/cafetiere-classique-3.jpg','/cafetiere-classique-6.jpg'],desc:'Cafetière italienne octogonale, finition argentée et poignée noire. Deux contenances au choix, vendue à l’unité.',specs:'Contenance : 3 ou 6 tasses.\nFinition argentée.\nPoignée noire.'},
{...base,id:'cafetiere-moka-express-6',name:'Cafetière aluminium Moka Express — 6 tasses',price:1600,img:'/cafetiere-moka-6.jpg',photos:[],desc:'Cafetière de type moka en aluminium, finition argentée et poignée noire.',specs:'Contenance : 6 tasses.\nMatière : aluminium.\nVendue à l’unité.'},
{...base,id:'cafetiere-fleurie-rose',name:'Cafetière italienne fleurie rose',price:2800,img:'/cafetiere-fleurie-ensemble.jpg',variantKind:'size',variants:[v('fleurie',3,2800),v('fleurie',6,3200)],photos:['/cafetiere-fleurie-3.jpg','/cafetiere-fleurie-6.jpg'],desc:'Cafetière italienne à motifs floraux sur fond rose poudré et poignée effet bois. Deux contenances au choix, vendue à l’unité.',specs:'Contenance : 3 ou 6 tasses.\nMotif floral rose.\nDétails effet bois.'},
{...base,id:'cafetiere-mahbouba-2',name:'Cafetière Mahbouba Caffettiera — 2 tasses',brand:'Mahbouba',price:2950,img:'/cafetiere-mahbouba-2.jpg',photos:['/cafetiere-mahbouba-boite.jpg'],desc:'Cafetière argentée à poignée noire, présentée dans son emballage Mahbouba Caffettiera.',specs:'Contenance : 2 tasses.\nMarque : Mahbouba.\nEmballage d’origine.'}];await db.batch([...ps.map(p=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(p.id,JSON.stringify(p))),db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('four_cafetiere_models_v1','true')])}
async function addThreeCoffeeMakers(db){if(db.completedMigrations.has('three_cafetiere_models_v1'))return;let config=await get(db,'config')||defaults,c=config.categories.find(x=>x.name==='Ustensiles de cuisine')||config.categories.find(x=>x.subs.some(s=>/cafeti[eè]res/i.test(s)))||config.categories[0];if(!c)return;let sub=c.subs.find(x=>/cafeti[eè]res/i.test(x))||'';let v=(prefix,capacity,price)=>({name:capacity+' tasses',size:capacity+' tasses',price,stock:0,cost:0,available:true,color:'#888888',originalPrice:0,img:'/cafetiere-'+prefix+'-'+capacity+'.jpg'});let base={cat:c.name,sub,cost:0,stock:0,visible:true,featured:true,originalPrice:0,brand:'',variants:[],variantKind:'color'};let ps=[
{...base,id:'cafetiere-bbf-poignee-noire',name:'Cafetière BBF argentée à poignée noire',brand:'BBF',price:1800,img:'/cafetiere-bbf-noire-ensemble.jpg',variantKind:'size',variants:[v('bbf-noire',2,1800),v('bbf-noire',4,2200),v('bbf-noire',6,2500)],photos:['/cafetiere-bbf-noire-2.jpg','/cafetiere-bbf-noire-4.jpg','/cafetiere-bbf-noire-6.jpg','/cafetiere-bbf-noire-detail.jpg'],desc:'Cafetière argentée à poignée noire et couvercle à languette. Trois contenances au choix, vendue à l’unité.',specs:'Contenance : 2, 4 ou 6 tasses.'},
{...base,id:'cafetiere-bbf-bouton-rond',name:'Cafetière BBF à bouton rond — 2 tasses',brand:'BBF',price:1800,img:'/cafetiere-bbf-bouton-rond.jpg',photos:[],desc:'Cafetière argentée avec poignée noire et bouton rond sur le couvercle.',specs:'Contenance : 2 tasses.'},
{...base,id:'cafetiere-argentee-poignee-bois',name:'Cafetière argentée à poignée effet bois',price:4800,img:'/cafetiere-poignee-bois-ensemble.jpg',variantKind:'size',variants:[v('poignee-bois',4,4800),v('poignee-bois',6,5400),v('poignee-bois',9,6200)],photos:['/cafetiere-poignee-bois-4.jpg','/cafetiere-poignee-bois-6.jpg','/cafetiere-poignee-bois-9.jpg'],desc:'Cafetière argentée à bande diagonale et poignée effet bois. Trois contenances au choix, vendue à l’unité.',specs:'Contenance : 4, 6 ou 9 tasses.'}];await db.batch([...ps.map(p=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(p.id,JSON.stringify(p))),db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('three_cafetiere_models_v1','true')])}
async function addGatCoffeeMakers(db){if(db.completedMigrations.has('gat_cafetiere_models_v1'))return;let config=await get(db,'config')||defaults,c=config.categories.find(x=>x.name==='Ustensiles de cuisine')||config.categories.find(x=>x.subs.some(s=>/cafeti[eè]res/i.test(s)))||config.categories[0];if(!c)return;let sub=c.subs.find(x=>/cafeti[eè]res/i.test(x))||'';let v=(prefix,capacity,price)=>({name:capacity+' tasses',size:capacity+' tasses',price,stock:0,cost:0,available:true,color:'#888888',originalPrice:0,img:'/cafetiere-'+prefix+'-'+capacity+'.jpg'});let base={cat:c.name,sub,cost:0,stock:0,visible:true,featured:true,originalPrice:0,brand:'',variants:[],variantKind:'color'};let ps=[
{...base,id:'cafetiere-gat-italienne',name:'Cafetière italienne GAT',brand:'GAT',price:2300,img:'/cafetiere-gat-ensemble.jpg',variantKind:'size',variants:[v('gat',2,2300),v('gat',3,2800),v('gat',6,3500),v('gat',12,6500),v('gat',14,7200)],photos:['/cafetiere-gat-2.jpg','/cafetiere-gat-3.jpg','/cafetiere-gat-6.jpg','/cafetiere-gat-12.jpg','/cafetiere-gat-14.jpg','/cafetiere-gat-detail.jpg'],desc:'Cafetière italienne octogonale à poignée noire et finition argentée. Le modèle 12 tasses possède une base noire. Vendue à l’unité.',specs:'Contenance : 2, 3, 6, 12 ou 14 tasses.'},
{...base,id:'cafetiere-argentee-languette-4',name:'Cafetière argentée à languette — 4 tasses',price:2200,img:'/cafetiere-argentee-languette-4.jpg',photos:[],desc:'Cafetière argentée à poignée noire et couvercle à languette.',specs:'Contenance : 4 tasses.'}];await db.batch([...ps.map(p=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(p.id,JSON.stringify(p))),db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('gat_cafetiere_models_v1','true')])}
async function addLemonSpoons(db){if(db.completedMigrations.has('lemon_spoons_v1'))return;let config=await get(db,'config')||defaults,c=config.categories.find(x=>x.subs.includes('Couverts et ménagères'));if(!c)return;let p={id:'cuilleres-citron-6',name:'Cuillères décor citron — lot de 6',brand:'Top Choice',cat:c.name,sub:'Couverts et ménagères',price:500,cost:0,stock:0,visible:true,featured:true,originalPrice:0,variantKind:'color',variants:[],img:'/cuillere-citron.jpg',photos:['/cuilleres-citron-emballage.jpg'],desc:'Lot de six cuillères en acier inoxydable, ornées d’un citron jaune et de feuilles vertes. Prix pour le paquet complet.',specs:'Quantité : 6 pièces. Matière des cuillères : acier inoxydable.'};await db.batch([db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(p.id,JSON.stringify(p)),db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('lemon_spoons_v1','true')])}
async function migratePagination(db){if(db.completedMigrations.has('catalogue_pagination_v2'))return;let config=await get(db,'config')||defaults;await db.batch([db.prepare('UPDATE settings SET data=? WHERE id=?').bind(JSON.stringify({...config,cataloguePageSize:20,cataloguePaginationMode:'size',catalogueTargetPages:2}),'config'),db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('catalogue_pagination_v2','true')])}
async function updateCategoryStudioPhotos(db){if(db.completedMigrations.has('category_studio_v1'))return;let c=await get(db,'config')||defaults,photos={'Vaisselle':'vaisselle','Ustensiles de cuisine':'ustensiles','Cuisson':'cuisson','Rangement de cuisine':'rangement','Maison':'maison'};let next={...c,categories:c.categories.map(x=>photos[x.name]?{...x,image:'/cebo-studio-'+photos[x.name]+'.jpg'}:x)};await db.batch([db.prepare('UPDATE settings SET data=? WHERE id=?').bind(JSON.stringify(next),'config'),db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('category_studio_v1','true')])}
async function fixGlassCoffeePhotos(db){if(db.completedMigrations.has('glass_coffee_photos_v1'))return;let id='cafetiere-argentee-poignee-bois',row=await db.prepare('SELECT data FROM products WHERE id=?').bind(id).first();if(row){let p=JSON.parse(row.data),replace=im=>typeof im==='string'?im.replace('/cafetiere-poignee-bois-','/cafetiere-verre-bois-'):im;p.img=replace(p.img);p.photos=(p.photos||[]).map(replace);p.variants=(p.variants||[]).map(v=>({...v,img:replace(v.img)}));await db.batch([db.prepare('UPDATE products SET data=? WHERE id=?').bind(JSON.stringify(p),id),db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('glass_coffee_photos_v1','true')])}}

async function activateEcomRates(db){
 const marker='ecom_oran_supplied_rates_v2';
 if(db.completedMigrations.has(marker))return;
 const config=await get(db,'config')||defaults;
 const normalize=name=>String(name||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’']/g,'').trim();
 const delays=new Map((config.delivery||[]).map(row=>[normalize(row.wilaya),row.delai]));
 const delivery=[
  ["Adrar",1300,900],
  ["Chlef",700,450],
  ["Laghouat",900,600],
  ["Oum El Bouaghi",800,450],
  ["Batna",800,450],
  ["Béjaïa",800,450],
  ["Biskra",900,600],
  ["Béchar",1000,700],
  ["Blida",650,450],
  ["Bouira",750,450],
  ["Tamanrasset",1550,1100],
  ["Tébessa",850,450],
  ["Tlemcen",650,450],
  ["Tiaret",750,450],
  ["Tizi Ouzou",750,450],
  ["Alger",600,400],
  ["Djelfa",900,600],
  ["Jijel",800,450],
  ["Sétif",800,450],
  ["Saïda",750,450],
  ["Skikda",800,450],
  ["Sidi Bel Abbès",650,450],
  ["Annaba",800,450],
  ["Guelma",850,450],
  ["Constantine",800,450],
  ["Médéa",700,450],
  ["Mostaganem",650,450],
  ["M'Sila",900,550],
  ["Mascara",650,450],
  ["Ouargla",950,650],
  ["Oran",400,300],
  ["El Bayadh",1000,700],
  ["Illizi",1550,1100],
  ["Bordj Bou Arreridj",800,450],
  ["Boumerdès",750,450],
  ["El Tarf",850,450],
  ["Tindouf",1300,800],
  ["Tissemsilt",750,450],
  ["El Oued",950,650],
  ["Khenchela",800,500],
  ["Souk Ahras",800,500],
  ["Tipaza",750,450],
  ["Mila",800,450],
  ["Aïn Defla",750,450],
  ["Naâma",1000,600],
  ["Aïn Témouchent",650,450],
  ["Ghardaïa",950,600],
  ["Relizane",700,450],
  ["Timimoun",1400,800],
  ["Ouled Djellal",950,600],
  ["Béni Abbès",1100,850],
  ["In Salah",1500,1000],
  ["Touggourt",950,650],
  ["Djanet",2200,1550],
  ["El M’Ghair",950,650],
  ["El Meniaa",950,550]
 ].map(([wilaya,domicile,bureau])=>({wilaya,domicile,bureau,delai:delays.get(normalize(wilaya))||''}));
 await db.batch([
  db.prepare('UPDATE settings SET data=? WHERE id=?').bind(JSON.stringify({...config,delivery}),'config'),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function provisionalStock(db){if(db.completedMigrations.has('provisional_stock_cebo002_v1'))return;let ps=await products(db),changes=[];for(let p of ps){if(!p.visible)continue;let changed=false;if(!(p.stock>0)){p.stock=100;changed=true}for(let v of p.variants||[]){if(v.available===false){v.available=true;changed=true}if(!(v.stock>0)){v.stock=100;changed=true}}if(changed)changes.push(db.prepare('UPDATE products SET data=? WHERE id=?').bind(JSON.stringify(p),p.id))}await db.batch([...changes,db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('provisional_stock_cebo002_v1','true')])}
async function addMagefesaInoxtar(db){
 if(db.completedMigrations.has('magefesa_inoxtar_bombeada_v1'))return;
 let config=await get(db,'config')||defaults,c=config.categories.find(x=>x.name==='Cuisson');if(!c)return;
 let sub=c.subs.find(x=>/cocottes.minute/i.test(x))||'Cocottes-minute';
 let variants=[[6,16000],[8,17000],[10,18500]].map(([capacity,price])=>({name:capacity+' L',size:capacity+' L',price,stock:100,cost:0,available:true,color:'#b6b6b6',originalPrice:0,img:'/magefesa-inoxtar-'+capacity+'.jpg'}));
 let p={id:'magefesa-inoxtar-bombeada',name:'Cocotte-minute Magefesa Inoxtar Bombeada',brand:'Magefesa',cat:c.name,sub,price:16000,cost:0,stock:100,visible:true,featured:true,originalPrice:0,variantKind:'size',variants,img:'/magefesa-inoxtar-6.jpg',photos:[...variants.map(v=>v.img),'/magefesa-inoxtar-couvercle.jpg','/magefesa-inoxtar-detail.jpg'],desc:'Cocotte-minute Magefesa Inoxtar Bombeada en acier inoxydable, au corps bombé et aux poignées noires. Couvercle à fermeture par étrier. Trois contenances au choix, vendue à l’unité.',specs:'Marque : Magefesa.\nModèle : Inoxtar Bombeada.\nMatière : acier inoxydable.\nContenances : 6, 8 ou 10 L.'};
 let ops=[db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(p.id,JSON.stringify(p))];
 if(!c.subs.includes(sub)){let next={...config,categories:config.categories.map(x=>x.name===c.name?{...x,subs:[...x.subs,sub]}:x)};ops.push(db.prepare('UPDATE settings SET data=? WHERE id=?').bind(JSON.stringify(next),'config'))}
 await db.batch([...ops,db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('magefesa_inoxtar_bombeada_v1','true')]);
}
async function magefesaStudioPhotos(db){
 if(db.completedMigrations.has('magefesa_studio_photos_v1'))return;
 const id='magefesa-inoxtar-bombeada',row=await db.prepare('SELECT data FROM products WHERE id=?').bind(id).first();if(!row)return;
 const p=JSON.parse(row.data),imageFor=n=>'/magefesa-inoxtar-studio-'+n+'.jpg';
 p.img=imageFor('ensemble');p.photos=[imageFor(6),imageFor(8),imageFor(10),'/magefesa-inoxtar-couvercle.jpg','/magefesa-inoxtar-detail.jpg'];
 p.variants=(p.variants||[]).map(v=>{let n=String(v.name).match(/^(6|8|10) L$/);return n?{...v,img:imageFor(n[1])}:v});
 await db.batch([db.prepare('UPDATE products SET data=? WHERE id=?').bind(JSON.stringify(p),id),db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('magefesa_studio_photos_v1','true')]);
}
async function magefesaLabelPhotos(db){
 if(db.completedMigrations.has('magefesa_label_photos_v1'))return;
 const id='magefesa-inoxtar-bombeada',row=await db.prepare('SELECT data FROM products WHERE id=?').bind(id).first();if(!row)return;
 const p=JSON.parse(row.data),imageFor=n=>'/magefesa-inoxtar-label-'+n+'.jpg';
 p.img=imageFor('ensemble');p.photos=[6,8,10,'couvercle','detail'].map(imageFor);
 p.variants=(p.variants||[]).map(v=>{let n=String(v.name).match(/^(6|8|10) L$/);return n?{...v,img:imageFor(n[1])}:v});
 await db.batch([db.prepare('UPDATE products SET data=? WHERE id=?').bind(JSON.stringify(p),id),db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('magefesa_label_photos_v1','true')]);
}
async function magefesaFlatPhotos(db){
 if(db.completedMigrations.has('magefesa_flat_photos_v1'))return;
 const id='magefesa-inoxtar-bombeada',row=await db.prepare('SELECT data FROM products WHERE id=?').bind(id).first();if(!row)return;
 const p=JSON.parse(row.data),imageFor=n=>'/magefesa-inoxtar-flat-'+n+'.jpg';
 p.img=imageFor('ensemble');p.photos=[6,8,10].map(imageFor).concat('/magefesa-inoxtar-label-detail.jpg');
 p.variants=(p.variants||[]).map(v=>{let n=String(v.name).match(/^(6|8|10) L$/);return n?{...v,img:imageFor(n[1])}:v});
 await db.batch([db.prepare('UPDATE products SET data=? WHERE id=?').bind(JSON.stringify(p),id),db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('magefesa_flat_photos_v1','true')]);
}
async function selectHoverProducts(db){
 if(db.completedMigrations.has('select_hover_products_v1'))return;
 const allowed=new Set(['agara-crepiere-28','coffret-tasses-floral']);
 const rows=(await db.prepare('SELECT id,data FROM products').all()).results;
 let ops=rows.map(row=>{let p=JSON.parse(row.data);p.hoverPhoto=allowed.has(p.id)?'auto':'none';return db.prepare('UPDATE products SET data=? WHERE id=? AND data=?').bind(JSON.stringify(p),row.id,row.data)});
 await db.batch([...ops,db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('select_hover_products_v1','true')]);
}
async function addThreeCookwareProducts(db){
 if(db.completedMigrations.has('three_cookware_cebo002_v1'))return;
 const config=await get(db,'config')||defaults,c=config.categories.find(x=>x.name==='Cuisson');if(!c)return;
 const base={cat:c.name,brand:'',cost:0,stock:100,visible:true,featured:true,originalPrice:0,hoverPhoto:'none',variantKind:'size'};
 const make=(prefix,prices)=>prices.map(([n,price])=>({name:n+' cm',size:n+' cm',price,stock:100,cost:0,available:true,color:'#b6b6b6',originalPrice:0,img:'/'+prefix+'-'+n+'.jpg'}));
 const a=make('faitout',[[22,4200],[24,4900],[26,5200]]);
 const b=make('couscoussier',[[22,8500],[24,9500],[26,10500]]);
 const ps=[
 {...base,id:'faitout-inox-brillant',name:'Faitout inox brillant à couvercle en verre',sub:'Faitouts et marmites',price:4200,img:'/faitout-ensemble.jpg',photos:a.map(v=>v.img),variants:a,desc:'Faitout en inox brillant, avec couvercle en verre bordé de noir et deux poignées argentées avec inserts noirs. Trois diamètres au choix, vendu à l’unité.',specs:'Diamètres : 22, 24 ou 26 cm.\nMatière : inox.\nCouvercle : verre.'},
 {...base,id:'couscoussier-inox-argente',name:'Couscoussier inox argenté à couvercle en verre',sub:'Couscoussiers',price:8500,img:'/couscoussier-ensemble.jpg',photos:[...b.map(v=>v.img),'/couscoussier-detail.jpg'],variants:b,desc:'Couscoussier en inox brillant composé d’une marmite, d’un panier vapeur perforé et d’un couvercle en verre à bord noir. Poignées argentées avec inserts noirs. Trois diamètres au choix.',specs:'Diamètres : 22, 24 ou 26 cm.\nComposition : marmite, panier vapeur et couvercle.'},
 {...base,id:'couscoussier-ms-noir-dore',name:'Couscoussier MS noir et doré 6 L',brand:'Ménage et Style',sub:'Couscoussiers',price:12500,img:'/couscoussier-noir.jpg',photos:['/couscoussier-noir-interieur.jpg'],variants:[],desc:'Couscoussier à finition extérieure noire et poignées dorées, panier vapeur métallique perforé et couvercle en verre bordé de doré.',specs:'Capacité : 6 L.\nColoris : noir et doré.\nComposition : marmite, panier vapeur et couvercle.'}];
 await db.batch([...ps.map(p=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(p.id,JSON.stringify(p))),db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('three_cookware_cebo002_v1','true')]);
}
async function addBbfPressureCooker(db){
 if(db.completedMigrations.has('bbf_pressure_cooker_v1'))return;
 let config=await get(db,'config')||defaults,c=config.categories.find(x=>x.name==='Cuisson');if(!c)return;
 let sub=c.subs.find(x=>/cocottes.minute/i.test(x))||'Cocottes-minute';
 let variants=[[4,9000],[6,10500],[8,11500]].map(([n,price])=>({name:n+' L',size:n+' L',price,stock:100,cost:0,available:true,color:'#9b1f2b',originalPrice:0,img:'/cocotte-bbf-rouge-'+n+'.jpg'}));
 let p={id:'cocotte-bbf-inox-rouge',name:'Cocotte-minute BBF inox 18/10 à poignées rouges',brand:'BBF',cat:c.name,sub,price:9000,cost:0,stock:100,visible:true,featured:true,originalPrice:0,hoverPhoto:'none',variantKind:'size',variants,img:'/cocotte-bbf-rouge-ensemble.jpg',photos:variants.map(v=>v.img),desc:'Cocotte-minute BBF en inox brillant 18/10, poignées rouges et couvercle à fermeture par étrier. Trois capacités au choix, vendue à l’unité.',specs:'Marque : BBF.\nMatière : inox 18/10.\nCapacités : 4, 6 ou 8 L.'};
 let ops=[db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(p.id,JSON.stringify(p))];if(!c.subs.includes(sub))ops.push(db.prepare('UPDATE settings SET data=? WHERE id=?').bind(JSON.stringify({...config,categories:config.categories.map(x=>x.name===c.name?{...x,subs:[...x.subs,sub]}:x)}),'config'));
 await db.batch([...ops,db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('bbf_pressure_cooker_v1','true')]);
}
async function mergeThermosDuos(db){
 if(db.completedMigrations.has('merged_thermos_duos_cebo002_v1'))return;
 const rows=(await db.prepare("SELECT id,data FROM products WHERE id IN ('duo-thermos-dore','duo-thermos-argente')").all()).results;
 const goldRow=rows.find(x=>x.id==='duo-thermos-dore'),silverRow=rows.find(x=>x.id==='duo-thermos-argente');if(!goldRow||!silverRow)return;
 const g=JSON.parse(goldRow.data),s=JSON.parse(silverRow.data);
 const v=(p,name,color)=>({name,color,colorName:name,size:'',img:p.img,price:10500,stock:p.stock||0,cost:p.cost||0,originalPrice:0,available:true});
 const merged={...g,name:'Duo de thermos — 1 L et 1,3 L',price:10500,originalPrice:0,stock:(g.stock||0)+(s.stock||0),visible:g.visible||s.visible,featured:g.featured||s.featured,variantKind:'color',hoverPhoto:'none',variants:[v(g,'Doré et rose marbré','#b99148'),v(s,'Argenté et vert','#315e43')],photos:[...new Set([s.img,...(g.photos||[]),...(s.photos||[])].filter(Boolean))],desc:'Paire de deux thermos assortis, un petit de 1 L et un grand de 1,3 L. Deux coloris au choix : doré et rose marbré ou argenté et vert. Le prix correspond au duo de 2 pièces.',specs:'Petit thermos : 1 L.\nGrand thermos : 1,3 L.\nQuantité : 2 pièces par paire.\nColoris : doré et rose marbré ou argenté et vert.'};
 await db.batch([db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('merged_thermos_duos_backup_v1',JSON.stringify([g,s])),db.prepare('UPDATE products SET data=? WHERE id=?').bind(JSON.stringify(merged),g.id),db.prepare('DELETE FROM products WHERE id=?').bind(s.id),db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('merged_thermos_duos_cebo002_v1','true')]);
}
async function catalogueCorrections(db){
 if(db.completedMigrations.has('catalogue_corrections_cebo002_v1'))return;
 let ops=[];
 for(const id of ['duo-thermos-dore','14','couscoussier-ms-noir-dore','coffret-tasses-floral']){
 let row=await db.prepare('SELECT data FROM products WHERE id=?').bind(id).first();if(!row)continue;let p=JSON.parse(row.data);
 if(id==='duo-thermos-dore'){
 p.img='/duo-thermos-dore.jpg';p.hoverPhoto='auto';p.hoverImage='/duo-thermos-argente.jpg';p.photos=['/thermos-interieur.jpg','/duo-thermos-argente.jpg','/thermos-interieur-argente.jpg'];p.visible=true;p.price=10500;p.variants=(p.variants||[]).map(v=>({...v,price:10500}));
 }
 if(id==='14'){
 let v=(name,price,img)=>({name,size:name,color:'#d5c6a9',price,img,stock:p.stock||0,cost:p.cost||0,originalPrice:0,available:true});
 p.name='Boîtes à gâteau et à pain — au choix';p.price=3400;p.originalPrice=0;p.variantKind='size';p.img='/ensemble-pain-gateau.jpg';p.photos=['/boite-gateau.jpg','/boite-pain.jpg'];p.variants=[v('Petite — boîte à gâteau',3400,'/boite-gateau.jpg'),v('Grande — boîte à pain',4950,'/boite-pain.jpg')];p.desc='Deux modèles différents vendus séparément : petite boîte à gâteau crème avec poignée et pieds effet bois, ou grande boîte à pain blanche avec cadre effet bois. Sélectionnez la boîte souhaitée.';p.specs='Petite boîte à gâteau : 3 400 DA.\nGrande boîte à pain : 4 950 DA.\nVendues séparément.';
 }
 if(id==='couscoussier-ms-noir-dore')p.photos=(p.photos||[]).filter(im=>im!='/couscoussier-noir-interieur.jpg');
 if(id==='coffret-tasses-floral')p.visible=true;
 ops.push(db.prepare('UPDATE products SET data=? WHERE id=?').bind(JSON.stringify(p),id));
 }
 await db.batch([...ops,db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('catalogue_corrections_cebo002_v1','true')]);
}
async function addDrainPotsAndBaroly(db){
 if(db.completedMigrations.has('drain_pots_baroly_cebo002_v1'))return;
 const config=await get(db,'config')||defaults,c=config.categories.find(x=>x.name==='Cuisson');if(!c)return;
 const base={cat:c.name,cost:0,stock:100,visible:true,featured:true,originalPrice:0,hoverPhoto:'none'};
 const variants=[[18,6500],[22,7500]].map(([n,price])=>({name:n+' cm',size:n+' cm',price,stock:100,cost:0,available:true,color:'#b6b6b6',originalPrice:0,img:'/faitout-egouttoir-'+n+'.jpg'}));
 const ps=[
 {...base,id:'faitout-inox-egouttoir',name:'Faitout inox à couvercle égouttoir',brand:'',sub:'Faitouts et marmites',price:6500,variantKind:'size',variants,img:'/faitout-egouttoir-ensemble.jpg',photos:[...variants.map(v=>v.img),'/faitout-egouttoir-interieur.jpg','/faitout-egouttoir-couvercle.jpg'],desc:'Faitout en inox à parois droites, équipé de deux poignées métalliques, d’un bec verseur et d’un couvercle en verre avec bord perforé pour faciliter l’égouttage. Deux diamètres au choix, vendu à l’unité.',specs:'Diamètres : 18 ou 22 cm.\nMatière : inox.\nCouvercle en verre avec bord égouttoir.'},
 {...base,id:'crepiere-baroly-mocha-28',name:'Crêpière BAROLY Mocha 28 cm',brand:'BAROLY',sub:'Poêles',price:2900,variantKind:'color',variants:[],img:'/crepiere-baroly-face.jpg',photos:['/crepiere-baroly-dessous.jpg','/crepiere-baroly-emballage.jpg'],desc:'Crêpière BAROLY de la gamme Mocha, diamètre 28 cm, avec revêtement céramique antiadhésif et poignée Soft Touch.',specs:'Diamètre : 28 cm.\nMarque : BAROLY.\nGamme : Mocha.\nRevêtement : céramique antiadhésive.'}];
 await db.batch([...ps.map(p=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(p.id,JSON.stringify(p))),db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('drain_pots_baroly_cebo002_v1','true')]);
}
async function addFourNov30Products(db){
 if(db.completedMigrations.has('four_nov30_cebo002_v1'))return;
 const c=await get(db,'config')||defaults,base={cost:0,stock:100,visible:true,featured:true,originalPrice:0,hoverPhoto:'none',variantKind:'color',brand:''};
 const v=(name,price,img,color='#aaa',size='')=>({name,price,img,color,size,stock:100,cost:0,available:true,originalPrice:0});
 const pans=[[24,2800],[26,2900],[28,3200]].map(([n,price])=>v(n+' cm',price,'/poele-baroly-'+n+'.jpg','#9b8b79',n+' cm'));
 const mango=[v('Crème',7800,'/mango-creme.jpg','#e1e1d3'),v('Noir',7800,'/mango-noir.jpg','#161616')];
 const vintage=[v('Coffee bleu — petit',null,'/vintage-coffee.jpg','#4c6276','Petit'),v('Coffee bleu — grand',null,'/vintage-coffee.jpg','#4c6276','Grand'),v('Sugar rouge — petit',null,'/vintage-sugar.jpg','#b75546','Petit'),v('Sugar rouge — grand',null,'/vintage-sugar.jpg','#b75546','Grand')];
 const ps=[
 {...base,id:'poeles-baroly-mocha',name:'Poêle BAROLY Mocha antiadhésive',brand:'BAROLY',cat:'Cuisson',sub:'Poêles',price:2800,variantKind:'size',variants:pans,img:'/poele-baroly-ensemble.jpg',photos:[...pans.map(x=>x.img),'/poele-baroly-dessous.jpg','/poele-baroly-pack.jpg'],desc:'Poêle de la gamme Mocha avec revêtement céramique antiadhésif et manche Soft Touch. Trois diamètres au choix, vendue à l’unité.',specs:'Diamètres : 24, 26 ou 28 cm.'},
 {...base,id:'set-mango-home-4',name:'Set de 4 boîtes de rangement Mango Home',brand:'Mango Home',cat:'Rangement de cuisine',sub:'Bocaux et pots',price:7800,variants:mango,img:'/mango-creme.jpg',photos:['/mango-noir.jpg'],desc:'Quatre boîtes assorties Sugar, Tea, Coffee et Biscuits, avec couvercles effet bois et boutons noirs. Set complet en crème ou noir.',specs:'4 pièces par set. Deux coloris.'},
 {...base,id:'boites-vintage-coffee-sugar',name:'Boîtes vintage Coffee & Sugar',cat:'Rangement de cuisine',sub:'Bocaux et pots',price:null,variants:vintage,img:'/vintage-ensemble.jpg',photos:['/vintage-coffee.jpg','/vintage-sugar.jpg'],desc:'Boîtes métalliques rectangulaires à décor vintage, Coffee bleu ou Sugar rouge, disponibles en deux formats. Prix selon format à confirmer.',specs:'Deux décors et deux formats. Prix à confirmer.'},
 {...base,id:'service-oriental-dore',name:'Service oriental doré avec plateau',cat:'Vaisselle',sub:'Services à café et thé',price:5200,variants:[],img:'/service-oriental.jpg',photos:[],desc:'Service décoratif doré et nacré composé d’une aiguière ornée, de six tasses assorties et d’un plateau rond.',specs:'Aiguière, 6 tasses et plateau.'}
 ];
 await db.batch([...ps.map(p=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(p.id,JSON.stringify(p))),db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('four_nov30_cebo002_v1','true')]);
}
async function refineNov30Products(db){
 if(db.completedMigrations.has('refine_nov30_cebo002_v1'))return;
 let ops=[];
 for(const id of ['faitout-inox-egouttoir','couscoussier-ms-noir-dore','boites-vintage-coffee-sugar']){
  const row=await db.prepare('SELECT data FROM products WHERE id=?').bind(id).first();if(!row)continue;
  const p=JSON.parse(row.data);
  if(id==='faitout-inox-egouttoir'){
   const replace=im=>typeof im==='string'?im.replace(/faitout-egouttoir-(ensemble|18|22)\.jpg$/,'faitout-egouttoir-v2-$1.jpg'):im;
   p.img=replace(p.img);p.photos=(p.photos||[]).map(replace);p.variants=(p.variants||[]).map(v=>({...v,img:replace(v.img)}));if(p.hoverImage)p.hoverImage=replace(p.hoverImage);
  }
  if(id==='couscoussier-ms-noir-dore')p.photos=[...new Set([...(p.photos||[]),'/couscoussier-noir-interieur.jpg'])];
  if(id==='boites-vintage-coffee-sugar'){
   const pair=(prefix,name,color,img,price)=>{
    const old=(p.variants||[]).filter(v=>v.name.startsWith(prefix));
    return {...old[0],name,color,colorName:prefix,size:'',img,price,stock:old.length?Math.min(...old.map(v=>v.stock??p.stock??0)):p.stock??0,available:old.length?old.every(v=>v.available!==false):true,originalPrice:0};
   };
   p.name='Duo de boîtes vintage Coffee & Sugar';p.price=1200;p.variantKind='color';
   p.variants=[pair('Coffee bleu','Coffee bleu — 2 pièces','#4c6276','/vintage-coffee.jpg',1200),pair('Sugar rouge','Sugar rouge — 2 pièces','#b75546','/vintage-sugar.jpg',1200)];
   p.img='/vintage-ensemble.jpg';p.photos=['/vintage-coffee.jpg','/vintage-sugar.jpg'];
   p.desc='Duo de boîtes métalliques vintage : une petite et une grande, vendues ensemble. Deux modèles au choix : Coffee bleu ou Sugar rouge.';
   p.specs='2 pièces par série : 1 petite + 1 grande.\nDeux modèles au choix.';
  }
  ops.push(db.prepare('UPDATE products SET data=? WHERE id=?').bind(JSON.stringify(p),id));
 }
 await db.batch([...ops,db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('refine_nov30_cebo002_v1','true')]);
}
async function addVintageBiscuits(db){
 if(db.completedMigrations.has('vintage_biscuits_cebo002_v1'))return;
 const id='boites-vintage-coffee-sugar',row=await db.prepare('SELECT data FROM products WHERE id=?').bind(id).first();if(!row)return;
 const p=JSON.parse(row.data);
 p.name='Duo de boîtes vintage Coffee, Sugar & Biscuits';
 p.desc='Deux boîtes métalliques vintage, une petite et une grande, vendues ensemble. Trois modèles au choix : Coffee bleu, Sugar rouge ou Biscuits bleu clair à couvercle marron.';
 p.specs='2 pièces par série : 1 petite + 1 grande.\nTrois modèles au choix.\nModèle Biscuits : couvercle à charnières.';
 p.img='/vintage-ensemble-v2.jpg';
 p.photos=[...new Set([...(p.photos||[]),'/vintage-biscuits-pair.jpg','/vintage-biscuits-lid.jpg','/vintage-biscuits-open.jpg'])];
 if(!p.variants.some(v=>v.name.startsWith('Biscuits')))p.variants.push({name:'Biscuits bleu clair — 2 pièces',colorName:'Biscuits bleu clair',color:'#a4c1c6',size:'',img:'/vintage-biscuits-pair.jpg',price:null,stock:p.stock??0,cost:0,originalPrice:0,available:true});
 await db.batch([db.prepare('UPDATE products SET data=? WHERE id=?').bind(JSON.stringify(p),id),db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('vintage_biscuits_cebo002_v1','true')]);
}
async function correctVintageMix(db){
 if(db.completedMigrations.has('vintage_mix_cebo002_v1'))return;
 const id='boites-vintage-coffee-sugar',row=await db.prepare('SELECT data FROM products WHERE id=?').bind(id).first();if(!row)return;
 const p=JSON.parse(row.data);
 p.name='Duo de boîtes vintage Coffee, Sugar & Biscuits';
 p.img='/vintage-ensemble-v3.jpg';
 p.photos=[...new Set((p.photos||[]).map(im=>im==='/vintage-biscuits-pair.jpg'?'/vintage-mix-pair.jpg':im).filter(im=>im!='/vintage-ensemble-v2.jpg'))];
 if(!p.photos.includes('/vintage-mix-pair.jpg'))p.photos.push('/vintage-mix-pair.jpg');
 p.variants=p.variants.map(v=>v.name.startsWith('Biscuits')?{...v,name:'Biscuits + petit Coffee bleu — 2 pièces',img:'/vintage-mix-pair.jpg'}:v);
 p.desc='Trois duos de boîtes métalliques vintage au choix : Coffee bleu (petite et grande), Sugar rouge (petite et grande), ou Biscuits horizontale avec petite boîte Coffee bleue.';
 p.specs='2 pièces par duo.\nCoffee : petite + grande.\nSugar : petite + grande.\nBiscuits : 1 boîte horizontale à couvercle articulé + 1 petite boîte Coffee bleue.';
 await db.batch([db.prepare('UPDATE products SET data=? WHERE id=?').bind(JSON.stringify(p),id),db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('vintage_mix_cebo002_v1','true')]);
}
async function addDec1Cookware(db){
 if(db.completedMigrations.has('dec1_cookware_cebo002_v1'))return;
 const config=await get(db,'config')||defaults,c=config.categories.find(x=>x.name==='Cuisson');if(!c)return;
 const sub=c.subs.find(x=>/cocottes.minute/i.test(x))||'Cocottes-minute';
 const base={cat:c.name,brand:'',cost:0,stock:0,visible:true,featured:true,originalPrice:0,hoverPhoto:'none',variantKind:'color',variants:[],photos:[]};
 const ps=[
 {...base,id:'duo-bbf-4-7l',name:'Duo BBF autocuiseur 7 L et marmite 4 L',brand:'BBF',sub,price:19000,img:'/dec1-bbf.jpg',desc:'Ensemble de deux récipients en inox brillant : autocuiseur 7 L avec couvercle noir et rouge, et marmite 4 L avec couvercle en verre.',specs:'Capacités : 4 L et 7 L.\nEnsemble vendu complet.'},
 {...base,id:'autocuiseur-7l-fermeture-noire',name:'Autocuiseur 7 L à bouton de fermeture noir',sub,price:5200,img:'/dec1-7l.jpg',photos:['/dec1-7l-detail.jpg','/dec1-7l-notice.jpg'],desc:'Autocuiseur argenté avec deux poignées noires et fermeture centrale à bouton quatre lobes.',specs:'Capacité : 7 L.'},
 {...base,id:'autocuiseur-9l-fermeture-noire',name:'Autocuiseur 9 L à fermeture centrale',sub,price:5200,img:'/dec1-9l.jpg',photos:['/dec1-9l-top.jpg'],desc:'Autocuiseur argenté à deux poignées noires et couvercle avec étrier métallique et bouton de fermeture central.',specs:'Capacité : 9 L.'},
 {...base,id:'casserole-grise-manche-bois',name:'Casserole grise mouchetée à manche effet bois',sub:'Casseroles',price:1200,img:'/dec1-pan.jpg',photos:['/dec1-pan-top.jpg','/dec1-pan-bottom.jpg'],desc:'Casserole gris bleuté moucheté avec manche effet bois et raccord argenté.',specs:'Coloris : gris moucheté.\nManche : effet bois.'}
 ];
 const ops=ps.map(p=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(p.id,JSON.stringify(p)));
 if(!c.subs.includes(sub))ops.push(db.prepare('UPDATE settings SET data=? WHERE id=?').bind(JSON.stringify({...config,categories:config.categories.map(x=>x.name===c.name?{...x,subs:[...x.subs,sub]}:x)}),'config'));
 await db.batch([...ops,db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('dec1_cookware_cebo002_v1','true')]);
}
async function addFamLowPotsAndMs(db){
 if(db.completedMigrations.has('fam_low_pots_ms_cebo002_v1'))return;
 const config=await get(db,'config')||defaults,c=config.categories.find(x=>x.name==='Cuisson');if(!c)return;
 const base={cat:c.name,cost:0,stock:0,visible:true,featured:true,originalPrice:0,hoverPhoto:'none',variants:[],photos:[],variantKind:'color'};
 const variants=[[16,4500],[18,4900],[20,5500],[22,5800],[24,6850]].map(([n,price])=>({name:n+' cm',size:n+' cm',price,img:'/dec1b-fam-'+n+'.jpg',stock:0,cost:0,available:true,color:'#b6b6b6',originalPrice:0}));
 const ps=[
 {...base,id:'faitout-bas-fam-inox-18-10',name:'Faitout bas FAM inox 18/10',brand:'FAM',sub:'Faitouts et marmites',price:4500,img:'/dec1b-fam-group.jpg',variantKind:'size',variants,photos:[...variants.map(v=>v.img),'/dec1b-fam-top.jpg'],desc:'Faitout bas en acier inoxydable 18/10, finition brillante, deux poignées métalliques et couvercle en verre à bouton argenté. Cinq diamètres au choix, vendu à l’unité.',specs:'Diamètres : 16, 18, 20, 22 ou 24 cm.\nMatière : inox 18/10.\nCouvercle en verre.'},
 {...base,id:'casserole-ms-noire-18',name:'Casserole MS noire 18 cm',brand:'Ménage et Style',sub:'Casseroles',price:3500,img:'/dec1b-ms.jpg',photos:['/dec1b-ms-top.jpg','/dec1b-ms-bottom.jpg'],desc:'Casserole noire Ménage et Style avec revêtement antiadhérent renforcé et long manche métallique argenté. Compatible tous feux selon l’emballage.',specs:'Diamètre : 18 cm.\nRevêtement antiadhérent renforcé.\nCompatible tous feux selon l’emballage.'}
 ];
 await db.batch([...ps.map(p=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(p.id,JSON.stringify(p))),db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('fam_low_pots_ms_cebo002_v1','true')]);
}
async function fixDec1Photos(db){
 if(db.completedMigrations.has('dec1_photo_fixes_cebo002_v1'))return;
 const ops=[];
 for(const id of ['casserole-ms-noire-18','duo-bbf-4-7l']){
  const row=await db.prepare('SELECT data FROM products WHERE id=?').bind(id).first();if(!row)continue;
  const p=JSON.parse(row.data);
  if(id==='casserole-ms-noire-18'){
   p.img='/dec1b-ms-front-v2.jpg';p.photos=[...new Set(['/dec1b-ms-top-v2.jpg',...(p.photos||[]).filter(x=>x!=='/dec1b-ms-top.jpg'&&x!=='/dec1b-ms.jpg')])];
   if(p.hoverImage==='/dec1b-ms-top.jpg')p.hoverImage='/dec1b-ms-top-v2.jpg';
  }else{
   p.img='/dec1-bbf-group-v2.jpg';p.photos=[...new Set(['/dec1-bbf-small.jpg','/dec1-bbf-large.jpg',...(p.photos||[]).filter(x=>x!=='/dec1-bbf.jpg')])];
  }
  ops.push(db.prepare('UPDATE products SET data=? WHERE id=?').bind(JSON.stringify(p),id));
 }
 await db.batch([...ops,db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('dec1_photo_fixes_cebo002_v1','true')]);
}
async function addMsBlackAndKitchenLab(db){
 if(db.completedMigrations.has('ms_black_kitchenlab_cebo002_v1'))return;
 const config=await get(db,'config')||defaults,c=config.categories.find(x=>x.name==='Cuisson');if(!c)return;
 const base={cat:c.name,cost:0,stock:0,visible:true,featured:true,originalPrice:0,hoverPhoto:'none',variants:[],photos:[],variantKind:'color'};
 const variants=[[14,2100],[16,2350],[18,2500]].map(([n,price])=>({name:n+' cm',size:n+' cm',price,img:'/dec1c-ms-'+n+'.jpg',stock:0,cost:0,available:true,color:'#242424',originalPrice:0}));
 const ps=[
 {...base,id:'casseroles-ms-effet-pierre-noires',name:'Casserole MS noire effet pierre à bec verseur',brand:'Ménage et Style',sub:'Casseroles',price:2100,img:'/dec1c-ms-group.jpg',variantKind:'size',variants,photos:[...variants.map(v=>v.img),'/dec1c-ms-top.jpg','/dec1c-ms-back-label.jpg','/dec1c-ms-bottom.jpg'],desc:'Casserole noire avec bec verseur, manche noir et revêtement antiadhérent effet pierre renforcé. Trois diamètres au choix, vendue à l’unité. Compatible tous feux dont induction selon l’emballage.',specs:'Diamètres : 14, 16 ou 18 cm.\nRevêtement antiadhérent effet pierre.\nManche noir.'},
 {...base,id:'faitout-kitchen-lab-creme',name:'Faitout Kitchen Lab crème à poignées effet bois',brand:'Kitchen Lab',sub:'Faitouts et marmites',price:3200,img:'/dec1c-kitchen.jpg',photos:['/dec1c-kitchen-detail.jpg'],desc:'Faitout crème légèrement moucheté, avec deux poignées effet bois et couvercle en verre bordé de métal à bouton effet bois.',specs:'Coloris : crème.\nCouvercle en verre.\nPoignées effet bois.'}
 ];
 await db.batch([...ps.map(p=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(p.id,JSON.stringify(p))),db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('ms_black_kitchenlab_cebo002_v1','true')]);
}
async function addDecGlassSets(db){
 if(db.completedMigrations.has('dec_glass_sets_cebo002_v1'))return;
 const config=await get(db,'config')||defaults,c=config.categories.find(x=>x.name==='Vaisselle');if(!c)return;
 const base={cat:c.name,sub:'Verres',brand:'',price:1800,cost:0,stock:0,visible:true,featured:true,originalPrice:0,hoverPhoto:'none',variantKind:'color'};
 const options=prefix=>[['Doré','gold','#c8a344'],['Argenté','silver','#b8b8b8']].map(([name,suffix,color])=>({name,colorName:name,color,price:1800,stock:0,cost:0,available:true,originalPrice:0,size:'',img:'/dec-glass-'+prefix+'-'+suffix+'.jpg'}));
 const ps=[
 {...base,id:'coffret-verres-geometriques-canneles',name:'Coffret de 6 verres géométriques cannelés',img:'/dec-glass-geo-group.jpg',variants:options('geo'),photos:options('geo').map(v=>v.img),desc:'Coffret de six verres transparents décorés de motifs géométriques et de cannelures verticales. Deux finitions au choix, dorée ou argentée.',specs:'6 verres assortis par coffret.\nColoris : doré ou argenté.'},
 {...base,id:'coffret-verres-etoile-orientale',name:'Coffret de 6 verres motif étoile orientale',img:'/dec-glass-star-group.jpg',variants:options('star'),photos:options('star').map(v=>v.img),desc:'Coffret de six verres transparents à motif étoilé oriental et large bord métallisé. Deux finitions au choix, dorée ou argentée.',specs:'6 verres assortis par coffret.\nColoris : doré ou argenté.'}
 ];
 await db.batch([...ps.map(p=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(p.id,JSON.stringify(p))),db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('dec_glass_sets_cebo002_v1','true')]);
}
async function addRoundSaucepans(db){
 if(db.completedMigrations.has('round_saucepans_cebo002_v1'))return;
 const config=await get(db,'config')||defaults,c=config.categories.find(x=>x.name==='Cuisson');if(!c)return;
 const variants=[['Manche doré','gold','#c7a044'],['Manche gris','gray','#929a90']].flatMap(([model,key,color])=>[['Petit','small',1650],['Moyen','medium',2000],['Grand','large',2500]].map(([size,suffix,price])=>({name:model+' — '+size,size,colorName:model,color,price,stock:0,cost:0,available:true,originalPrice:0,img:'/round-'+key+'-'+suffix+'.jpg'})));
 const p={id:'casseroles-arrondies-gris-mouchete',name:'Casserole arrondie gris moucheté — deux manches au choix',brand:'',cat:c.name,sub:'Casseroles',price:1650,cost:0,stock:0,visible:true,featured:true,originalPrice:0,hoverPhoto:'none',variantKind:'size',variants,img:'/round-group.jpg',photos:variants.map(v=>v.img),desc:'Casserole arrondie gris moucheté, proposée avec manche métallique doré ajouré ou manche gris moulé. Trois formats au choix pour chaque modèle, vendus à l’unité.',specs:'Formats : petit, moyen, grand.\nManches : doré ajouré ou gris moulé.\nDiamètres à confirmer.'};
 await db.batch([db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(p.id,JSON.stringify(p)),db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('round_saucepans_cebo002_v1','true')]);
}
async function addJadcoSet(db){
 if(db.completedMigrations.has('jadco_set_cebo002_v1'))return;
 const config=await get(db,'config')||defaults,c=config.categories.find(x=>x.name==='Cuisson');if(!c)return;
 const p={id:'batterie-jadco-inox-gris',name:'Batterie de cuisine JADCO inox et gris',brand:'JADCO',cat:c.name,sub:'Faitouts et marmites',price:null,cost:0,stock:0,visible:true,featured:true,originalPrice:0,hoverPhoto:'none',variantKind:'color',variants:[],img:'/jadco-group.jpg',photos:['/jadco-saucepan.jpg','/jadco-medium.jpg','/jadco-large.jpg','/jadco-fry.jpg','/jadco-lid.jpg','/jadco-lid2.jpg'],desc:'Ensemble JADCO en inox brillant avec une casserole, deux faitouts de tailles différentes et une poêle. Trois couvercles en verre à bord gris perforé facilitant l’égouttage.',specs:'4 récipients : casserole, 2 faitouts et poêle.\n3 couvercles en verre.\nPoignées grises et bord égouttoir.'};
 await db.batch([db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(p.id,JSON.stringify(p)),db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('jadco_set_cebo002_v1','true')]);
}
async function addRoundSeriesAndFixBasket(db){
 if(db.completedMigrations.has('round_series_basket_cebo002_v1'))return;
 const ops=[];
 for(const id of ['casseroles-arrondies-gris-mouchete','corbeille-fruits-etages']){
  const row=await db.prepare('SELECT data FROM products WHERE id=?').bind(id).first();if(!row)continue;
  const p=JSON.parse(row.data);
  if(id==='corbeille-fruits-etages'){
   p.variants=p.variants.map(v=>({...v,available:!(v.size==='2 étages'&&v.colorName==='Noir'||v.size==='3 étages'&&v.colorName==='Doré')}));
  }else{
   for(const model of ['Manche doré','Manche gris']){
    const parts=p.variants.filter(v=>v.colorName===model&&['Petit','Moyen','Grand'].includes(v.size));
    if(parts.length!==3)continue;
    const name=model+' — Série de 3';
    if(!p.variants.some(v=>v.name===name))p.variants.push({name,size:'Série de 3',colorName:model,color:parts[0].color,price:parts.every(v=>v.price!=null)?parts.reduce((sum,v)=>sum+v.price,0):null,stock:0,cost:parts.reduce((sum,v)=>sum+(v.cost||0),0),available:parts.every(v=>v.available!==false),originalPrice:0,img:''});
   }
   p.desc+=' Disponible également en série de trois casseroles assorties (petit, moyen et grand).';
   p.specs+='\nSérie de 3 : petit + moyen + grand.';
  }
  ops.push(db.prepare('UPDATE products SET data=? WHERE id=?').bind(JSON.stringify(p),id));
 }
 await db.batch([...ops,db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('round_series_basket_cebo002_v1','true')]);
}
async function addRoundSeriesPhotos(db){
 if(db.completedMigrations.has('round_series_photos_cebo002_v1'))return;
 const id='casseroles-arrondies-gris-mouchete',row=await db.prepare('SELECT data FROM products WHERE id=?').bind(id).first();if(!row)return;
 const p=JSON.parse(row.data);
 const photos={'Manche doré — Série de 3':'/round-series-gold.jpg','Manche gris — Série de 3':'/round-series-gray.jpg'};
 p.variants=p.variants.map(v=>photos[v.name]?{...v,img:photos[v.name]}:v);
 p.photos=[...new Set([...(p.photos||[]),...Object.values(photos)])];
 await db.batch([db.prepare('UPDATE products SET data=? WHERE id=?').bind(JSON.stringify(p),id),db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind('round_series_photos_cebo002_v1','true')]);
}
async function addTeaCollection(db) {
 const marker='tea_collection_views_v1';
 if(db.completedMigrations.has(marker))return;
 const config=await get(db,'config')||defaults;
 if(!config.categories.some(category=>category.name==='Vaisselle'))return;
 const photo=number=>'/tea-'+number+'.jpg';
 const base={cat:'Vaisselle',brand:'',cost:0,stock:0,visible:true,featured:true,originalPrice:0,hoverPhoto:'none',variantKind:'color',variants:[]};
 const entries=[
  ['service-luxmenage-dore-26','Service doré Luxménage · 26 pièces','Services à café et thé',5800,[1561,1562],'Service en verre à décor doré présenté dans un coffret Luxménage de 26 pièces.','Luxménage'],
  ['coffret-verres-arabesques-12','Coffret de 12 verres à arabesques multicolores','Verres',2200,[1563,1564],'Douze verres transparents à arabesques, avec deux verres par coloris.'],
  ['verres-anse-fleurs-dorees-6','Lot de 6 verres à anse et fleurs dorées','Verres',1800,[1570,1565],'Six verres évasés à anse transparente et décor floral doré.'],
  ['verres-anneau-dore-6','Lot de 6 verres à anneau doré','Verres',1100,[1566],'Six verres transparents avec un anneau doré en relief et un bord doré.'],
  ['service-noir-argente-dore','Service à thé noir, argenté et doré','Services à café et thé',3800,[1567],'Coffret de verres à anse et de soucoupes assorties à décor noir, argenté et doré. Le service est présenté dans le coffret au premier plan.'],
  ['service-epis-dores-14','Service à thé à épis dorés · 14 pièces','Services à café et thé',3950,[1568],'Service de 14 pièces en verre à décor d’épis dorés, avec verres à anse et soucoupes assorties.']
 ];
 const operations=entries.map(([id,name,sub,price,images,desc,brand=''])=>{
  const product={...base,id,name,sub,price,desc,brand,img:photo(images[0]),photos:images.slice(1).map(photo)};
  return db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(id,JSON.stringify(product));
 });
 const id='coffret-verres-etoile-orientale';
 const row=await db.prepare('SELECT data FROM products WHERE id=?').bind(id).first();
 if(!row)return;
 const product=JSON.parse(row.data);
 product.desc='Coffret de six verres à décor étoilé. Chaque verre présente deux motifs visibles selon l’angle. Choisissez la finition dorée ou argentée.';
 product.photos=[...new Set([...(product.photos||[]),...[1340,1554,1341,1557].map(photo)])].slice(0,10);
 operations.push(db.prepare('UPDATE products SET data=? WHERE id=?').bind(JSON.stringify(product),id));
 operations.push(db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true'));
 await db.batch(operations);
}
async function updateTeaStudioPhotos(db) {
 const marker='tea_studio_photos_v1';
 if(db.completedMigrations.has(marker))return;
 const ids=['service-luxmenage-dore-26','coffret-verres-arabesques-12','verres-anse-fleurs-dorees-6','verres-anneau-dore-6','service-noir-argente-dore','service-epis-dores-14','coffret-verres-etoile-orientale'];
 const operations=[];
 const studio=photo=>typeof photo==='string'?photo.replace(/^\/tea-(\d+)\.jpg$/,'/tea-studio-$1.jpg'):photo;
 for(const id of ids){
  const row=await db.prepare('SELECT data FROM products WHERE id=?').bind(id).first();
  if(!row)continue;
  const product=JSON.parse(row.data);
  product.img=studio(product.img);
  product.photos=(product.photos||[]).map(studio);
  if(product.hoverImage)product.hoverImage=studio(product.hoverImage);
  operations.push(db.prepare('UPDATE products SET data=? WHERE id=?').bind(JSON.stringify(product),id));
 }
 operations.push(db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true'));
 await db.batch(operations);
}
async function addFloralWaterSet(db) {
 const marker='floral_water_set_v1';
 if(db.completedMigrations.has(marker))return;
 const price=5500;
 const variants=[
  ['Roses poudrées','roses','#b77e7a'],
  ['Fleurs corail','corail','#d08771'],
  ['Bouquet multicolore','multicolore','#b699b5'],
  ['Arabesques fleuries','arabesques','#c39b64']
 ].map(([name,file,color])=>({
  name,color,img:'/service-eau-'+file+'.jpg',price,stock:0,cost:0,originalPrice:0,available:true
 }));
 const product={
  id:'service-eau-floral-7-pieces',name:'Service à eau floral · 7 pièces',brand:'',
  cat:'Vaisselle',sub:'Services à eau',price,originalPrice:0,cost:0,stock:0,
  visible:true,featured:true,hoverPhoto:'none',variantKind:'size',variants,
  img:variants[0].img,photos:variants.slice(1).map(variant=>variant.img),
  desc:'Choisissez votre motif parmi quatre modèles. Chaque service comprend une carafe avec bouchon et six verres assortis à bord doré.',
  specs:'Composition du service • 1 carafe et 6 verres assortis.'
 };
 await db.batch([
  db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(product.id,JSON.stringify(product)),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function addGlassCoffrets(db) {
 const marker='glass_coffrets_dec_v1';
 if(db.completedMigrations.has(marker))return;
 const ringId='verres-anneau-dore-6';
 const row=await db.prepare('SELECT data FROM products WHERE id=?').bind(ringId).first();
 if(!row)return;
 const ring=JSON.parse(row.data);
 const photo=file=>'/glass-coffret-'+file+'.jpg';
 const choice=(name,price,img,color,stock=0)=>({
  name,price,img,color,stock,cost:0,originalPrice:0,available:true
 });
 const smooth={...choice('Lisse',1100,ring.img,'#c4a05b',ring.stock),cost:ring.cost??0};
 const ribbed=choice('Strié',1200,photo(1579),'#bd9750');
 const ringUpdate={...ring,price:1100,variantKind:'size',variants:[smooth,ribbed],
  img:photo('ringgroup'),photos:[smooth.img,ribbed.img,photo(1577)],hoverPhoto:'none',
  desc:'Deux modèles au choix, lisse ou strié. Chaque lot contient six verres du modèle sélectionné, avec un anneau doré.'};
 const base={cat:'Vaisselle',brand:'',cost:0,stock:0,visible:true,featured:true,
  originalPrice:0,hoverPhoto:'none',variantKind:'color',variants:[]};
 const entries=[
  {...base,id:'service-the-verres-facettes',name:'Service à thé à verres facettés',
   sub:'Services à café et thé',price:3800,img:photo(1571),photos:[photo(1572)],
   variants:[choice('Ambré',3800,photo(1571),'#bc853e'),choice('Transparent',3800,photo(1572),'#dedbd2')],
   desc:'Service à thé avec six verres facettés à liserés dorés et soucoupes assorties. Choisissez le verre ambré ou transparent.'},
  {...base,id:'service-tasses-arbre-dore-24',name:'Service à tasses arbre doré · 24 pièces',
   sub:'Services à café et thé',price:5200,img:photo(1573),photos:[photo(1574)],
   desc:'Service de 24 pièces avec tasses à anse en verre transparent, décor d’arbre doré et soucoupes à liseré doré.'},
  {...base,id:'coffret-verres-oasis-12',name:'Coffret de 12 verres Oasis',
   sub:'Verres',price:2200,img:photo(1575),photos:[photo(1576)],
   desc:'Douze verres à décor de palmiers et de chameaux, avec des bases jaunes, roses et bleues. Les trois couleurs sont assorties dans le coffret.'},
  {...base,id:'lot-verres-the-anse-geometriques-6',name:'Lot de 6 verres à thé à anse et motifs dorés',
   sub:'Verres',price:1200,img:photo(1580),photos:[photo(1581)],
   desc:'Six verres à thé évasés avec anse transparente et motifs géométriques dorés.'}
 ];
 await db.batch([
  db.prepare('UPDATE products SET data=? WHERE id=?').bind(JSON.stringify(ringUpdate),ringId),
  ...entries.map(product=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(product.id,JSON.stringify(product))),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function replacePackagedTeaGlassPhoto(db){
 const marker='unboxed_geometric_tea_glasses_v1';
 if(db.completedMigrations.has(marker))return;
 const id='lot-verres-the-anse-geometriques-6';
 const row=await db.prepare('SELECT data FROM products WHERE id=?').bind(id).first();
 if(!row)return;
 const product=JSON.parse(row.data);
 const replace=photo=>photo==='/glass-coffret-1580.jpg'?'/glass-coffret-1580-unboxed.jpg':photo;
 product.img=replace(product.img);
 product.photos=(product.photos||[]).map(replace);
 if(product.hoverImage)product.hoverImage=replace(product.hoverImage);
 const updated=JSON.stringify(product);
 await db.batch([
  db.prepare('UPDATE products SET data=? WHERE id=? AND data=?').bind(updated,id,row.data),
  db.prepare('INSERT OR IGNORE INTO settings SELECT ?,? WHERE EXISTS (SELECT 1 FROM products WHERE id=? AND data=?)').bind(marker,'true',id,updated)
 ]);
}
async function updateFacetedTeaHero(db){
 const marker='faceted_tea_hero_v1';
 if(db.completedMigrations.has(marker))return;
 const id='service-the-verres-facettes';
 const row=await db.prepare('SELECT data FROM products WHERE id=?').bind(id).first();
 if(!row)return;
 const product=JSON.parse(row.data);
 const hero='/verres-facettes-clair-ambre.jpg';
 const photos=[...new Set([product.img,...(product.photos||[])].filter(photo=>photo&&photo!==hero))].slice(0,10);
 const updated=JSON.stringify({...product,img:hero,photos});
 await db.batch([
  db.prepare('UPDATE products SET data=? WHERE id=? AND data=?').bind(updated,id,row.data),
  db.prepare('INSERT OR IGNORE INTO settings SELECT ?,? WHERE EXISTS (SELECT 1 FROM products WHERE id=? AND data=?)').bind(marker,'true',id,updated)
 ]);
}
async function addDecoratedTeaGlasses(db){
 const marker='decorated_tea_glasses_v1';
 if(db.completedMigrations.has(marker))return;
 const entries=[
  ['coffret-verres-medaillons-dores-12','Coffret de 12 verres à médaillons dorés',2200,1582,
   'Douze verres transparents ornés de chaînes croisées, de losanges et de médaillons dorés.'],
  ['lot-verres-bandes-dorees-6','Lot de 6 verres à bandes dorées',null,1584,
   'Six verres évasés avec bande dépolie, anneau transparent en relief et décor doré à chevrons.'],
  ['coffret-verres-rosace-doree-12','Coffret de 12 verres à rosace dorée',2500,1585,
   'Douze verres transparents à rosace dorée, avec frise d’anneaux et motif de pampille.'],
  ['coffret-verres-mosaiques-colorees-12','Coffret de 12 verres à mosaïques colorées',2950,1595,
   'Douze verres à frise de rosaces et détails dorés, assortis en rouge, bleu et vert. Trois verres présentés pour illustrer les couleurs du coffret.'],
  ['coffret-verres-frise-geometrique-12','Coffret de 12 verres à frise géométrique',2950,1597,
   'Douze verres à frise blanche et dorée, avec motifs géométriques rouges, bleus et verts. Trois verres présentés pour illustrer les couleurs du coffret.']
 ];
 const base={cat:'Vaisselle',sub:'Verres',brand:'',cost:0,stock:0,visible:true,featured:true,
  originalPrice:0,hoverPhoto:'none',variantKind:'color',variants:[],photos:[]};
 await db.batch([
  ...entries.map(([id,name,price,file,desc])=>{
   const product={...base,id,name,price,img:'/verres-decores-'+file+'.jpg',desc};
   return db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(id,JSON.stringify(product));
  }),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function addReliefGlassCollection(db){
 const marker='relief_glass_collection_v1';
 if(db.completedMigrations.has(marker))return;
 const base={cat:'Vaisselle',sub:'Verres',brand:'',cost:0,stock:0,visible:true,featured:true,
  originalPrice:0,hoverPhoto:'none',variantKind:'color',variants:[],photos:[]};
 const floral={...base,id:'verres-anse-fleurs-dorees-6',name:'Lot de 6 verres à anse et fleurs dorées',
  price:1800,img:'/tea-studio-1570.jpg',photos:['/tea-studio-1565.jpg'],
  desc:'Six verres évasés à anse transparente et décor floral doré.'};
 const finish=(name,color,price)=>({name,color,price,stock:0,cost:0,available:true});
 const entries=[
  ['coffret-verres-rosaces-ondules-12','Coffret de 12 verres ondulés à rosaces',2950,1601,
   'Douze verres avec relief ondulé, dentelle dorée et grandes rosaces. Le coffret réunit le rouge, le bleu et le vert. La photo montre un verre par coloris.'],
  ['coffret-verres-mosaique-relief-12','Coffret de 12 verres à mosaïque et anneau en relief',2950,1603,
   'Douze verres à mosaïque multicolore et dorée, avec anneau transparent en relief.'],
  ['coffret-verres-spirales-12','Coffret de 12 verres à spirales',2950,1605,
   'Douze verres ornés de spirales métalliques. Choisissez la finition du coffret.',
   [finish('Doré','#b28c39',2950),finish('Argenté','#aeb2b6',null)]],
  ['coffret-verres-pastilles-12','Coffret de 12 verres à pastilles métalliques',null,1607,
   'Douze verres transparents décorés de pastilles métalliques. Finition argentée ou dorée au choix.',
   [finish('Argenté','#aeb2b6',null),finish('Doré','#b28c39',null)]],
  ['porte-cuilleres-suspendu-dore','Porte-cuillères suspendu doré',1100,1635,
   'Porte-cuillères à récipient transparent strié, suspendu à un support doré à pied rond.',[],'Accessoires de table']
 ];
 await db.batch([
  db.prepare("INSERT INTO products VALUES (?,?) ON CONFLICT(id) DO UPDATE SET data=json_set(products.data,'$.visible',json('true'),'$.featured',json('true'),'$.price',1800,'$.originalPrice',0)")
   .bind(floral.id,JSON.stringify(floral)),
  ...entries.map(([id,name,price,file,desc,variants=[],sub=base.sub])=>{
   const product={...base,id,name,price,img:'/verres-relief-'+file+'.jpg',desc,variants,sub};
   return db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(id,JSON.stringify(product));
  }),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function addSwanSpoonHolders(db){
 const marker='swan_spoon_holders_v1';
 if(db.completedMigrations.has(marker))return;
 const photo=id=>'/table-cygne-'+id+'.jpg';
 const base={cat:'Vaisselle',sub:'Accessoires de table',brand:'',cost:0,stock:0,visible:true,
  featured:true,originalPrice:0,hoverPhoto:'none',variantKind:'color',variants:[],photos:[]};
 const variants=[
  ['Petit — Médaillons',950,1609],
  ['Petit — Papillon',950,1610],
  ['Grand — Cygne',null,1615],
  ['Grand — Rosace ajourée',null,1616]
 ].map(([name,price,file])=>({name,price,img:photo(file),color:'#c2a044',stock:0,cost:0,available:true}));
 const entries=[
  {...base,id:'porte-cuilleres-cygne-dore',name:'Porte-cuillères cygne doré',price:950,
   variantKind:'size',variants,img:photo('overview'),photos:variants.map(v=>v.img),
   desc:'Chaque modèle comprend un porte-cuillères doré en forme de cygne et six cuillères assorties. Le petit format est à 950 DA, avec motif médaillons ou papillon. Le grand format est proposé avec motif cygne ou rosace ajourée.',
   specs:'Contenu : 1 porte-cuillères et 6 cuillères assorties. La photo de chaque variante présente une cuillère pour montrer le motif du manche. Prix du grand format à confirmer.'},
  {...base,id:'porte-cuilleres-cygne-sur-pied',name:'Porte-cuillères sur pied à décor cygne',price:1500,img:photo(1628),
   desc:'Présentoir doré sur pied rond, surmonté d’un cygne, avec cuillères suspendues à manche décor coquillage.'},
  {...base,id:'carafe-inclinee-verre-grave',name:'Carafe inclinée en verre gravé',sub:'Carafes, bouteilles et brocs',
   price:2500,img:photo(1636),desc:'Carafe transparente à panse arrondie, col incliné et anse en verre. Décor gravé de lignes et de points.'}
 ];
 const id='porte-cuilleres-suspendu-dore';
 const row=await db.prepare('SELECT data FROM products WHERE id=?').bind(id).first();
 const suspended=row?JSON.parse(row.data):{...base,id,name:'Porte-cuillères suspendu doré',price:1100,
  img:'/verres-relief-1635.jpg',desc:'Récipient transparent strié suspendu à un support doré à pied rond.'};
 const hero=photo(1632);
 const photos=[...new Set([suspended.img,...(suspended.photos||[])].filter(img=>img&&img!==hero))].slice(0,10);
 const updated=JSON.stringify({...suspended,img:hero,photos});
 await db.batch([
  ...entries.map(product=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(product.id,JSON.stringify(product))),
  db.prepare('INSERT INTO products VALUES (?,?) ON CONFLICT(id) DO UPDATE SET data=excluded.data WHERE products.data=?').bind(id,updated,row?.data??null),
  db.prepare('INSERT OR IGNORE INTO settings SELECT ?,? WHERE EXISTS (SELECT 1 FROM products WHERE id=? AND data=?)').bind(marker,'true',id,updated)
 ]);
}
async function addTableAccessories(db){
 const marker='decorative_table_accessories_v1';
 if(db.completedMigrations.has(marker))return;
 const photo=file=>'/accessoire-table-'+file+'.jpg';
 const base={cat:'Vaisselle',brand:'',cost:0,stock:0,visible:true,featured:true,
  originalPrice:0,hoverPhoto:'none',variantKind:'color',variants:[]};
 const entries=[
  ['set-table-cristal-argente-4','Set de table cristal argenté · 4 pièces',7800,1637,
   'Ensemble de quatre accessoires assortis à décor scintillant et finition argentée. Le porte-serviettes triangulaire est visible en détail dans la galerie.','Cristal',[1639]],
  ['porte-serviettes-ginkgo-dore','Porte-serviettes doré à feuilles de ginkgo',500,1641,
   'Porte-serviettes vertical doré, à décor de feuilles de ginkgo en relief.'],
  ['porte-serviettes-demi-lune-dore','Porte-serviettes demi-lune doré',500,1643,
   'Porte-serviettes ajouré en demi-lune, à volutes et frise géométrique dorées.'],
  ['porte-serviettes-volutes-dore','Porte-serviettes doré à volutes ajourées',450,1645,
   'Porte-serviettes doré à contour festonné et volutes ajourées.'],
  ['double-cygne-dore','Double cygne doré',1800,1647,
   'Pièce décorative dorée représentant deux cygnes aux ailes stylisées, sur un socle ovale.','Centre de table'],
  ['ensemble-table-blanc-dore','Ensemble de table blanc et doré',2500,1649,
   'Ensemble comprenant un petit panier à anse, un sucrier avec couvercle, une cuillère et un porte-serviettes assorti.'],
  ['sucrier-fleur-argentee-dore','Sucrier doré à fleur argentée',950,1650,
   'Sucrier doré à monture ajourée, deux anses et décor floral argenté. Livré avec couvercle et cuillère assortie.'],
  ['sucrier-palmiers-dore','Sucrier doré à décor de palmiers',1200,1652,
   'Sucrier à décor de palmiers dorés et frise de perles argentées, avec couvercle et cuillère à manche feuille.'],
  ['sucrier-fleur-feuillage-dore','Sucrier doré à fleur et feuillage',950,1659,
   'Sucrier transparent sur pied doré, décoré d’une fleur et de feuilles, avec couvercle et cuillère assortie.']
 ];
 await db.batch([
  ...entries.map(([id,name,price,file,desc,sub='Accessoires de table',gallery=[]])=>{
   const product={...base,id,name,price,img:photo(file),desc,sub,photos:gallery.map(photo)};
   return db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(id,JSON.stringify(product));
  }),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function addSugarAndHoneyAccessories(db){
 const marker='sugar_and_honey_accessories_v1';
 if(db.completedMigrations.has(marker))return;
 const photo=file=>'/table-miel-'+file+'.jpg';
 const base={cat:'Vaisselle',sub:'Accessoires de table',brand:'',cost:0,stock:0,visible:true,
  featured:true,originalPrice:0,hoverPhoto:'none',variantKind:'color',variants:[],photos:[]};
 const choices=(price,models)=>models.map(([name,file])=>({
  name,price,img:photo(file),color:'#c3a047',stock:0,cost:0,available:true
 }));
 const sugar=choices(950,[['Papillon',1655],['Cœur',1657],['Nœud et éventail',1661]]);
 const bees=choices(1350,[['Ailes dorées texturées',1675],['Ailes dorées lisses',1674],['Ailes argentées à strass',1673]]);
 const entries=[
  {...base,id:'sucriers-dores-couvercle-cuillere',name:'Sucrier doré avec couvercle et cuillère',
   price:950,variantKind:'size',variants:sugar,img:photo('sugar'),photos:sugar.map(v=>v.img),
   desc:'Trois modèles au choix, vendus à l’unité. Chaque sucrier comprend un couvercle et une cuillère assortie.'},
  {...base,id:'bonbonniere-cloche-fleur-argentee',name:'Bonbonnière sous cloche à fleur argentée',
   price:1950,img:photo(1663),desc:'Bonbonnière à base dorée, ornée d’une fleur et de feuilles argentées, avec cloche transparente.'},
  {...base,id:'pots-miel-abeille-dore',name:'Pot à miel Abeille avec cuillère',
   price:1350,variantKind:'size',variants:bees,img:photo('bees'),photos:[...bees.map(v=>v.img),photo(1672)],
   desc:'Pot transparent en forme d’abeille, avec couvercle en forme d’ailes et cuillère dorée. Trois modèles au choix, vendus à l’unité.'}
 ];
 await db.batch([
  ...entries.map(product=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(product.id,JSON.stringify(product))),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function addBlackGoldTableAccessories(db){
 const marker='black_gold_table_accessories_v1';
 if(db.completedMigrations.has(marker))return;
 const photo=file=>'/table-deco-'+file+'.jpg';
 const base={cat:'Vaisselle',sub:'Accessoires de table',brand:'',cost:0,stock:0,visible:true,
  featured:true,originalPrice:0,hoverPhoto:'none',variantKind:'color',variants:[],photos:[]};
 const choice=(name,price,file,color,stock=0)=>({
  name,price,img:photo(file),color,stock,cost:0,available:true
 });
 const swanVariants=[
  choice('Doré',1800,1617,'#bd963f'),
  choice('Nacré et doré',null,1619,'#e8dacb')
 ];
 const entries=[
  {...base,id:'bonbonniere-verre-pointe-doree',name:'Bonbonnière en verre à pointe dorée',price:650,img:photo(1664),
   desc:'Bonbonnière ronde en verre transparent, avec liseré doré et couvercle à pointe dorée.'},
  {...base,id:'bocal-facette-cerf-dore',name:'Bocal facetté à couvercle Cerf doré',price:1600,img:photo(1666),
   desc:'Bocal cylindrique à relief de losanges, avec couvercle doré surmonté d’un cerf.'},
  {...base,id:'ensemble-table-noir-dore-relief',name:'Ensemble de table noir et doré à relief',price:3900,img:photo(1678),
   desc:'Porte-cuillères rond, sucrier à couvercle nœud et porte-serviettes rectangulaire. Finition noire en relief et détails dorés, avec cuillères assorties.'},
  {...base,id:'ensemble-table-noir-dore-noeuds',name:'Ensemble de table noir et doré à nœuds',price:2800,img:photo(1676),
   desc:'Porte-cuillères, sucrier avec couvercle et porte-serviettes assortis, ornés de nœuds dorés. Présenté avec ses cuillères.'},
  {...base,id:'porte-cuilleres-cygne-strass',name:'Porte-cuillères cygne à strass avec 6 cuillères',price:1800,
   variantKind:'size',variants:swanVariants,img:photo(1621),photos:[photo(1617),photo(1618),photo(1619),photo(1620)],
   desc:'Un support cygne et six cuillères assorties par modèle. La finition dorée est à 1 800 DA. Le modèle nacré a des ailes claires bordées d’or. La galerie montre la cuillère de chaque finition.'}
 ];
 const id='porte-cuilleres-cygne-dore';
 const row=await db.prepare('SELECT data FROM products WHERE id=?').bind(id).first();
 if(!row)return;
 const small=JSON.parse(row.data);
 const name='Petit — Papillon sculpté';
 const variants=[...(small.variants||[])];
 if(!variants.some(v=>v.name===name)){
  const position=variants.findIndex(v=>v.name==='Petit — Papillon');
  variants.splice(position<0?0:position+1,0,choice(name,950,'small','#c2a044'));
 }
 const photos=[...new Set([...(small.photos||[]),photo('small'),photo(1622)])].slice(0,10);
 const desc=String(small.desc||'').replace('motif médaillons ou papillon','motif médaillons, papillon ou papillon sculpté');
 const updated=JSON.stringify({...small,variants,photos,desc});
 await db.batch([
  ...entries.map(product=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(product.id,JSON.stringify(product))),
  db.prepare('UPDATE products SET data=? WHERE id=? AND data=?').bind(updated,id,row.data),
  db.prepare('INSERT OR IGNORE INTO settings SELECT ?,? WHERE EXISTS (SELECT 1 FROM products WHERE id=? AND data=?)').bind(marker,'true',id,updated)
 ]);
}
async function refineSwanAndSugarPhotos(db){
 const marker='swan_format_and_sugar_feet_v1';
 if(db.completedMigrations.has(marker))return;
 const swanId='porte-cuilleres-cygne-dore';
 const sugarId='sucrier-fleur-argentee-dore';
 const swanRow=await db.prepare('SELECT data FROM products WHERE id=?').bind(swanId).first();
 const sugarRow=await db.prepare('SELECT data FROM products WHERE id=?').bind(sugarId).first();
 const updates=[];
 let swanData=null,sugarData=null;
 const replaceSwanPhoto=img=>img==='/table-cygne-1610.jpg'?'/table-cygne-papillon-six.jpg':img;
 const replaceSugarPhoto=img=>img==='/accessoire-table-1650.jpg'?'/sucrier-fleur-argentee-trois-pieds.jpg':img;
 if(swanRow){
  const product=JSON.parse(swanRow.data);
  product.name='Porte-cuillères cygne doré avec 6 cuillères';
  product.variantKind='matrix';
  product.variants=(product.variants||[]).map(v=>{
   const [size,motif]=v.name.split(' — ');
   return {...v,size:v.size||size,colorName:v.colorName||motif||v.name,img:replaceSwanPhoto(v.img)};
  });
  product.img=replaceSwanPhoto(product.img);
  product.photos=(product.photos||[]).map(replaceSwanPhoto);
  if(product.hoverImage)product.hoverImage=replaceSwanPhoto(product.hoverImage);
  product.specs='Chaque modèle comprend 1 porte-cuillères et 6 cuillères assorties. Les photos des motifs peuvent montrer une seule cuillère en détail.';
  swanData=JSON.stringify(product);
  updates.push(db.prepare('UPDATE products SET data=? WHERE id=? AND data=?').bind(swanData,swanId,swanRow.data));
 }
 if(sugarRow){
  const product=JSON.parse(sugarRow.data);
  product.img=replaceSugarPhoto(product.img);
  product.photos=(product.photos||[]).map(replaceSugarPhoto);
  if(product.hoverImage)product.hoverImage=replaceSugarPhoto(product.hoverImage);
  sugarData=JSON.stringify(product);
  updates.push(db.prepare('UPDATE products SET data=? WHERE id=? AND data=?').bind(sugarData,sugarId,sugarRow.data));
 }
 await db.batch([
  ...updates,
  db.prepare(`INSERT OR IGNORE INTO settings SELECT ?,?
   WHERE (? IS NULL OR EXISTS (SELECT 1 FROM products WHERE id=? AND data=?))
   AND (? IS NULL OR EXISTS (SELECT 1 FROM products WHERE id=? AND data=?))`)
   .bind(marker,'true',swanData,swanId,swanData,sugarData,sugarId,sugarData)
 ]);
}
async function addServingAndThermosCollection(db){
 const marker='serving_and_thermos_collection_v1';
 if(db.completedMigrations.has(marker))return;
 const photo=file=>'/table-service-'+file+'.jpg';
 const base={cat:'Vaisselle',sub:'Accessoires de table',brand:'',cost:0,stock:0,visible:true,
  featured:true,originalPrice:0,hoverPhoto:'none',variantKind:'color',variants:[],photos:[]};
 const option=(name,price,file,color)=>({
  name,price,img:photo(file),color,stock:0,cost:0,available:true
 });
 const sets=[option('Fleurs et cœur',2200,1681,'#c7a343'),option('Arabesques et strass',2200,1682,'#bc9839')];
 const floral=[option('Ivoire et doré',3800,1689,'#f4eddd'),option('Noir et doré',3800,1690,'#222222')];
 const thermos='Carafes isolantes (thermos)';
 const entries=[
  {...base,id:'ensemble-table-dore-deux-modeles',name:'Ensemble de table doré avec sucrier',price:2200,img:photo(1680),
   variantKind:'size',variants:sets,photos:sets.map(v=>v.img),
   desc:'Deux ensembles au choix, vendus séparément. Le modèle Fleurs et cœur et le modèle Arabesques et strass comprennent chacun un récipient transparent sur support, un sucrier avec couvercle et cuillère, et un porte-serviettes assorti.'},
  {...base,id:'plateau-service-dore-coquillage',name:'Plateau de service doré avec coupelles',price:7800,img:photo(1684),
   desc:'Ensemble sur plateau rectangulaire avec deux récipients à couvercle strié, des coupelles dorées et un porte-cuillères cygne.'},
  {...base,id:'ensemble-table-verre-moule',name:'Ensemble de table en verre moulé',price:850,img:photo(1686),
   desc:'Ensemble transparent comprenant une coupelle sur pied, un sucrier avec couvercle et un porte-serviettes en demi-lune.'},
  {...base,id:'duo-thermos-fleurs-poignees-dorees',name:'Duo de thermos à fleurs et poignées dorées',price:3800,img:photo(1691),sub:thermos,
   variantKind:'size',variants:floral,photos:floral.map(v=>v.img),
   desc:'Deux thermos assortis, un petit et un grand, à relief floral et poignée dorée. Duo ivoire ou noir au choix.'},
  {...base,id:'duo-thermos-noirs-canneles-boucles',name:'Duo de thermos noirs cannelés à boucles dorées',price:3800,img:photo(1693),sub:thermos,
   desc:'Deux thermos assortis, un petit et un grand, à corps noir cannelé. Poignées dorées et couvercles à double boucle.'},
  {...base,id:'boite-carree-bois-couvercle',name:'Boîte carrée en bois avec couvercle',price:600,img:photo(1711),
   desc:'Petite boîte carrée en bois clair, à angles arrondis et couvercle ajusté avec bouton central.'}
 ];
 await db.batch([
  ...entries.map(product=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(product.id,JSON.stringify(product))),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function addJarsAndFlowerThermos(db){
 const marker='jars_and_flower_thermos_v1';
 if(db.completedMigrations.has(marker))return;
 const photo=file=>'/table-bambou-'+file+'.jpg';
 const base={cat:'Vaisselle',sub:'Accessoires de table',brand:'',cost:0,stock:0,visible:true,
  featured:true,originalPrice:0,hoverPhoto:'none',variantKind:'color',variants:[],photos:[]};
 const choice=(name,price,file,color)=>({
  name,price,img:photo(file),color,stock:0,cost:0,available:true
 });
 const sugars=[choice('Avec anses',250,1707,'#f3efe5'),choice('Sans anses',250,1709,'#f3efe5')];
 const thermoses=[choice('Noir et doré',3800,1713,'#262524'),choice('Beige et doré',3800,1716,'#ddc4a8')];
 const entries=[
  {...base,id:'pot-argente-couvercle-charniere',name:'Pot argenté à couvercle à charnière',
   price:1200,img:photo(1704),photos:[photo(1705)],
   desc:'Pot rond en métal à finition argentée, avec couvercle basculant et bouton de préhension.'},
  {...base,id:'sucrier-blanc-deux-modeles',name:'Sucrier blanc avec couvercle',price:250,img:photo(1707),
   variantKind:'size',variants:sugars,photos:[photo(1709)],
   desc:'Sucrier blanc à couvercle, vendu à l’unité. Deux modèles au choix, avec deux anses ou sans anses.'},
  {...base,id:'duo-thermos-canneles-bouton-fleur',name:'Duo de thermos cannelés à bouton fleur',price:3800,img:photo(1717),
   sub:'Carafes isolantes (thermos)',variantKind:'size',variants:thermoses,photos:[...thermoses.map(v=>v.img),photo(1714)],
   desc:'Deux thermos assortis, un petit et un grand, dans le coloris choisi. Corps cannelé, anse et col dorés, couvercle avec bouton fleur. Finitions noire ou beige au choix.'},
  {...base,id:'pot-rond-verre-couvercle-bois',name:'Pot rond en verre à couvercle en bois',price:500,img:photo(1718),
   desc:'Petit pot bas en verre transparent, avec couvercle en bois clair et bouton rond.'},
  {...base,id:'sucrier-rond-bambou',name:'Sucrier rond en bambou',price:600,img:photo(1720),
   desc:'Sucrier cylindrique en bambou avec couvercle ajusté et bouton rond.'}
 ];
 await db.batch([
  ...entries.map(product=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(product.id,JSON.stringify(product))),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function addNewTimeSugarBowl(db){
 const marker='new_time_sugar_bowl_v1';
 if(db.completedMigrations.has(marker))return;
 const product={
  id:'sucrier-plastique-new-time',name:'Sucrier en plastique New Time',brand:'New Time',
  cat:'Vaisselle',sub:'Accessoires de table',price:250,originalPrice:0,cost:0,stock:0,
  visible:true,featured:true,hoverPhoto:'none',variantKind:'color',variants:[],
  img:'/sucrier-plastique-new-time.jpg',photos:[],
  desc:'Sucrier rond en plastique, avec corps ivoire strié et couvercle doré à bouton rond.'
 };
 await db.batch([
  db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(product.id,JSON.stringify(product)),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function refineTableCatalogue(db){
 const marker='table_catalogue_photo_and_sugar_v1';
 if(db.completedMigrations.has(marker))return;
 const edits=[];
 const update=(id,change)=>edits.push(db.prepare('UPDATE products SET data=json_patch(data,?) WHERE id=?').bind(JSON.stringify(change),id));
 const sugars='sucrier-blanc-deux-modeles';
 const row=await db.prepare('SELECT data FROM products WHERE id=?').bind(sugars).first();
 if(row){
  const old=JSON.parse(row.data);
  const model=old.variants?.find(v=>v.name==='Sans anses');
  const product={...old,id:'sucrier-blanc-sans-anses',name:'Sucrier blanc sans anses',
   img:model?.img||'/table-bambou-1709.jpg',price:model?.price??250,stock:model?.stock??0,cost:model?.cost??0,
   originalPrice:model?.originalPrice??0,visible:true,photos:[],variants:[],variantKind:'color',
   hoverPhoto:'none',hoverImage:'',desc:'Sucrier blanc sans anses, avec couvercle et bouton rond.'};
  edits.push(db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(product.id,JSON.stringify(product)));
  update(sugars,{visible:false});
 }
 update('pots-miel-abeille-dore',{hoverPhoto:'auto',hoverImage:'/table-miel-1672.jpg'});
 const swanId='porte-cuilleres-cygne-strass';
 const swan=await db.prepare('SELECT data FROM products WHERE id=?').bind(swanId).first();
 if(swan){
  const product=JSON.parse(swan.data);
  const photos={'/table-deco-1617.jpg':'/cygne-strass-cuillere-doree.jpg','/table-deco-1619.jpg':'/cygne-strass-cuillere-nacree.jpg'};
  const replace=img=>photos[img]||img;
  update(swanId,{variants:product.variants.map(v=>({...v,img:replace(v.img)})),photos:(product.photos||[]).map(replace)});
 }
 await db.batch([...edits,db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')]);
}
async function addHoneyJars(db){
 const marker='honey_jars_v1';
 if(db.completedMigrations.has(marker))return;
 const photo=id=>'/pot-miel-'+id+'.jpg';
 const variants=[['Honey',1735],['Sweet Bees',1726],['Sweet Honey','sh']].map(([name,id])=>({
  name,img:photo(id),price:350,originalPrice:0,stock:0,cost:0,color:'#dcaa28',available:true
 }));
 const entries=[
  ['mini-tajine-blanc-relief','Mini-tajine blanc à relief',150,1724,[],
   'Petit récipient blanc à motifs en relief, avec couvercle conique.'],
  ['pot-miel-abeille-blanc-bois','Pot à miel Abeille blanc avec cuillère en bois',1300,1730,[],
   'Pot blanc en forme d’abeille avec couvercle et cuillère à miel en bois.'],
  ['pots-miel-imprimes','Pot à miel imprimé avec cuillère',350,1736,[1735,1726,'sh',1734],
   'Pot transparent à couvercle blanc et cuillère jaune. Trois motifs au choix, vendus à l’unité.',variants],
  ['pot-miel-verre-relief-bois','Pot à miel en verre à relief et bois',1250,1737,[1738],
   'Pot en verre texturé avec socle et couvercle en bois, accompagné d’une cuillère à miel en bois.']
 ];
 await db.batch([
  ...entries.map(([id,name,price,cover,gallery,desc,variants=[]])=>{
   const product={id,name,price,img:photo(cover),photos:gallery.map(photo),desc,variants,variantKind:variants.length?'size':'color',
    brand:'',cat:'Vaisselle',sub:'Accessoires de table',stock:0,cost:0,originalPrice:0,visible:true,featured:true,hoverPhoto:'none'};
   return db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(id,JSON.stringify(product));
  }),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function addHeartBoxAndThermosSets(db){
 const marker='heart_box_thermos_sets_v1';
 if(db.completedMigrations.has(marker))return;
 const base={brand:'',cat:'Vaisselle',stock:0,cost:0,originalPrice:0,visible:true,featured:true};
 const thermos=(id,name,price,colors,desc)=>{
  const variants=colors.map(([name,file,color])=>({
   name,img:`/${id}-${file}.jpg`,color,price,stock:0,cost:0,originalPrice:0,available:true
  }));
  return {...base,id,name,price,desc,sub:'Carafes isolantes (thermos)',variantKind:'size',variants,
   img:`/${id}-ensemble.jpg`,photos:variants.map(v=>v.img),hoverPhoto:'none'};
 };
 const products=[
  {...base,id:'boite-coeur-verre-noeud',name:'Boîte cœur en verre avec nœud',price:500,
   sub:'Accessoires de table',variantKind:'color',variants:[],img:'/boite-coeur-verre-fermee.jpg',
   photos:['/boite-coeur-verre-ouverte.jpg','/boite-coeur-verre-dessus.jpg'],hoverPhoto:'0',
   desc:'Petite boîte en verre transparent en forme de cœur, avec des parois striées et un nœud en relief sur le couvercle.'},
  thermos('thermos-duo-grille-doree','Duo de thermos à motif géométrique doré',3950,
   [['Noir et or','noir','#222222'],['Gris bleuté et or','gris','#858c9b']],
   'Deux thermos assortis avec motif géométrique, anses et couvercles dorés. Duo disponible en noir ou en gris bleuté.'),
  thermos('thermos-duo-poignees-bois','Duo de thermos à poignées effet bois',3800,
   [['Beige','beige','#d9c6a0'],['Blanc','blanc','#f2eee4']],
   'Deux thermos assortis au corps plissé et aux poignées effet bois. Duo disponible en beige ou en blanc.')
 ];
 await db.batch([
  ...products.map(p=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(p.id,JSON.stringify(p))),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function addInsulatedCarafeDuos(db){
 const marker='insulated_carafe_duos_v1';
 if(db.completedMigrations.has(marker))return;
 const base={brand:'',cat:'Vaisselle',sub:'Carafes isolantes (thermos)',stock:0,cost:0,originalPrice:0,
  visible:true,featured:true,variantKind:'color',variants:[],photos:[],hoverPhoto:'none'};
 const photo=id=>'/carafes-duo-'+id+'.jpg';
 const duos=[
  ['thermos-duo-blanc-poignee-inclinee','Duo de thermos blancs à poignées inclinées',3800,56,
   'Deux thermos blancs assortis, à corps lisse et poignées inclinées effet bois.'],
  ['thermos-duo-cannele-medaillon','Duo de thermos beiges cannelés à médaillons café',4500,57,
   'Deux thermos beiges cannelés à médaillons noirs et dorés et à couvercles dorés.'],
  ['thermos-duo-frise-etoilee','Duo de thermos beiges à motif étoilé',5600,59,
   'Deux thermos beiges assortis, avec un motif étoilé vertical, des anses dorées et des boutons de couvercle facettés.'],
  ['thermos-duo-motifs-floraux','Duo de thermos crème à motifs floraux dorés',4500,61,
   'Deux thermos crème de tailles différentes, ornés de panneaux floraux dorés et de boutons dorés.'],
  ['thermos-duo-oiseaux-dores','Duo de thermos taupe à oiseaux dorés',6500,62,
   'Deux thermos taupe de tailles différentes, avec une frise étoilée et des couvercles surmontés d’oiseaux dorés.'],
  ['thermos-duo-tulipes','Duo de thermos crème à tulipes dorées',4500,63,
   'Deux thermos crème à silhouette évasée, ornés de tulipes dorées en relief.'],
  ['thermos-duo-mosaique','Duo de thermos à décor mosaïque',12500,67,
   'Deux thermos ivoire assortis à décor mosaïque multicolore, avec becs, anses et couvercles dorés.']
 ].map(([id,name,price,image,desc])=>({...base,id,name,price,img:photo(image),desc}));
 const variants=[['Beige',54,'#dfc9a5'],['Blanc',55,'#f2eee4']].map(([name,image,color])=>({
  name,img:photo(image),color,price:null,stock:0,cost:0,originalPrice:0,available:true
 }));
 duos.unshift({...base,id:'thermos-duo-lisse-poignee-droite',name:'Duo de thermos lisses à poignées droites effet bois',
  price:null,img:photo(53),variantKind:'size',variants,photos:variants.map(v=>v.img),
  desc:'Deux thermos assortis, à corps lisse et poignées droites effet bois. Duo disponible en beige ou en blanc.'});
 await db.batch([
  ...duos.map(p=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(p.id,JSON.stringify(p))),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function addDecoratedThermosAndBowSet(db){
 const marker='decorated_thermos_bow_set_v1';
 if(db.completedMigrations.has(marker))return;
 const base={brand:'',cat:'Vaisselle',sub:'Carafes isolantes (thermos)',stock:0,cost:0,originalPrice:0,
  visible:true,featured:true,variantKind:'color',variants:[],photos:[],hoverPhoto:'none'};
 const photo=id=>'/thermos-decor-'+id+'.jpg';
 const variant=(name,img,price,color,stock=0)=>({name,img,price,color,stock,cost:0,originalPrice:0,available:true});
 const patternOptions=[
  variant('Motif floral central',photo(65),8500,'#f6eee1'),
  variant('Frises dentelle',photo(66),8500,'#f0e4cb')
 ];
 const alphaOptions=[
  variant('Crème et argenté',photo(69),12500,'#e7dfca'),
  variant('Doré et argenté',photo(70),12500,'#c99c45')
 ];
 const entries=[
  {...base,id:'duo-thermos-blanc-dore-a-pointe',name:'Duo de thermos blancs et dorés à couvercles pointus',price:8500,
   img:photo(64),photos:patternOptions.map(v=>v.img),variantKind:'size',variants:patternOptions,
   desc:'Deux thermos blancs et dorés assortis, avec un décor floral central ou deux frises façon dentelle.'},
  {...base,id:'duo-thermos-alpha',name:'Duo de thermos Alpha à col argenté ajouré',brand:'Alpha',price:12500,
   img:photo(68),photos:alphaOptions.map(v=>v.img),variantKind:'size',variants:alphaOptions,
   desc:'Deux thermos Alpha de tailles différentes, avec col ajouré et anses argentées. Finition crème et argentée ou dorée et argentée.'},
  {...base,id:'duo-thermos-losanges-dores',name:'Duo de thermos blancs à losanges dorés',price:13500,img:photo(74),
   desc:'Deux thermos blancs assortis, à bande verticale de losanges et anses angulaires dorées.'},
  {...base,id:'duo-thermos-couronnes-dorees',name:'Duo de thermos dorés à couronnes',price:15000,img:photo(75),
   photos:[photo(76)],hoverPhoto:'0',
   desc:'Deux thermos dorés de tailles différentes, avec boutons en forme de couronne et bases à décor floral. La galerie montre aussi l’intérieur.'}
 ];
 const bowId='ensemble-table-noir-dore-noeuds';
 const row=await db.prepare('SELECT data FROM products WHERE id=?').bind(bowId).first();
 const updates=entries.map(p=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(p.id,JSON.stringify(p)));
 if(row){
  const bow=JSON.parse(row.data);
  const variants=bow.variants?.length?bow.variants:[
   {...variant('Noir et doré',bow.img,bow.price,'#222222',bow.stock),cost:bow.cost??0,originalPrice:bow.originalPrice??0}
  ];
  if(!variants.some(v=>v.name==='Blanc et doré')){
   const updated={...bow,name:'Ensemble de table à nœuds dorés',variantKind:'size',
    variants:[...variants,variant('Blanc et doré',photo(90),2800,'#f1e8d8')],
    photos:[...new Set([...(bow.photos||[]),photo(90)])],
    desc:'Porte-cuillères, sucrier avec couvercle et porte-serviettes assortis, ornés de nœuds dorés. Ensemble disponible en noir et doré ou en blanc et doré.'};
   updates.push(db.prepare('UPDATE products SET data=? WHERE id=? AND data=?').bind(JSON.stringify(updated),bowId,row.data));
   updates.push(db.prepare('INSERT OR IGNORE INTO settings SELECT ?, ? WHERE EXISTS (SELECT 1 FROM products WHERE id=? AND data=?)')
    .bind(marker,'true',bowId,JSON.stringify(updated)));
  }else updates.push(db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true'));
 }else{
  updates.push(db.prepare('INSERT OR IGNORE INTO settings SELECT ?, ? WHERE NOT EXISTS (SELECT 1 FROM products WHERE id=?)')
   .bind(marker,'true',bowId));
 }
 await db.batch(updates);
}
async function addDomeAndOrnateThermosDuos(db){
 const marker='dome_ornate_thermos_duos_v1';
 if(db.completedMigrations.has(marker))return;
 const photo=id=>'/thermos-finitions-'+id+'.jpg';
 const base={brand:'',cat:'Vaisselle',sub:'Carafes isolantes (thermos)',stock:0,cost:0,originalPrice:0,
  visible:true,featured:true,variantKind:'size',hoverPhoto:'none'};
 const duos=[
  {id:'duo-thermos-couvercles-dome',name:'Duo de thermos à couvercles bombés',cover:'dome',choices:[
   ['Beige mat et doré',72,'#d6c39d',null],
   ['Doré miroir',73,'#bc8d36',null],
   ['Ivoire brillant et doré',94,'#f3ead6',null],
   ['Ivoire et argenté',81,'#b5b7b8',13500]
  ],desc:'Deux thermos assortis, un petit et un grand, avec des couvercles bombés à bouton boule. La finition ivoire et argentée est à 13 500 DA. Les autres prix sont à confirmer.'},
  {id:'duo-thermos-col-orne',name:'Duo de thermos à col orné',cover:'orne',choices:[
   ['Feuilles argentées',78,'#b7b9bb',null],
   ['Feuilles dorées',79,'#bc9548',null],
   ['Arabesques dorées',80,'#bc9548',16500],
   ['Effet brossé argenté',84,'#b7b9bb',null],
   ['Effet brossé doré',85,'#bc9548',null],
   ['Arabesques argentées',95,'#b7b9bb',null]
  ],desc:'Deux thermos assortis, un petit et un grand, avec un col en relief et des décors dorés ou argentés. La finition à arabesques dorées est à 16 500 DA. Les autres prix sont à confirmer.'}
 ];
 await db.batch([
  ...duos.map(({id,name,cover,choices,desc})=>{
   const variants=choices.map(([name,image,color,price])=>({
    name,img:photo(image),color,price,stock:0,cost:0,originalPrice:0,available:true
   }));
   const product={...base,id,name,desc,img:photo(cover),price:null,variants,photos:variants.map(v=>v.img)};
   return db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(id,JSON.stringify(product));
  }),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function addThreeServingCarafes(db){
 const marker='three_serving_carafes_v1';
 if(db.completedMigrations.has(marker))return;
 const base={brand:'',cat:'Vaisselle',stock:0,cost:0,originalPrice:0,visible:true,featured:true,
  variantKind:'color',variants:[],photos:[],hoverPhoto:'none'};
 const products=[
  {...base,id:'duo-thermos-ivoire-anses-transparentes',name:'Duo de thermos ivoire à anses transparentes',
   sub:'Carafes isolantes (thermos)',price:18000,img:'/service-carafe-86.jpg',
   desc:'Deux thermos ivoire nacré à couvercles facettés et détails argentés. Le modèle rond a une poignée supérieure et le modèle élancé une anse latérale.'},
  {...base,id:'theiere-blanche-rose-doree',name:'Théière blanche à rose dorée',
   sub:'Théières',price:2200,img:'/service-carafe-92.jpg',
   desc:'Théière blanche à corps strié, ornée d’une rose dorée en relief, avec bec, anse et bouton dorés.'},
  {...base,id:'carafe-verre-spirale-doree',name:'Carafe en verre à spirale dorée',
   sub:'Carafes, bouteilles et brocs',price:2500,img:'/service-carafe-88.jpg',
   desc:'Carafe ronde en verre strié, avec médaillon en spirale, pied, anse et couvercle dorés.'}
 ];
 await db.batch([
  ...products.map(p=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(p.id,JSON.stringify(p))),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function addGlassAndCondimentSets(db){
 const marker='glass_and_condiment_sets_v1';
 if(db.completedMigrations.has(marker))return;
 const base={brand:'',cat:'Vaisselle',sub:'Accessoires de table',price:null,stock:0,cost:0,originalPrice:0,
  visible:true,featured:true,variantKind:'color',variants:[],hoverPhoto:'none'};
 const photo=id=>'/table-groupes-'+id+'.jpg';
 const choice=(name,id,price=null)=>({name,img:photo(id),price,color:'#e7dfd2',stock:0,cost:0,originalPrice:0,available:true});
 const products=[
  {...base,id:'tajine-service-verre-facette',name:'Tajine de présentation en verre facetté',
   img:photo(1697),photos:[photo(1698),photo(1699)],variantKind:'size',
   variants:[choice('Petites facettes',1698),choice('Grandes facettes',1699)],
   desc:'Coupelle de présentation en verre transparent avec couvercle conique. Deux motifs de facettes au choix.'},
  {...base,id:'huilier-pot-fleurs-oiseau',name:'Huilier et pot à décor floral',
   img:photo(1701),photos:[photo(1702),photo(1696)],variantKind:'size',
   variants:[choice('Huilier',1702,2200),choice('Pot avec couvercle',1696)],
   desc:'Huilier à bec verseur avec décor de fleurs et d’oiseau, et pot assorti avec couvercle. Le prix de 2 200 DA correspond à l’huilier.'},
  {...base,id:'ensemble-table-no-place-like-home',name:'Ensemble de table No Place Like Home',
   img:photo(1591),photos:[photo(1592),photo(1593),photo(1594)],hoverPhoto:'0',
   desc:'Ensemble crème avec service à condiments sur support en bois, pichet et théière. Les deux premières vues montrent les faces du service à condiments, côté sel puis côté poivre.'}
 ];
 await db.batch([
  ...products.map(p=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(p.id,JSON.stringify(p))),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function addHeartSpoonHolders(db){
 const marker='heart_spoon_holders_v1';
 if(db.completedMigrations.has(marker))return;
 const id='porte-cuilleres-dores-coeur-strass';
 const variants=['Fleur et petites feuilles','Grande fleur et feuillage','Fleur à pétales allongés','Fleurs de calla ajourées']
  .map((name,i)=>({name,img:`/porte-cuilleres-coeur-${i+1}.jpg`,price:null,color:'#c6a047',cost:0,stock:0,originalPrice:0,available:true}));
 const spoon='/porte-cuilleres-coeur-detail.jpg';
 const p={id,name:'Porte-cuillères doré avec cuillères cœur à strass',brand:'',cat:'Vaisselle',sub:'Accessoires de table',
  price:null,stock:0,cost:0,originalPrice:0,visible:true,featured:true,variantKind:'size',variants,
  img:'/porte-cuilleres-coeur-ensemble.jpg',photos:[...variants.map(v=>v.img),spoon],hoverPhoto:'4',
  desc:'Quatre modèles de porte-cuillères au choix. Chaque modèle est présenté avec les mêmes cuillères dorées, à manche en forme de cœur serti de strass.'};
 await db.batch([
  db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(id,JSON.stringify(p)),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function refineAnnotatedTableProducts(db){
 const marker='annotated_table_products_v1';
 if(db.completedMigrations.has(marker))return;
 const statements=[];
 const match=[];
 async function update(id,change){
  const row=await db.prepare('SELECT data FROM products WHERE id=?').bind(id).first();
  if(!row)return;
  const updated=JSON.stringify(change(JSON.parse(row.data)));
  statements.push(db.prepare('UPDATE products SET data=? WHERE id=? AND data=?').bind(updated,id,row.data));
  match.push([id,updated]);
 }
 for(const [id,img] of [
  ['coffret-verres-medaillons-dores-12','/verre-medaillon-dore-seul.jpg'],
  ['coffret-verres-rosace-doree-12','/verre-rosace-doree-seul.jpg']
 ]){
  await update(id,p=>({...p,img,photos:[...new Set([p.img,...(p.photos||[])].filter(Boolean))]}));
 }
 await update('porte-cuilleres-cygne-dore',p=>{
  const replacements={
   '/table-cygne-1609.jpg':'/cygne-cuillere-medaillons-detail.jpg',
   '/table-cygne-papillon-six.jpg':'/cygne-cuillere-papillon-detail.jpg',
   '/table-cygne-1610.jpg':'/cygne-cuillere-papillon-detail.jpg',
   '/table-deco-small.jpg':'/cygne-cuillere-papillon-sculpte-detail.jpg'
  };
  const replace=img=>replacements[img]||img;
  return {...p,img:'/cygnes-vue-rapprochee.jpg',variants:p.variants.map(v=>({...v,img:replace(v.img)})),
   photos:[...new Set((p.photos||[]).map(replace))],hoverImage:replace(p.hoverImage)};
 });
 await update('ensemble-table-noir-dore-noeuds',p=>({...p,
  desc:'Porte-cuillères, sucrier avec couvercle et porte-serviettes à nœuds dorés. Le modèle noir et doré comprend six cuillères noir et doré et une cuillère entièrement dorée.'}));
 await update('porte-cuilleres-dores-coeur-strass',p=>({...p,
  name:'Porte-cuillères doré avec 6 cuillères cœur à strass',
  desc:'Quatre modèles de porte-cuillères au choix. Chaque modèle comprend six cuillères dorées avec un cœur serti de strass au bout du manche.'}));
 await update('ensemble-table-no-place-like-home',p=>({...p,name:'Service à condiments No Place Like Home',
  img:'/condiments-face-dos.jpg',photos:['/table-groupes-1591.jpg','/table-groupes-1592.jpg'],hoverPhoto:'none',hoverImage:'',
  desc:'Huilier, vinaigrier, salière et poivrière sur support en bois. La vue principale montre les deux faces du même service.'}));
 const collection={brand:'',cat:'Vaisselle',price:null,stock:0,cost:0,originalPrice:0,visible:true,featured:true,
  variantKind:'color',variants:[],photos:[],hoverPhoto:'none'};
 for(const p of [
  {...collection,id:'pichet-no-place-like-home',name:'Pichet No Place Like Home',sub:'Carafes, bouteilles et brocs',
   img:'/table-groupes-1593.jpg',desc:'Pichet crème à anse arrondie, avec inscription Pitcher et No Place Like Home.'},
  {...collection,id:'theiere-no-place-like-home',name:'Théière No Place Like Home',sub:'Théières',
   img:'/table-groupes-1594.jpg',desc:'Théière crème avec couvercle, anse et inscription Tea et No Place Like Home.'}
 ])statements.push(db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(p.id,JSON.stringify(p)));
 const condition=match.length?' WHERE '+match.map(()=> 'EXISTS (SELECT 1 FROM products WHERE id=? AND data=?)').join(' AND '):'';
 statements.push(db.prepare('INSERT OR IGNORE INTO settings SELECT ?,?'+condition).bind(marker,'true',...match.flat()));
 await db.batch(statements);
}
async function zoomFacetedTagines(db){
 const marker='zoom_faceted_tagines_v1';
 if(db.completedMigrations.has(marker))return;
 await db.batch([
  db.prepare("UPDATE products SET data=json_set(data,'$.img',?) WHERE id=? AND json_extract(data,'$.img')=?")
   .bind('/tajines-verre-vue-rapprochee.jpg','tajine-service-verre-facette','/table-groupes-1697.jpg'),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function addDecoratedTrivets(db){
 const marker='decorated_trivets_v1';
 if(db.completedMigrations.has(marker))return;
 const variants=[
  ['Mocha',1993,'#a66f4b'],['Christmas Cocktail',1994,'#b33924'],
  ['But First Coffee',1995,'#e49526'],['Lavande provençale',1996,'#83719b'],
  ['Coffee Premium Quality',1997,'#93382a']
 ].map(([name,photo,color])=>({
  name,img:`/dessous-de-plat-${photo}.jpg`,color,price:650,stock:0,cost:0,originalPrice:0,available:true
 }));
 const product={id:'dessous-de-plat-illustres',name:'Dessous-de-plat illustré',brand:'',cat:'Vaisselle',
  sub:'Accessoires de table',price:650,stock:0,cost:0,originalPrice:0,visible:true,featured:true,
  variantKind:'size',variants,img:'/dessous-de-plat-cinq-motifs.jpg',photos:variants.map(v=>v.img),hoverPhoto:'none',
  desc:'Dessous-de-plat décoratif percé pour être suspendu. Cinq motifs au choix, vendus à l’unité.'};
 await db.batch([
  db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(product.id,JSON.stringify(product)),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function refreshTrivetCover(db){
 const marker='trivet_cover_v1';
 if(db.completedMigrations.has(marker))return;
 await db.batch([
  db.prepare("UPDATE products SET data=json_set(data,'$.img',?) WHERE id=? AND json_extract(data,'$.img')=?")
   .bind('/dessous-de-plat-cinq-motifs.jpg','dessous-de-plat-illustres','/dessous-de-plat-motifs.jpg'),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function addBambooTileTrivets(db){
 const marker='bamboo_tile_trivets_v1';
 if(db.completedMigrations.has(marker))return;
 const variants=[
  ['Rosace jaune et bleu',1999,'#c9a42f'],['Fleur turquoise et corail',2000,'#509bb7'],
  ['Fleurs rouges et bleu nuit',2001,'#243b70'],['Étoile rouge et crème',2002,'#a44234'],
  ['Arabesques bleues et jaunes',2003,'#2f599d'],['Ornement orange et bleu',2004,'#d28241']
 ].map(([name,photo,color])=>({
  name,img:`/dessous-bambou-${photo}.jpg`,color,price:700,stock:0,cost:0,originalPrice:0,available:true
 }));
 const product={id:'dessous-de-plat-bambou-ceramique',name:'Dessous-de-plat rond en bambou et céramique',
  brand:'',cat:'Vaisselle',sub:'Accessoires de table',price:700,stock:0,cost:0,originalPrice:0,visible:true,featured:true,
  variantKind:'size',variants,img:'/dessous-bambou-motifs.jpg',photos:variants.map(v=>v.img),hoverPhoto:'none',
  desc:'Dessous-de-plat rond en bambou avec carreau de céramique décoré et poignée percée pour le suspendre. Six motifs au choix, vendus à l’unité.'};
 await db.batch([
  db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(product.id,JSON.stringify(product)),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function addSquareBambooTrivets(db){
 const marker='square_bamboo_trivets_v1';
 if(db.completedMigrations.has(marker))return;
 const variants=[
  ['Rosace rouge et bleu nuit',2005,'#243e85'],['Fleur terracotta et turquoise',2006,'#a86549'],
  ['Marguerite bleue',2007,'#6998cb'],['Fleur bleue sur fond ocre',2008,'#c9a768'],
  ['Arabesques vert olive',2009,'#657347'],['Fleur turquoise et corail',2010,'#5492a7']
 ].map(([name,photo,color])=>({
  name,img:`/dessous-bambou-carre-${photo}.jpg`,color,price:700,stock:0,cost:0,originalPrice:0,available:true
 }));
 const product={id:'dessous-de-plat-carre-bambou-ceramique',name:'Dessous-de-plat carré en bambou et céramique',
  brand:'',cat:'Vaisselle',sub:'Accessoires de table',price:700,stock:0,cost:0,originalPrice:0,visible:true,featured:true,
  variantKind:'size',variants,img:'/dessous-bambou-carre-motifs.jpg',photos:variants.map(v=>v.img),hoverPhoto:'none',
  desc:'Dessous-de-plat carré en bambou, avec carreau de céramique décoré et poignée percée. Six motifs au choix, vendus à l’unité.'};
 await db.batch([
  db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(product.id,JSON.stringify(product)),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function addGoldDecorAndStorage(db){
 const marker='gold_decor_and_storage_v1';
 if(db.completedMigrations.has(marker))return;
 const photo=id=>'/decoration-rangement-'+id+'.jpg';
 const decor=[
  ['cerises-dorees-verticales-socle-noir','Statuette cerises dorées verticale sur socle noir',3850,2012,'Branche de cerises dorées à finition brillante, disposée sur un socle noir.',2011],
  ['cerises-dorees-horizontales-socle-noir','Statuette cerises dorées horizontale sur socle noir',4200,2013,'Branche de cerises dorées à finition brillante, disposée sur un socle noir allongé.',2011],
  ['cerises-dorees-socle-dore','Statuette cerises dorées sur socle doré',3500,2014,'Branche de cerises dorées à finition brillante, sur socle doré.'],
  ['grenades-dorees-socle-dore','Statuette grenades dorées sur socle doré',3950,2015,'Branche de grenades dorées, avec grains en relief et socle assorti.'],
  ['petit-pot-decoratif-dore','Petit pot décoratif doré',650,2016,'Petit pot arrondi à finition dorée brillante et intérieur noir.'],
  ['pomme-doree-decorative','Statuette pomme dorée texturée',900,2017,'Pomme dorée texturée avec feuille et socle assortis.']
 ];
 const storage=[
  ['six-bocaux-verre-etagere-bambou','Set de 6 bocaux en verre sur étagère en bambou',4500,2018,'Six bocaux transparents à couvercles en bambou, avec étagère à deux niveaux.'],
  ['ensemble-rangement-marbre-blanc-dore','Ensemble de rangement effet marbre blanc et doré',11000,2019,'Sept bocaux, deux bouteilles et leur support doré à deux niveaux. Finition effet marbre blanc et doré.'],
  ['trois-pots-epices-cuilleres-bambou','Set de 3 pots à épices avec cuillères et support en bambou',2500,2025,'Trois pots à épices transparents, chacun avec son couvercle et sa cuillère, sur un support en bambou.']
 ];
 const entries=(items,cat,sub)=>items.map(([id,name,price,image,desc,extra])=>({
  id,name,price,cat,sub,desc,img:photo(image),photos:extra?[photo(image),photo(extra)]:[photo(image)],
  brand:'',stock:0,cost:0,originalPrice:0,visible:true,featured:true,variants:[],hoverPhoto:'none'
 }));
 const items=[...entries(decor,'Maison','Objets décoratifs'),...entries(storage,'Rangement de cuisine','Bocaux et pots')];
 await db.batch([
  ...items.map(item=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(item.id,JSON.stringify(item))),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function updateGoldDecorPhotos(db){
 const marker='gold_decor_white_photos_v1';
 if(db.completedMigrations.has(marker))return;
 const photos=[2011,2012,2013,2014,2015,2016,2017,2018,2019,2025];
 await db.batch([
  ...photos.map(id=>{
   const oldPath=JSON.stringify('/decoration-rangement-'+id+'.jpg');
   const newPath=JSON.stringify('/decoration-rangement-'+id+'-fond-blanc.jpg');
   return db.prepare('UPDATE products SET data=replace(data,?,?) WHERE instr(data,?)>0').bind(oldPath,newPath,oldPath);
  }),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function arrangeIllustratedTrivets(db){
 const marker='illustrated_trivet_cover_v2';
 if(db.completedMigrations.has(marker))return;
 await db.batch([
  db.prepare("UPDATE products SET data=json_set(data,'$.img',?) WHERE id=? AND json_extract(data,'$.img')=?")
   .bind('/dessous-de-plat-cinq-motifs-rapproches.jpg','dessous-de-plat-illustres','/dessous-de-plat-cinq-motifs.jpg'),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function addRingGlassModelsAndPadella(db){
 const marker='ring_glass_models_padella_v1';
 if(db.completedMigrations.has(marker))return;
 const variants=[
  ['Losanges dorés',1860,'#b6804a'],
  ['Mosaïque multicolore',1859,'#a73741'],
  ['Rosaces bleues',1861,'#388bab']
 ].map(([name,id,color])=>({
  name,color,price:2950,img:'/coffret-motifs-anneau-'+id+'.jpg',stock:0,cost:0,originalPrice:0,available:true
 }));
 const base={stock:0,cost:0,originalPrice:0,visible:true,featured:true,hoverPhoto:'none'};
 const glass={...base,id:'coffret-verres-anneau-12-motifs',name:'Coffret de 12 verres à anneau décoré',
  brand:'',cat:'Vaisselle',sub:'Verres',price:2950,variantKind:'size',variants,img:'/coffret-verres-anneau-trois-modeles.jpg',
  photos:variants.map(v=>v.img),desc:'Coffret de 12 verres assortis du même motif, à choisir parmi trois modèles.'};
 const padella={...base,id:'casserole-padella-14-cm',name:'Casserole Padella antiadhérente 14 cm',brand:'Padella',
  cat:'Cuisson',sub:'Casseroles',price:1200,img:'/casserole-padella-14-cm.jpg',photos:['/padella-14-etiquette.jpg'],
  desc:'Casserole noire de 14 cm avec bec verseur, manche noir et revêtement antiadhérent Xylan.',variants:[]};
 await db.batch([
  db.prepare("UPDATE products SET data=json_set(data,'$.img',?,'$.photos',json(?)) WHERE id=? AND json_extract(data,'$.img')=? AND json_extract(data,'$.photos')=?")
   .bind('/tea-studio-1565.jpg',JSON.stringify(['/tea-studio-1570.jpg']),'verres-anse-fleurs-dorees-6','/tea-studio-1570.jpg',JSON.stringify(['/tea-studio-1565.jpg'])),
  ...[glass,padella].map(product=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(product.id,JSON.stringify(product))),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function refineAnnotatedProductPhotos(db){
 const marker='annotated_product_photos_v3';
 if(db.completedMigrations.has(marker))return;
 const replaceImage=db.prepare('UPDATE products SET data=replace(data,?,?) WHERE id=? AND instr(data,?)>0');
 const cover=db.prepare("UPDATE products SET data=json_set(data,'$.img',?) WHERE id=? AND json_extract(data,'$.img')=?");
 const resize=[
  ['petit-pot-decoratif-dore','decoration-rangement-2016-fond-blanc','petit-pot-dore-reflets'],
  ['dessous-de-plat-illustres','dessous-de-plat-cinq-motifs-rapproches','dessous-de-plat-centre-agrandi'],
  ['coffret-verres-anneau-12-motifs','coffret-verres-anneau-trois-modeles','coffret-verres-anneau-verre-clair'],
  ...[1859,1860,1861].map(id=>['coffret-verres-anneau-12-motifs','coffret-motifs-anneau-'+id,'verre-anneau-fond-blanc-'+id])
 ];
 await db.batch([
  ...resize.map(([id,oldPath,newPath])=>{
   const oldImage=JSON.stringify('/'+oldPath+'.jpg');
   return replaceImage.bind(oldImage,JSON.stringify('/'+newPath+'.jpg'),id,oldImage);
  }),
  cover.bind('/ensemble-noeuds-deux-modeles.jpg','ensemble-table-noir-dore-noeuds','/table-deco-1676.jpg'),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function addStainlessCookware(db){
 const marker='stainless_cookware_collection_v1';
 if(db.completedMigrations.has(marker))return;
 const base={cat:'Cuisson',stock:0,cost:0,originalPrice:0,visible:true,featured:true,hoverPhoto:'none'};
 const variants=[[14,2100],[16,2500],[18,2950]].map(([diameter,price])=>({
  name:diameter+' cm',size:diameter+' cm',price,color:'#b8b8b8',
  img:'/casserole-inoxriv-'+diameter+'-cm.jpg',stock:0,cost:0,originalPrice:0,available:true
 }));
 const stockpots={...base,id:'lot-trois-faitouts-inox-couvercles',name:'Lot de 3 faitouts inox avec couvercles',brand:'',
  sub:'Faitouts et marmites',price:15000,img:'/lot-trois-faitouts-inox.jpg',photos:['/faitout-inox-couvercle-boule.jpg'],
  desc:'Trois faitouts en inox poli de tailles différentes, vendus ensemble. Chaque faitout a deux anses et son couvercle en inox à bouton boule.',variants:[]};
 const pans={...base,id:'casserole-inoxriv-io-scelgo-bio',name:'Casserole Inoxriv Io Scelgo Bio',brand:'Inoxriv',sub:'Casseroles',
  price:2100,img:'/casseroles-inoxriv-trois-tailles.jpg',photos:variants.map(v=>v.img),variantKind:'size',variants,
  desc:'Casserole arrondie en inox avec manche fil, fabriquée en Italie. Trois diamètres au choix, vendue à l’unité.',
  specs:'Diamètres : 14, 16 ou 18 cm.'};
 await db.batch([
  ...[stockpots,pans].map(product=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(product.id,JSON.stringify(product))),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function removePadellaRawPhoto(db){
 const marker='padella_studio_only_v1';
 if(db.completedMigrations.has(marker))return;
 await db.batch([
  db.prepare(`UPDATE products SET data=json_set(data,'$.photos',json(
   (SELECT json_group_array(value) FROM json_each(data,'$.photos') WHERE value<>?)
  )) WHERE id=?`).bind('/padella-14-etiquette.jpg','casserole-padella-14-cm'),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function addFloralDrinkDispensers(db){
 const marker='floral_drink_dispensers_v1';
 if(db.completedMigrations.has(marker))return;
 const products=[
  ['distributeur-floral-finition-doree','Distributeur de boissons floral à finition dorée','dore',
   ['Orchidées et feuillage bleu','Bouquet beige et gris'],'#bf9645'],
  ['distributeur-floral-effet-bois','Distributeur de boissons floral à finition effet bois','bois',
   ['Bouquet de petites fleurs','Grandes fleurs crème'],'#72513e']
 ].map(([id,name,key,motifs,color])=>{
  const photo=n=>'/distributeur-floral-'+key+'-'+n+'.jpg';
  return {
   id,name,brand:'',cat:'Vaisselle',sub:'Carafes isolantes (thermos)',price:null,stock:0,cost:0,originalPrice:0,
   visible:true,featured:true,hoverPhoto:'none',variantKind:'size',img:photo(1),photos:[2,3,4,5].map(photo),
   variants:motifs.map((name,index)=>({name,color,img:photo(index+2),price:null,stock:0,cost:0,originalPrice:0,available:true})),
   desc:'Distributeur de boissons à décor floral, avec robinet, grille d’égouttage et plaques interchangeables.',
   specs:'Deux motifs floraux au choix.\nPlaques : café, thé et lait.'
  };
 });
 await db.batch([
  ...products.map(product=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(product.id,JSON.stringify(product))),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function addSilverDrinkDispenser(db){
 const marker='silver_drink_dispenser_capacity_v1';
 if(db.completedMigrations.has(marker))return;
 const capacity='Contenance : 1,9 L.';
 const photo=n=>'/distributeur-floral-argent-'+n+'.jpg';
 const product={
  id:'distributeur-floral-finition-argentee',name:'Distributeur de boissons floral à finition argentée',brand:'',
  cat:'Vaisselle',sub:'Carafes isolantes (thermos)',price:null,stock:0,cost:0,originalPrice:0,
  visible:true,featured:true,hoverPhoto:'none',variantKind:'size',img:photo(1),photos:[2,3,4,5].map(photo),
  variants:['Fleurs crème et feuillage bleu','Fleurs blanches et feuillage bleu nuit'].map((name,index)=>({
   name,color:'#a4a5a7',img:photo(index+2),price:null,stock:0,cost:0,originalPrice:0,available:true
  })),
  desc:'Distributeur de boissons à décor floral, avec robinet, grille d’égouttage et plaques interchangeables.',
  specs:[capacity,'Deux motifs floraux au choix.','Plaques : café, thé et lait.'].join('\n')
 };
 await db.batch([
  db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(product.id,JSON.stringify(product)),
  db.prepare(`UPDATE products SET data=json_set(data,'$.specs',
   CASE WHEN trim(COALESCE(json_extract(data,'$.specs'),''))='' THEN ?
   ELSE ?||char(10)||json_extract(data,'$.specs') END)
   WHERE id IN (?,?) AND instr(COALESCE(json_extract(data,'$.specs'),''),?)=0`)
   .bind(capacity,capacity,'distributeur-floral-finition-doree','distributeur-floral-effet-bois','1,9 L'),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function addCrescentCakeStand(db){
 const marker='crescent_cake_stand_v1';
 if(db.completedMigrations.has(marker))return;
 const variants=[
  ['Petit',4500,'petit'],['Moyen',5800,'moyen'],['Grand',7200,'grand']
 ].map(([name,price,format])=>({
  name,price,img:'/presentoir-croissant-'+format+'.jpg',color:'#b69248',
  stock:0,cost:0,originalPrice:0,available:true
 }));
 const product={id:'presentoir-dore-croissant-cloche',name:'Présentoir doré à croissant avec cloche transparente',
  brand:'',cat:'Vaisselle',sub:'Accessoires de table',price:4500,stock:0,cost:0,originalPrice:0,
  visible:true,featured:true,hoverPhoto:'none',variantKind:'size',variants,
  img:'/presentoir-croissant-trois-formats.jpg',photos:variants.map(v=>v.img),
  desc:'Présentoir sur pied doré avec cloche transparente, poignée en forme de croissant et décor de mosquée.',
  specs:'Trois formats au choix.\nVendu à l’unité.'};
 await db.batch([
  db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(product.id,JSON.stringify(product)),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function addWaterServicesAndCovers(db){
 const marker='water_services_and_covers_v1';
 if(db.completedMigrations.has(marker))return;
 const items=[
  [2238,'service-lben-blanc-cannele','Service à lben blanc cannelé',3950,'Services à eau','Pichet blanc cannelé à bord festonné, accompagné de six gobelets assortis.'],
  [2239,'beurrier-noir-bambou-couteau','Beurrier noir avec plateau et couteau',2500,'Accessoires de table','Cloche noire brillante marquée « BUTTER », avec plateau en bambou et couteau à beurre.'],
  [2241,'cloche-fromage-cheese-bambou','Cloche à fromage transparente sur plateau',1800,'Accessoires de table','Cloche transparente marquée « CHEESE », avec bouton de prise et plateau en bambou.'],
  [2243,'service-carafe-anses-ambre-plateau','Service avec carafe, six tasses à anse ambrée et plateau',4950,'Services à eau','Carafe transparente avec couvercle filtrant, six tasses à anse ambrée et plateau rectangulaire en bambou.'],
  [2245,'service-carafe-verre-ambre-shine','Service à eau ambré avec carafe à couvercle',3950,'Services à eau','Carafe en verre teinté ambré, à couvercle métallique, et verres assortis.'],
  [2248,'service-carafe-verre-fume-shine','Service à eau gris fumé avec carafe à couvercle',null,'Services à eau','Carafe en verre gris fumé, à couvercle métallique, et verres assortis.'],
  [2250,'service-eau-quadrillage-dore-7','Service à eau à quadrillage doré · 7 pièces',2950,'Services à eau','Carafe avec bouchon transparent et six verres à pied assortis, décorés d’un quadrillage doré.'],
  [2251,'service-eau-pastilles-dorees','Service à eau à pastilles dorées',null,'Services à eau','Carafe à col ouvragé et anse dorée, avec verres à pied assortis à pastilles dorées.'],
  [2252,'service-eau-rubans-dores','Service à eau à rubans dorés',null,'Services à eau','Carafe à col et anse dorés, avec verres hauts assortis ornés de bandes dorées en spirale.'],
  [2253,'service-eau-medaillons-ovales-dores','Service à eau à médaillons ovales dorés',3500,'Services à eau','Carafe à col doré ouvragé, avec verres à pied assortis et médaillons ovales dorés.']
 ];
 await db.batch([
  ...items.map(([photo,id,name,price,sub,desc])=>{
   const product={id,name,price,sub,desc,cat:'Vaisselle',brand:'',stock:0,cost:0,originalPrice:0,
    visible:true,featured:true,hoverPhoto:'none',img:'/service-table-studio-'+photo+'.jpg',photos:[],variants:[]};
   return db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(id,JSON.stringify(product));
  }),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function addGlasswareCollection(db){
 const marker='glassware_collection_2237_v1';
 if(db.completedMigrations.has(marker))return;
 const entries=[
  [2226,'verres-ballon-ej5640-6','Lot de 6 verres ballon EJ5640',1750,'Green Apple','Verres transparents à coupe ballon, tige courte et pied rond.'],
  [2228,'verre-ballon-ej5201','Verre ballon EJ5201',1650,'','Verre transparent à coupe ovale, tige fine et pied rond.'],
  [2229,'verres-ambre-moresque','Verres hauts ambrés Moresque',1450,'','Verres hauts ambrés à décor d’arabesques en relief.'],
  [2230,'verres-pied-ambre-rosaces-6','Lot de 6 verres à pied ambrés à rosaces',1800,'Yousra Ménage','Verres à pied ambrés à motifs de rosaces en relief.'],
  [2233,'verres-pied-canneles-liseret-dore-6','Lot de 6 verres à pied cannelés à liseré doré',null,'','Verres transparents à fines cannelures, liseré doré et pied rond.'],
  [2234,'verres-bas-canneles-liseret-dore-6','Lot de 6 verres bas cannelés à liseré doré',1200,'BYS','Verres bas transparents à liseré doré, cannelures verticales et base étagée.'],
  [2235,'verres-hauts-canneles-liseret-dore-6','Lot de 6 verres hauts cannelés à liseré doré',1500,'BYS','Verres hauts évasés en verre transparent, avec fines cannelures et liseré doré.'],
  [2236,'verres-facettes-base-ambre-6','Lot de 6 verres à facettes et base ambrée',null,'','Verres légèrement cintrés, à larges facettes verticales et base ambrée.'],
  [2237,'verres-fond-ambre-losanges-6','Lot de 6 verres à fond ambré taillé en losanges',1300,'','Verres droits transparents avec base épaisse ambrée à relief de losanges.']
 ];
 await db.batch([
  ...entries.map(([photo,id,name,price,brand,desc])=>{
   const product={id,name,price,brand,desc,cat:'Vaisselle',sub:'Verres',stock:0,cost:0,originalPrice:0,
    visible:true,featured:true,hoverPhoto:'none',img:'/verre-studio-'+photo+'.jpg',photos:[],variants:[]};
   return db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(id,JSON.stringify(product));
  }),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function showCompleteWaterServices(db){
 const marker='water_services_complete_visuals_v1';
 if(db.completedMigrations.has(marker))return;
 const entries=[
  [2243,'service-carafe-anses-ambre-plateau','Service avec carafe et six tasses à anse ambrée','Une carafe transparente avec couvercle filtrant et six tasses à anse ambrée.'],
  [2245,'service-carafe-verre-ambre-shine','Service à eau ambré · 7 pièces','Une carafe en verre ambré à couvercle métallique et six verres assortis.'],
  [2248,'service-carafe-verre-fume-shine','Service à eau gris fumé · 7 pièces','Une carafe en verre gris fumé à couvercle métallique et six verres assortis.'],
  [2250,'service-eau-quadrillage-dore-7','Service à eau à quadrillage doré · 7 pièces','Une carafe avec bouchon transparent et six verres à pied assortis, décorés d’un quadrillage doré.'],
  [2251,'service-eau-pastilles-dorees','Service à eau à pastilles dorées · 7 pièces','Une carafe à col ouvragé et anse dorée et six verres à pied à pastilles dorées.'],
  [2252,'service-eau-rubans-dores','Service à eau à rubans dorés · 7 pièces','Une carafe à col et anse dorés et six verres hauts assortis à bandes dorées en spirale.'],
  [2253,'service-eau-medaillons-ovales-dores','Service à eau à médaillons ovales dorés · 7 pièces','Une carafe à col doré ouvragé et six verres à pied à médaillons ovales dorés.']
 ];
 const update=db.prepare("UPDATE products SET data=json_set(data,'$.name',?,'$.desc',?,'$.img',?) WHERE id=? AND json_extract(data,'$.img')=?");
 await db.batch([
  ...entries.map(([photo,id,name,desc])=>update.bind(name,desc,'/service-table-complet-'+photo+'.jpg',id,'/service-table-studio-'+photo+'.jpg')),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function centerWaterServiceCarafes(db){
 const marker='water_service_carafes_centered_v1';
 if(db.completedMigrations.has(marker))return;
 const update=db.prepare("UPDATE products SET data=json_set(data,'$.img',?) WHERE json_extract(data,'$.img')=?");
 const photos=[2243,2245,2248,2250,2251,2252,2253];
 await db.batch([
  ...photos.map(photo=>update.bind('/service-table-centre-'+photo+'.jpg','/service-table-complet-'+photo+'.jpg')),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function correctGoldWaterServicePhotos(db){
 const marker='gold_water_service_reference_photos_v1';
 if(db.completedMigrations.has(marker))return;
 const update=db.prepare("UPDATE products SET data=json_set(data,'$.img',?) WHERE id=? AND json_extract(data,'$.img')=?");
 await db.batch([
  update.bind('/service-eau-pastilles-corrige.jpg','service-eau-pastilles-dorees','/service-table-centre-2251.jpg'),
  update.bind('/service-eau-medaillons-corrige.jpg','service-eau-medaillons-ovales-dores','/service-table-centre-2253.jpg'),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function addSculptedGlassVase(db){
 const marker='sculpted_glass_vase_2071_v1';
 if(db.completedMigrations.has(marker))return;
 const product={
  id:'vase-verre-sculpte',name:'Vase en verre sculpté',price:3500,brand:'',
  desc:'Vase décoratif en verre transparent, à la silhouette irrégulière et au relief marqué. Bouquet de présentation non inclus.',
  cat:'Maison',sub:'Vases',stock:0,cost:0,originalPrice:0,visible:true,featured:true,
  hoverPhoto:'none',img:'/vase-verre-sculpte.jpg',photos:[],variants:[]
 };
 await db.batch([
  db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(product.id,JSON.stringify(product)),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function addWhiteBackgroundThermosCollection(db){
 const marker='white_background_thermos_collection_v1';
 if(db.completedMigrations.has(marker))return;
 const photo=id=>'/cebo-studio-'+id+'.webp';
 const base={brand:'',cat:'Vaisselle',sub:'Carafes isolantes (thermos)',stock:0,cost:0,originalPrice:0,
  visible:true,featured:true,hoverPhoto:'none',photos:[],variants:[]};
 const variant=(name,id,color,price)=>({name,img:photo(id),color,price,stock:0,cost:0,originalPrice:0,available:true});
 const products=[
  {...base,id:'thermos-ivoire-filet-dore',name:'Thermos ivoire à filet doré',price:3800,img:photo(3731),
   desc:'Carafe isolante ivoire à anse assortie, avec un filet doré vertical et une base dorée.'},
  {...base,id:'thermos-alpha-sauge-fleuri-1l',name:'Thermos Alpha vert sauge à motif floral · 1 L',
   brand:'Alpha',price:2800,img:photo(3715),desc:'Carafe isolante Alpha de 1 L, à bouquet blanc dessiné et anse claire.'},
  {...base,id:'duo-thermos-relief-tresse',name:'Duo de thermos à relief tressé · 0,7 L et 1 L',
   price:6500,img:photo(3717),variantKind:'color',photos:[photo(3728),photo(3729),photo(3730)],
   variants:[variant('Taupe',3728,'#ac9377',6500),variant('Ivoire',3729,'#efe8d8',6500),variant('Doré',3730,'#c99742',6500)],
   desc:'Deux carafes isolantes assorties de 0,7 L et 1 L, à relief tressé, avec anses et boutons dorés.'},
  {...base,id:'duo-thermos-alpha-etoile-geometrique',name:'Duo de thermos Alpha à étoile dorée · 2 × 1 L',
   brand:'Alpha',price:12500,img:photo(3724),variantKind:'color',photos:[photo(3725),photo(3726)],
   variants:[variant('Beige et doré',3725,'#ceb99a',12500),variant('Blanc et doré',3726,'#f5f3ef',12500)],
   desc:'Deux thermos Alpha de 1 L chacun, à décor géométrique doré et grande étoile à la base.'}
 ];
 await db.batch([
  db.prepare("UPDATE products SET data=json_set(data,'$.img',?,'$.desc',?) WHERE id=? AND json_extract(data,'$.img')=?")
   .bind(photo(2071),'Vase décoratif en verre transparent, à la silhouette irrégulière et au relief marqué.','vase-verre-sculpte','/vase-verre-sculpte.jpg'),
  ...products.map(product=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(product.id,JSON.stringify(product))),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function retouchGoldCherryReflections(db){
 const marker='gold_cherry_reflection_retouch_v1';
 if(db.completedMigrations.has(marker))return;
 const update=db.prepare('UPDATE products SET data=replace(data,?,?) WHERE instr(data,?)>0');
 const images=[2012,2014].map(id=>{
  const previous=JSON.stringify('/decoration-rangement-'+id+'-fond-blanc.jpg');
  const retouched=JSON.stringify('/decoration-rangement-'+id+'-retouche.webp');
  return update.bind(previous,retouched,previous);
 });
 await db.batch([...images,db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')]);
}
async function addFourThermosDuos(db){
 const marker='four_thermos_duos_3713_v1';
 if(db.completedMigrations.has(marker))return;
 const photo=id=>'/duo-cebo-'+id+'.webp';
 const base={brand:'',cat:'Vaisselle',sub:'Carafes isolantes (thermos)',stock:0,cost:0,originalPrice:0,
  visible:true,featured:true,hoverPhoto:'none'};
 const duos=[
  {id:'duo-thermos-ivoire-fleurs-brunes',name:'Duo de thermos ivoire à fleurs brunes · 0,7 L et 1 L',
   price:10500,cover:3713,choices:[],desc:'Deux thermos ivoire à fleurs brunes, anses effet bois foncé et couvercles bombés argentés.'},
  {id:'duo-thermos-alpha-col-dore-grave',name:'Duo de thermos Alpha à col doré gravé · 2 × 1 L',
   brand:'Alpha',price:12500,cover:3719,choices:[['Argenté et doré',3721,'#b9bbbe'],['Ivoire et doré',3723,'#eee4ce']],
   desc:'Deux thermos de 1 L, à col doré gravé et à anse angulaire, au choix en finition argentée ou ivoire.'},
  {id:'duo-thermos-decor-petales',name:'Duo de thermos à décor de pétales · 0,7 L et 1 L',
   price:13500,cover:3708,choices:[['Crème et argenté',3709,'#ead9b1'],['Rose et doré',3710,'#dbafab']],
   desc:'Deux thermos de 0,7 L et 1 L au décor de pétales, avec anses courbes et finitions métalliques assorties.'},
  {id:'duo-thermos-alpha-rosace-doree',name:'Duo de thermos Alpha à rosaces dorées · 2 × 1 L',
   brand:'Alpha',price:9800,cover:3687,choices:[['Argenté et doré',3688,'#b9bbbe'],['Ivoire et doré',3689,'#eee4ce']],
   desc:'Deux thermos Alpha de 1 L à rosaces géométriques, avec becs, anses et couvercles dorés.'}
 ];
 await db.batch([
  ...duos.map(({cover,choices,...details})=>{
   const variants=choices.map(([name,id,color])=>({name,color,img:photo(id),price:details.price,
    stock:0,cost:0,originalPrice:0,available:true}));
   const product={...base,...details,img:photo(cover),variantKind:'color',variants,photos:variants.map(v=>v.img)};
   return db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(product.id,JSON.stringify(product));
  }),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function addThermosDuosAndGinkgoGlass(db){
 const marker='thermos_duos_and_ginkgo_glass_v1';
 if(db.completedMigrations.has(marker))return;
 const photo=id=>'/cebo-duos-ginkgo-'+id+'.webp';
 const base={brand:'',cat:'Vaisselle',stock:0,cost:0,originalPrice:0,visible:true,featured:true,hoverPhoto:'none'};
 const duos=[
  {id:'duo-thermos-poignees-pailletees',name:'Duo de thermos à poignées pailletées · 0,7 L et 1 L',
   price:15000,cover:3697,choices:[['Argenté et doré',3698,'#bcc0c4'],['Champagne',3699,'#baaa83'],['Ivoire et doré',3700,'#eee5d3']],
   desc:'Deux thermos élancés de 0,7 L et 1 L, avec poignées droites transparentes à décor pailleté et becs dorés.'},
  {id:'duo-thermos-bande-gravee-anses-courbes',name:'Duo de thermos à bande gravée et anses courbes · 0,7 L et 1 L',
   price:9200,cover:3702,choices:[['Ivoire et doré',3703,'#eee5d3'],['Argenté et doré',3704,'#c0bfc0'],['Champagne vieilli',3705,'#9d8b6c'],['Argenté foncé',3706,'#55525b']],
   desc:'Deux thermos de 0,7 L et 1 L, à bande décorative gravée, poignée courbe et bouton ovale.'}
 ];
 const products=duos.map(({cover,choices,...details})=>{
  const variants=choices.map(([name,id,color])=>({name,color,img:photo(id),price:details.price,
   stock:0,cost:0,originalPrice:0,available:true}));
  return {...base,...details,sub:'Carafes isolantes (thermos)',img:photo(cover),variantKind:'color',
   variants,photos:variants.map(v=>v.img)};
 });
 products.push({...base,id:'verre-feuilles-ginkgo-dorees',name:'Verre à feuilles de ginkgo dorées',price:2500,
  sub:'Verres',desc:'Verre transparent à feuilles de ginkgo dorées, souligné d’un filet doré près du bord.',
  img:photo(2214),photos:[],variants:[]});
 await db.batch([
  ...products.map(product=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(product.id,JSON.stringify(product))),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function addAlphaThermosAndTurquoiseGlasses(db){
 const marker='alpha_thermos_and_turquoise_glasses_v1';
 if(db.completedMigrations.has(marker))return;
 const photo=id=>'/cebo-alpha-verres-'+id+'.webp';
 const base={brand:'Alpha',cat:'Vaisselle',stock:0,cost:0,originalPrice:0,visible:true,featured:true,hoverPhoto:'none'};
 const option=(name,img,color,price)=>({name,img,color,price,stock:0,cost:0,originalPrice:0,available:true});
 const sub='Carafes isolantes (thermos)';
 const duos=[
  {id:'duo-thermos-alpha-becs-triangulaires',name:'Duo de thermos Alpha à becs triangulaires dorés',
   price:11500,cover:3691,choices:[['Argenté miroir',3692,'#bec1c3'],['Champagne satiné',3693,'#a89b82'],['Ivoire',3695,'#eee8d8']],
   desc:'Deux thermos Alpha assortis, au corps élancé, avec large bec triangulaire et détails dorés.'},
  {id:'duo-thermos-alpha-arabesques-dorees',name:'Duo de thermos Alpha à arabesques dorées · 2 × 1 L',
   price:12500,cover:3683,choices:[['Argenté et doré',3684,'#c0c1c3'],['Ivoire et doré',3685,'#eee8d8']],
   desc:'Deux thermos Alpha de 1 L chacun, habillés d’arabesques dorées, avec becs évasés et boutons facettés.'}
 ];
 const products=duos.map(({cover,choices,...details})=>{
  const variants=choices.map(([name,id,color])=>option(name,photo(id),color,details.price));
  return {...base,...details,sub,img:photo(cover),variantKind:'color',variants,photos:variants.map(v=>v.img)};
 });
 products.push({...base,brand:'Luminarc',id:'lot-verres-luminarc-turquoise',name:'Lot de 6 verres Luminarc à motifs turquoise',
  price:1450,sub:'Verres',img:photo(2216),photos:[],variants:[],
  desc:'Six verres transparents à motifs géométriques turquoise, avec base transparente.'});
 const transparentId='duo-thermos-ivoire-anses-transparentes';
 const row=await db.prepare('SELECT data FROM products WHERE id=?').bind(transparentId).first();
 const additions=[option('Ivoire et doré',photo(3681),'#eee8d8',18000),option('Argenté miroir et doré',photo(3682),'#bbbfc3',18000)];
 const updates=[];
 if(row){
  const existing=JSON.parse(row.data);
  const variants=existing.variants?.length?existing.variants:[{
   ...option('Ivoire et argenté',existing.img,'#f2e9d6',existing.price),
   stock:existing.stock,cost:existing.cost,originalPrice:existing.originalPrice
  }];
  const updated={...existing,name:'Duo de thermos à poignées transparentes',variantKind:'color',
   desc:'Deux thermos assortis à couvercles facettés. Le modèle rond a une poignée supérieure transparente et le modèle élancé une poignée latérale transparente.',
   variants:[...variants,...additions],photos:[...new Set([...(existing.photos||[]),...additions.map(v=>v.img)])]};
  updates.push(db.prepare('UPDATE products SET data=? WHERE id=? AND data=?').bind(JSON.stringify(updated),transparentId,row.data));
 }
 await db.batch([
  ...products.map(product=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(product.id,JSON.stringify(product))),
  ...updates,
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function addNineGlassModels(db){
 const marker='nine_glass_models_2224_v1';
 if(db.completedMigrations.has(marker))return;
 const base={cat:'Vaisselle',sub:'Verres',stock:0,cost:0,originalPrice:0,
  visible:true,featured:true,hoverPhoto:'none',photos:[],variants:[]};
 const models=[
  [2224,'lot-verres-lang-xu-soleil-6','Lot de 6 verres hauts Lang Xu à motif soleil',2700,'Lang Xu',
   'Six verres hauts transparents, à grand motif soleil et base épaisse.'],
  [2223,'verres-hauts-green-apple-etoiles','Verres hauts Green Apple à étoiles facettées',1750,'Green Apple',
   'Verres hauts transparents à grandes pointes croisées et facettes sur la partie basse.'],
  [2222,'verres-hauts-green-apple-cannelures-losanges','Verres hauts Green Apple à cannelures et losanges',1750,'Green Apple',
   'Verres hauts transparents à lignes verticales, avec une frise de petits losanges à la base.'],
  [2221,'lot-verres-bas-deli-light-6','Lot de 6 verres bas Deli Glass Light · 34 cl',1750,'Deli Glass',
   'Six verres bas transparents de 34 cl, avec un relief en losanges.'],
  [2220,'lot-verres-lav-aizona-3','Lot de 3 verres hauts LAV Aizona',1400,'LAV',
   'Trois verres hauts à teinte ambrée, avec un liseré doré et une base arrondie.'],
  [2218,'trio-verres-mary-liz-trigo','Trio de verres Mary Liz Trigo',1200,'Mary Liz',
   'Trois verres transparents légèrement cintrés, à motifs végétaux et bords bleu, rose et vert.'],
  [2206,'verres-pasabahce-karat','Verres bas Paşabahçe Karat',750,'Paşabahçe',
   'Verres bas transparents aux facettes verticales et au fond étoilé.'],
  [2205,'verres-pasabahce-amore-bleu','Verres Paşabahçe Amore bleus',900,'Paşabahçe',
   'Verres à teinte bleue, avec fines cannelures verticales et pied court intégré.'],
  [2204,'verres-rcr-torsades-29cl','Verres RCR à relief torsadé · 29 cl',null,'RCR',
   'Verres bas transparents de 29 cl à larges facettes obliques.']
 ];
 await db.batch([
  ...models.map(([image,id,name,price,brand,desc])=>{
   const product={...base,id,name,price,brand,desc,img:'/cebo-verres-lot-'+image+'.webp'};
   return db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(id,JSON.stringify(product));
  }),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function addRcrGlassesAndCandyDish(db){
 const marker='rcr_glasses_candy_dish_2191_v1';
 if(db.completedMigrations.has(marker))return;
 const photo=id=>'/cebo-rcr-bonbonniere-'+id+'.webp';
 const base={cat:'Vaisselle',sub:'Verres',brand:'RCR',stock:0,cost:0,originalPrice:0,
  visible:true,featured:true,hoverPhoto:'none',photos:[],variants:[]};
 const items=[
  {...base,id:'verres-rcr-fond-facette-22cl',name:'Verres RCR à fond facetté · 22 cl',price:2100,
   img:photo(2202),photos:[photo(2195)],desc:'Verres bas transparents de 22 cl, à facettes pointues et base épaisse sculptée.'},
  {...base,id:'verres-rcr-cannelures-24cl',name:'Verres RCR à cannelures fines · 24 cl',price:null,
   img:photo(2203),photos:[photo(2198)],desc:'Verres bas transparents de 24 cl, à cannelures fines et pied rond épais.'},
  {...base,id:'bonbonniere-verre-sur-pied-rosaces',name:'Bonbonnière en verre sur pied à rosaces',brand:'',price:900,
   sub:'Accessoires de table',img:photo(2191),desc:'Bonbonnière ronde en verre transparent sur pied, ornée de rosaces en relief, avec couvercle bombé à bouton facetté.'}
 ];
 await db.batch([
  ...items.map(product=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(product.id,JSON.stringify(product))),
  db.prepare("UPDATE products SET data=json_set(data,'$.price',COALESCE(json_extract(data,'$.price'),?), '$.photos',json_insert(COALESCE(json_extract(data,'$.photos'),'[]'),'$[#]',?)) WHERE id=?")
   .bind(2850,photo(2200),'verres-rcr-torsades-29cl'),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function addPrintedGlassesAndGoldClocheCollection(db){
 const marker='printed_glasses_and_gold_cloche_collection_v1';
 if(db.completedMigrations.has(marker))return;
 const photo=id=>'/cebo-verres-cloches-'+id+'.webp';
 const base={cat:'Vaisselle',stock:0,cost:0,originalPrice:0,visible:true,featured:true,
  hoverPhoto:'none',photos:[],variants:[]};
 const designs=[
  [2213,'bas-fraises','Verres bas Deli Glass à fraises','Verres bas transparents à fraises rouges, fleurs blanches et filet doré.'],
  [2212,'bas-muguet','Verres bas Deli Glass à muguet','Verres bas transparents à feuilles de muguet, clochettes blanches et filet doré.'],
  [2210,'hauts-fraises','Verres hauts Deli Glass à fraises','Verres hauts transparents à fraises rouges, fleurs blanches et filet doré.'],
  [2209,'hauts-muguet','Verres hauts Deli Glass à muguet','Verres hauts transparents à feuilles de muguet, clochettes blanches et filet doré.'],
  [2208,'hauts-citrons','Verres hauts Deli Glass à citrons','Verres hauts transparents à citrons jaunes, feuillage vert et filet doré.']
 ];
 const products=designs.map(([image,slug,name,desc])=>({...base,id:'verres-deli-'+slug,name,desc,
  brand:'Deli Glass',sub:'Verres',price:2400,img:photo(image)}));
 const variants=[
  ['Plateau plat',2183,4200],['Plat creux sur petits pieds',2185,2800],
  ['Petit présentoir sur pied',2187,2950],['Grand présentoir sur pied',2189,4500]
 ].map(([name,id,price])=>({name,img:photo(id),price,stock:0,cost:0,originalPrice:0,available:true}));
 products.push({...base,id:'cloches-service-arabesques-dorees',name:'Cloche de service blanche à arabesques dorées',
  brand:'',sub:'Accessoires de table',img:photo(2182),price:null,variantKind:'size',variants,photos:variants.map(v=>v.img),
  desc:'Cloche transparente à bouton doré ajouré et base blanche à frise dorée. Quatre modèles au choix.'});
 await db.batch([
  ...products.map(product=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(product.id,JSON.stringify(product))),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function addBambooCoversAndVintageTeapots(db){
 const marker='bamboo_covers_vintage_teapots_v1';
 if(db.completedMigrations.has(marker))return;
 const photo=id=>'/cebo-cloches-theieres-'+id+'.webp';
 const base={cat:'Vaisselle',sub:'Accessoires de table',brand:'',stock:0,cost:0,originalPrice:0,
  visible:true,featured:true,hoverPhoto:'none',photos:[],variants:[]};
 const option=(name,id,price)=>({name,img:photo(id),price,stock:0,cost:0,originalPrice:0,available:true});
 const bambooVariants=[
  option('Carrée à bouton bois',2173,1950),option('Ronde à bouton boule',2175,1950),
  option('Rectangulaire à poignée transparente',2177,1950)
 ];
 const teaVariants=[
  {...option('Noire',2152,3200),color:'#272727'},{...option('Ivoire',2154,3200),color:'#eee9db'}
 ];
 const products=[
  {...base,id:'cloche-pizza-plateau-bambou',name:'Cloche basse à pizza avec plateau en bambou',price:2500,
   img:photo(2180),photos:[photo(2181)],desc:'Plateau rond en bambou avec couvercle transparent bas et prises latérales.'},
  {...base,id:'petite-cloche-bambou-presentation',name:'Petite cloche transparente avec plateau en bambou',price:1500,
   img:photo(2179),desc:'Petite cloche transparente à bouton facetté, sur plateau rond en bambou. Inclusion du pied doré visible sur la photo à confirmer.'},
  {...base,id:'cloche-plateau-bambou-trois-formes',name:'Cloche transparente avec plateau en bambou · 3 modèles',
   price:1950,img:photo(2172),variantKind:'size',variants:bambooVariants,photos:bambooVariants.map(v=>v.img),
   desc:'Cloche transparente sur plateau en bambou, au choix en version carrée, ronde ou rectangulaire.'},
  {...base,id:'bonbonniere-haute-ambree-facettee',name:'Bonbonnière haute ambrée à facettes',price:1500,
   img:photo(2163),desc:'Bonbonnière haute en verre légèrement ambré, à facettes en losange et couvercle pointu.'},
  {...base,id:'theiere-paris-maison-de-famille',name:'Théière Paris Maison de Famille',
   sub:'Théières',price:3200,img:photo(2152),variantKind:'color',variants:teaVariants,photos:teaVariants.map(v=>v.img),
   desc:'Théière à bec incurvé et couvercle assorti, avec inscription « Paris Maison de Famille Tea ». Deux couleurs au choix.'}
 ];
 await db.batch([
  ...products.map(product=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(product.id,JSON.stringify(product))),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function addGoldServingPiecesAndSpiceJars(db){
 const marker='gold_serving_pieces_and_spice_jars_v1';
 if(db.completedMigrations.has(marker))return;
 const photo=id=>'/cebo-service-dore-'+id+'.webp';
 const base={brand:'',stock:0,cost:0,originalPrice:0,visible:true,featured:true,hoverPhoto:'none',photos:[],variants:[]};
 const option=(name,id,price)=>({name,img:photo(id),price,stock:0,cost:0,originalPrice:0,available:true});
 const products=[
  {...base,id:'plat-four-verre-support-dore',name:'Plat à four en verre avec support doré',
   cat:'Cuisson',sub:'Plats à four',price:3500,img:photo(2169),variantKind:'size',
   variants:[option('Rectangulaire',2165,3500),option('Ovale',2170,3500)],
   photos:[photo(2165),photo(2166),photo(2170),photo(2171)],
   desc:'Plat à four transparent avec support doré ajouré, poignées latérales et motif floral visible sous le plat. Forme rectangulaire ou ovale au choix.'},
  {...base,id:'presentoir-cloche-papillon-noeud-dore',name:'Présentoir sous cloche à pied doré',
   cat:'Vaisselle',sub:'Accessoires de table',price:2500,img:photo(2158),variantKind:'size',
   variants:[option('Papillon doré',2160,2500),option('Nœud doré',2161,2500)],
   photos:[photo(2160),photo(2159),photo(2161)],
   desc:'Présentoir rond à plateau transparent strié, pied doré et cloche transparente. Poignée papillon ou nœud au choix.'},
  {...base,id:'pots-epices-paris-maison-de-famille-noirs',name:'Lot de 3 pots à épices Paris Maison de Famille',
   cat:'Rangement de cuisine',sub:'Bocaux et pots',price:2500,img:photo(2146),
   desc:'Trois pots à épices noirs avec couvercles assortis, bordures claires et inscription « Paris Maison de Famille Spices ».'}
 ];
 await db.batch([
  ...products.map(product=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(product.id,JSON.stringify(product))),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function addKitchenAccessoriesAndGoldSpoons(db){
 const marker='kitchen_accessories_gold_spoons_v1';
 if(db.completedMigrations.has(marker))return;
 const photo=id=>'/cebo-accessoires-cuisine-'+id+'.webp';
 const base={cat:'Vaisselle',sub:'Accessoires de table',brand:'',stock:0,cost:0,originalPrice:0,
  visible:true,featured:true,hoverPhoto:'none',photos:[],variants:[]};
 const option=(name,id,price)=>({name,img:photo(id),price,stock:0,cost:0,originalPrice:0,available:true});
 const trays=[option('Blanc effet marbre',2120,2950),option('Noir à veines dorées',2121,2950)];
 const spoons=[
  option('Papillon à strass',2111,500),option('Manche rectangulaire à strass',2113,500),
  option('Arabesques gravées',2112,600),option('Grand modèle gravé',2118,650)
 ];
 const products=[
  {...base,id:'huilier-verre-olives-25cl',name:'Huilier en verre à décor d’olives · 25 cl',price:250,img:photo(2057),
   sub:'Carafes, bouteilles et brocs',desc:'Bouteille en verre transparent de 25 cl, avec décor d’olives et bec verseur rouge.'},
  {...base,id:'presse-ail-metallique-naive-cook',name:'Presse-ail métallique Naive Cook',price:null,img:photo(2110),
   cat:'Ustensiles de cuisine',sub:'Ustensiles',brand:'Naive Cook',desc:'Presse-ail à levier en métal, à deux poignées courbes.'},
  {...base,id:'cremier-sucrier-paris-maison-de-famille',name:'Crémier et sucrier Paris Maison de Famille',price:1800,img:photo(2149),
   desc:'Ensemble noir composé d’un sucrier avec couvercle et d’un crémier à anse, marqués « Sugar » et « Milk ».'},
  {...base,id:'porte-serviettes-paris-maison-de-famille',name:'Porte-serviettes Paris Maison de Famille',price:null,img:photo(2148),
   desc:'Porte-serviettes noir à bordure claire et inscription « Paris Maison de Famille Napkin ».'},
  {...base,id:'presentoir-deux-niveaux-effet-marbre',name:'Présentoir à deux niveaux effet marbre',price:2950,img:photo(2120),
   variantKind:'color',variants:trays,photos:trays.map(v=>v.img),
   desc:'Présentoir avec support en bois et deux plateaux rectangulaires assortis, en blanc effet marbre ou noir à veines dorées.'},
  {...base,id:'lots-six-cuilleres-dorees-ornees',name:'Lot de 6 cuillères dorées décorées',price:null,img:photo(2111),
   sub:'Couverts et ménagères',variantKind:'size',variants:spoons,photos:spoons.map(v=>v.img),
   desc:'Six cuillères dorées assorties. Choisissez le modèle à strass ou à décor gravé.'}
 ];
 await db.batch([
  ...products.map(product=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(product.id,JSON.stringify(product))),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function addWoodHandledUtensils(db){
 const marker='wood_handled_utensils_2096_v1';
 if(db.completedMigrations.has(marker))return;
 const photo=id=>'/cebo-ustensile-bois-'+id+'.webp';
 const base={cat:'Ustensiles de cuisine',sub:'Ustensiles',brand:'',stock:0,cost:0,originalPrice:0,
  visible:true,featured:true,hoverPhoto:'none',variants:[]};
 const items=[
  ['rape-plate-manche-bois','Râpe plate à manche en bois',400,2096,[],'Râpe rectangulaire à gros trous, avec manche en bois et fente de suspension.'],
  ['coupe-legumes-ondule-manche-bois','Coupe-légumes ondulé à manche en bois',400,2098,[],'Lame métallique ondulée et manche en bois, pour découper des tranches crantées.'],
  ['spatule-large-manche-bois','Spatule large à manche en bois',400,2100,[2101],'Spatule à lame métallique large et plate, avec manche en bois.'],
  ['passoire-fine-manche-bois','Passoire fine à manche en bois',400,2103,[],'Petite passoire ronde à maille métallique fine, avec manche en bois et crochet d’appui.','Passoires'],
  ['fouet-manche-bois','Fouet à manche en bois',400,2104,[],'Fouet ballon à fils métalliques, avec manche en bois et fente de suspension.'],
  ['presse-ail-carre-manches-bois','Presse-ail à tête carrée et manches en bois',500,2105,[2106],'Presse-ail à levier, grille carrée perforée et deux manches en bois.'],
  ['presse-ail-ovale-manches-metal-bois','Presse-ail à tête ovale et manches métal et bois',750,2109,[2108],'Presse-ail à grille ovale et deux poignées à longues sections métalliques et embouts en bois.']
 ];
 await db.batch([
  ...items.map(([id,name,price,cover,details,desc,sub=base.sub])=>{
   const product={...base,id,name,price,sub,desc,img:photo(cover),photos:details.map(photo)};
   return db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(id,JSON.stringify(product));
  }),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function addKitchenToolsAndKnifeSet(db){
 const marker='kitchen_tools_knife_set_2076_v1';
 if(db.completedMigrations.has(marker))return;
 const base={cat:'Ustensiles de cuisine',stock:0,cost:0,originalPrice:0,visible:true,featured:true,
  hoverPhoto:'none',photos:[],variants:[]};
 const items=[
  [2095,'roulette-pate-crantee-bois','Roulette à pâte crantée à manche en bois',400,'','Matériel de pâtisserie','Roulette à bord cranté et manche en bois, pour découper les pâtes.'],
  [2094,'roulette-pizza-lisse-bois','Roulette à pizza à manche en bois',400,'','Ustensiles','Roulette à lame circulaire lisse, avec manche en bois et fente de suspension.'],
  [2093,'presse-puree-disque-perfore','Presse-purée à disque perforé',250,'','Ustensiles','Presse-purée en métal à disque rond perforé et manche cylindrique.'],
  [2091,'ecumoire-aes-inox','Écumoire AES en inox',400,'AES','Ustensiles','Écumoire ronde à trous et fentes, avec long manche rainuré.'],
  [2090,'louche-aes-inox','Louche AES en inox',400,'AES','Ustensiles','Louche ronde à cuilleron creux et long manche rainuré.'],
  [2089,'spatule-aes-inox','Spatule AES en inox',400,'AES','Ustensiles','Spatule pleine à tête large aux angles arrondis, avec long manche rainuré.'],
  [2088,'cuillere-service-aes-inox','Cuillère de service AES en inox',400,'AES','Ustensiles','Cuillère de service pleine à cuilleron ovale et long manche rainuré.'],
  [2076,'set-cinq-couteaux-effet-marbre-support','Set de 5 couteaux effet marbre avec support',3500,'','Couteaux de cuisine','Cinq couteaux de cuisine aux manches blancs effet marbre, avec détails cuivrés et support transparent.'],
  [2078,'set-ustensiles-brightland-sauge-5','Set de 5 ustensiles Brightland vert sauge',2200,'Brightland','Ustensiles',
   'Ensemble de cinq ustensiles avec manches en bois de hêtre : une pince, une cuillère, une spatule et deux pelles, dont une ajourée.']
 ];
 await db.batch([
  ...items.map(([image,id,name,price,brand,sub,desc])=>{
   const product={...base,id,name,price,brand,sub,desc,img:'/cebo-ustensile-service-'+image+'.webp'};
   return db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(id,JSON.stringify(product));
  }),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function addSpiceCarouselsAndOilDispensers(db){
 const marker='spice_carousels_oil_dispensers_v1';
 if(db.completedMigrations.has(marker))return;
 const photo=id=>'/cebo-epices-huile-'+id+'.webp';
 const base={brand:'',stock:0,cost:0,originalPrice:0,visible:true,featured:true,hoverPhoto:'none',photos:[],variants:[]};
 const variants=[
  ['Noir veiné doré',2062,'#292524'],['Noir moucheté doré',2063,'#332e2a'],
  ['Blanc moucheté doré',2066,'#eee9db'],['Blanc veiné doré',2067,'#f5efe5']
 ].map(([name,id,color])=>({name,img:photo(id),color,price:3250,stock:0,cost:0,originalPrice:0,available:true}));
 const products=[
  {...base,id:'carrousel-six-pots-epices-noir-blanc-dore',
   name:'Carrousel rotatif avec 6 pots à épices',cat:'Rangement de cuisine',sub:'Bocaux et pots',
   price:3250,img:photo(2061),variantKind:'color',variants,photos:[photo(2062),photo(2063),photo(2064),photo(2066),photo(2067),photo(2065)],
   desc:'Six pots à épices sur un support rotatif à poignée centrale. Chaque modèle comprend le support et les six pots, au prix de 3 250 DA. Quatre finitions au choix.'},
  {...base,id:'huilier-noir-veines-dorees',name:'Huilier en verre noir à veines dorées',cat:'Vaisselle',
   sub:'Carafes, bouteilles et brocs',price:650,img:photo(2053),desc:'Bouteille en verre avec décor noir veiné d’or et bec verseur doré à clapet.'},
  {...base,id:'huilier-pulverisateur-vert-anse',name:'Huilier pulvérisateur vert à anse',cat:'Vaisselle',
   sub:'Carafes, bouteilles et brocs',price:650,img:photo(2055),desc:'Réservoir transparent à couvercle et anse verts, avec mécanisme de pulvérisation.'},
  {...base,id:'pulverisateur-huile-gachette-noire',name:'Pulvérisateur d’huile à gâchette noire',cat:'Vaisselle',
   sub:'Carafes, bouteilles et brocs',price:400,img:photo(2059),desc:'Pulvérisateur à gâchette noire et réservoir cylindrique transparent.'}
 ];
 await db.batch([
  ...products.map(product=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(product.id,JSON.stringify(product))),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
async function products(db){return (await db.prepare('SELECT data FROM products').all()).results.map(x=>JSON.parse(x.data))}
const encoder=new TextEncoder();
async function signature(secret,value){let key=await crypto.subtle.importKey('raw',encoder.encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign']);return Array.from(new Uint8Array(await crypto.subtle.sign('HMAC',key,encoder.encode(value))),b=>b.toString(16).padStart(2,'0')).join('')}
function equal(a,b){if(typeof a!=='string'||typeof b!=='string'||a.length!==b.length)return false;let diff=0;for(let i=0;i<a.length;i++)diff|=a.charCodeAt(i)^b.charCodeAt(i);return diff===0}
const workSessionMs = 2 * 60 * 60 * 1000;
const adminVisitMs = 8 * 60 * 60 * 1000;
const entrySeconds = 60;
function readCookie(req, name) {
 return req.headers.get('Cookie')?.split(';').map(part=>part.trim()).find(part=>part.startsWith(name+'='))?.slice(name.length+1);
}
function adminCookie(name, value, maxAge) {
 return name+'='+value+'; Path=/; Secure; HttpOnly; SameSite=Strict'+(maxAge===undefined?'':'; Max-Age='+maxAge);
}
async function createAdminSession(secret, mode, duration) {
 const expires=Date.now()+duration,nonce=crypto.randomUUID();
 const payload=[mode,expires,nonce].join('.');
 return {mode,expires,nonce,value:payload+'.'+await signature(secret,'cebo-session:'+payload)};
}
async function readAdminSession(req, env) {
 const secret=env.ADMIN_PASSWORD, cookie=readCookie(req,'cebo_admin');
 if(!secret||secret.length<24||!cookie)return null;
 const match=/^(visit|work)\.(\d+)\.([a-f0-9-]{36})\.([a-f0-9]{64})$/.exec(cookie);
 if(!match)return null;
 const [,mode,expires,nonce,mac]=match;
 if(Number(expires)<=Date.now())return null;
 const payload=[mode,expires,nonce].join('.');
 if(!equal(mac,await signature(secret,'cebo-session:'+payload)))return null;
 return {mode,expires:Number(expires),nonce};
}
function adminDestination(value, origin) {
 if(value==='/?mode=admin')return value;
 if(!value||!/^\/admin(?:\/|\.html)?(?:\?|$)/.test(value))return '/admin';
 const dest=new URL(value,origin);
 return dest.origin===origin&&['/admin','/admin/','/admin.html'].includes(dest.pathname)?'/admin'+dest.search:'/admin';
}
async function adminEntry(secret, nonce, expires) {
 const payload=expires+'.'+nonce;
 return expires+'.'+await signature(secret,'cebo-entry:'+payload);
}
async function hasAdminEntry(req, secret, nonce) {
 const entry=readCookie(req,'cebo_admin_entry'),expires=Number(entry?.split('.')[0]);
 return Number.isSafeInteger(expires)&&expires>Date.now()&&equal(entry,await adminEntry(secret,nonce,expires));
}
async function adminDocument(session) {
 const page=asset('/admin.html');
 const headers=new Headers(page.headers);
 headers.set('Cache-Control','no-store');
 headers.append('Set-Cookie',adminCookie('cebo_admin_entry','',0));
 const meta=session.mode==='work'
  ? '<meta name="cebo-work-expires" content="'+session.expires+'">'
  : '<meta name="cebo-admin-visit" content="'+session.nonce+'">';
 return new Response((await page.text()).replace('<body>',meta+'<body>'),{headers});
}
function loginPage(message='',url){
 const target=url.pathname==='/admin/login'?url.searchParams.get('next'):
  (['fiche','organiser','tableau'].some(key=>url.searchParams.has(key))?url.pathname+url.search:'/?mode=admin');
 const destination=adminDestination(target,url.origin);
 const action='/admin/login?next='+encodeURIComponent(destination);
 return new Response('<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Administration CÉBO</title><body style="background:#f8f6f0;color:#394035;font:16px Arial;display:grid;place-items:center;min-height:95vh"><form method="post" action="'+action+'"  style="max-width:360px;padding:30px;background:white;border:1px solid #ded0bb"><h1>CÉBO — Administration</h1><p>'+message+'</p><label>Mot de passe <input type="password" name="password" required autocomplete="current-password" style="width:100%;padding:12px;box-sizing:border-box"></label><button style="padding:12px;margin-top:15px;background:#394035;color:white;border:0">Se connecter</button></form></body></html>',{headers:{'Content-Type':'text/html;charset=utf-8','Cache-Control':'no-store'}})}
const text=(v,n=300)=>typeof v==='string'?v.trim().slice(0,n):'';
const num=(v)=>Number.isSafeInteger(Number(v))&&Number(v)>=0&&Number(v)<=100000000?Number(v):null;
const image=v=>typeof v==='string'&&v.length<=400000&&(/^\/(?:[a-zA-Z0-9_-][a-zA-Z0-9._-]*\/)*[a-zA-Z0-9_-][a-zA-Z0-9._-]*\.(?:jpe?g|webp|png)$/i.test(v)||/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(v))?v:'';
function adPresentation(ad){
 const productIds=Array.isArray(ad.productIds)?ad.productIds.slice(0,4):[];
 return {layout:ad.layout==='showcase'?'showcase':'image',
  productSource:ad.productSource==='manual'?'manual':'random',
  moveCards:typeof ad.moveCards==='boolean'?ad.moveCards:ad.animate!==false,
  productIds:productIds.map(id=>typeof id==='string'&&/^[A-Za-z0-9-]{1,80}$/.test(id)?id:'')};
}
const nullablePrice=v=>v===null||v===undefined||v===''?null:num(v);
function cleanProduct(p){let name=text(p.name,150),price=nullablePrice(p.price),cost=num(p.cost),cat=text(p.cat,80);if(!name||!cat||cost===null)throw Error('Champs produit invalides');return {id:/^[A-Za-z0-9-]{1,80}$/.test(p.id||'')?p.id:crypto.randomUUID(),name,brand:text(p.brand,80),cat,sub:text(p.sub,80),price,originalPrice:price!==null&&num(p.originalPrice)>price?num(p.originalPrice):0,variantKind:['size','matrix'].includes(p.variantKind)?p.variantKind:'color',variantLabel:text(p.variantLabel,80),cost,img:image(p.img),photos:(Array.isArray(p.photos)?p.photos:[]).slice(0,10).map(image).filter(Boolean),hoverImage:image(p.hoverImage),hoverPhoto:typeof p.hoverPhoto==='string'&&/^(auto|none|[0-9])$/.test(p.hoverPhoto)?p.hoverPhoto:'none',desc:text(p.desc,8000),specs:text(p.specs,8000),visible:p.visible===true,featured:p.featured===true,variants:(Array.isArray(p.variants)?p.variants:[]).slice(0,15).map(v=>({name:text(v.name,100),size:text(v.size,60),colorName:text(v.colorName,60),available:v.available!==false,color:/^#[0-9a-f]{6}$/i.test(v.color)?v.color:'#888888',img:image(v.img),price:nullablePrice(v.price),cost:num(v.cost)??0,originalPrice:nullablePrice(v.price)!==null&&num(v.originalPrice)>nullablePrice(v.price)?num(v.originalPrice):0})).filter(v=>v.name)}}
function promoMatches(r,p){return r.scope==='all'||(r.scope==='category'?r.category===p.cat:r.scope==='brand'?r.brand===p.brand:String(r.productId)===p.id)}
function promoActive(r,now=Date.now()){return r.active&&(!r.start||Date.parse(r.start)<=now)&&(!r.end||Date.parse(r.end)+86400000>now)}
function discounted(price,r){return Math.max(0,r.mode==='DA'?price-Number(r.value):Math.round(price*(100-Number(r.value))/100))}
function publicProducts(ps,config,include=p=>p.visible){return ps.filter(include).map(({cost,stock,...p})=>{p.variants=(p.variants||[]).map(({cost,stock,...v})=>v);let offers=(config.promotions||[]).filter(r=>!r.code&&promoActive(r)&&promoMatches(r,p));for(let item of [p,...p.variants])if(item.price!=null&&offers.length){let price=Math.min(...offers.map(r=>discounted(item.price,r)));if(price<item.price){item.originalPrice=Math.max(item.originalPrice||0,item.price);item.price=price}}return p})}
function cleanAppearance(input){let a=input||{},out={};let allowed={headingFont:['Georgia','Times New Roman','Arial','Verdana'],bodyFont:['Arial','Verdana','Georgia','Times New Roman'],logoStyle:['current','plain'],menuMode:['hover','click'],buttonAnimation:['lift','fade','none'],cardAnimation:['lift','zoom','none'],imageFit:['contain','cover'],saleStyle:['animated','simple','hidden']};for(let [k,choices] of Object.entries(allowed))out[k]=choices.includes(a[k])?a[k]:choices[0];for(let k of ['headerSticky','showSearch','showFavorites','showCart','cardPhotoHover','showSpecs','showBuy','showPriceNote','showNewsletter','showTop'])out[k]=a[k]!==false;for(let k of ['menuLabel','cartLabel','buyLabel','footerTitle','footerText','footerTagline','topText','catalogueTitle','catalogueEyebrow','storyTitle','storyText','storyButton'])out[k]=text(a[k],k==='storyText'||k==='footerText'?1500:160);for(let [k,min,max,def] of [['logoSize',30,90,52],['buttonRadius',0,30,0],['cardRadius',0,24,0],['productColumns',2,5,4]])out[k]=Math.max(min,Math.min(max,Number.isFinite(Number(a[k]))?Math.round(Number(a[k])):def));for(const key of ['deliveryTickerText','deliveryTickerCarrier'])if(typeof a[key]==='string')out[key]=text(a[key],160);let defaults={background:'#f8f6f0',text:'#282820',accent:'#394035',button:'#ded0bb',buttonText:'#292720',hero:'#e5dfd2',catalogue:'#efede5',footer:'#394035',sale:'#b2222b'};out.colors={};for(let [k,v]of Object.entries(defaults))out.colors[k]=/^#[0-9a-f]{6}$/i.test(a.colors?.[k]||'')?a.colors[k]:v;out.sections=(Array.isArray(a.sections)?a.sections:[]).slice(0,5).filter(x=>/^custom-[a-z0-9-]{1,50}$/i.test(x.id)).map(x=>({id:x.id,title:text(x.title,160),text:text(x.text,1200),image:image(x.image),button:text(x.button,70),category:text(x.category,80)}));const ids=['hero','catalogue','story','delivery','orderGuide',...out.sections.map(s=>s.id)];
out.sectionOrder=[...new Set([...(Array.isArray(a.sectionOrder)?a.sectionOrder.filter(x=>ids.includes(x)):[]),'hero','catalogue','story',...out.sections.map(s=>s.id)])];
for(const id of ['delivery','orderGuide'])if(!out.sectionOrder.includes(id))out.sectionOrder.splice(out.sectionOrder.indexOf('story'),0,id);
if(a.copy&&typeof a.copy==='object'){
 out.copy=Object.fromEntries(Object.entries(a.copy).filter(([key,value])=>/^[a-z][A-Za-z0-9]{1,38}$/.test(key)&&typeof value==='string')
  .slice(0,65).map(([key,value])=>[key,text(value,500)]));
}
if(typeof a.storyImage==='string')out.storyImage=a.storyImage==='/cebo-story-table.webp'?a.storyImage:image(a.storyImage);
if(typeof a.storyCategory==='string')out.storyCategory=text(a.storyCategory,80);
out.showHomeSelection=a.showHomeSelection!==false;
out.showAutomaticPromotion=a.showAutomaticPromotion!==false;
out.hiddenSections=(Array.isArray(a.hiddenSections)?a.hiddenSections:[]).filter(x=>ids.includes(x));let h=a.hero||{};out.hero={enabled:true,eyebrow:text(h.eyebrow,100),title:text(h.title,160),subtitle:text(h.subtitle,500),button:text(h.button,70),category:text(h.category,80),image:image(h.image)||'/hero.jpg',animate:h.animate===true};out.logo=image(a.logo);return out}
function availability(c){let a=c.availability||{};return a.mode==='closed'||(a.mode==='countdown'&&Date.parse(a.reopenAt)>Date.now())?a:{mode:'open'}}
function decodeAsset(raw){
 if(typeof Uint8Array.fromBase64==='function')return Uint8Array.fromBase64(raw);
 const bytes=atob(raw);
 const result=new Uint8Array(bytes.length);
 for(let i=0;i<bytes.length;i++)result[i]=bytes.charCodeAt(i);
 return result;
}
const OLD_DISH_RACK_COVER='/egouttoir-vaisselle-noir-argente.webp';
const DISH_RACK_COVER='/egouttoir-vaisselle-noir-argente-evacuation.webp';
const HOME_AROMATIC_COVER='/diffuseur-home-aromatic-life-trois-parfums.webp';
const SKAAKAR_COVER='/bonbonniere-ronde-skaakar-bois.webp';
const OLD_SKAAKAR_COVER='/sucrier-rond-sokkar-bois.webp';
function asset(path){const key=path==='/'?'/index.html':path===OLD_DISH_RACK_COVER?DISH_RACK_COVER:path===OLD_SKAAKAR_COVER?SKAAKAR_COVER:path.replace(/^\/((?:small-)?decoration-rangement-20(?:1[1-9]|25))(\.(?:jpg|webp))$/,'/$1-fond-blanc$2');const raw=ASSETS[key];if(!raw)return null;const data=decodeAsset(raw);return new Response(data,{headers:{'Content-Type':key.endsWith('.html')?'text/html; charset=utf-8':key.endsWith('.js')?'text/javascript; charset=utf-8':key.endsWith('.svg')?'image/svg+xml':key.endsWith('.css')?'text/css; charset=utf-8':key.endsWith('.webp')?'image/webp':'image/jpeg','X-Content-Type-Options':'nosniff',...(key.endsWith('.webp')||key.endsWith('.jpg')?{'Cache-Control':'public, max-age=86400'}:{})}})}
function readSubcategoryRenames(input,previousCategories,categories){
 if(input===undefined)return [];
 if(!Array.isArray(input))return null;
 const renames=input.map(item=>({
  category:text(item?.category,80),from:text(item?.from,80),to:text(item?.to,80)
 }));
 const sources=new Set(renames.map(({category,from})=>JSON.stringify([category,from])));
 const destinations=new Set(renames.map(({category,to})=>JSON.stringify([category,to])));
 if(sources.size!==renames.length||destinations.size!==renames.length)return null;
 for(const {category,from,to} of renames){
  const before=previousCategories.find(item=>item.name===category)?.subs;
  const after=categories.find(item=>item.name===category)?.subs;
  if(!from||!to||from===to||!before?.includes(from)||!after?.includes(to))return null;
  if(before.includes(to)&&!sources.has(JSON.stringify([category,to])))return null;
  if(after.includes(from)&&!destinations.has(JSON.stringify([category,from])))return null;
 }
 return renames;
}

function applySubcategoryRenames(config,renames,renameMap){
 if(Array.isArray(config.categoryMemberships)){
  config.categoryMemberships=config.categoryMemberships.map(item=>{
   const sub=renameMap.get(JSON.stringify([item.cat,item.sub]));
   return sub===undefined?item:{...item,sub};
  });
 }
 for(const field of ['catalogOrders','catalogueManualOrder']){
  if(!config[field])continue;
  const original=config[field],updated={...original};
  for(const {category,from,to} of renames){
   delete updated[JSON.stringify([category,from])];
   delete updated[JSON.stringify([category,to])];
  }
  for(const {category,from,to} of renames){
   const previous=JSON.stringify([category,from]);
   if(Object.hasOwn(original,previous))updated[JSON.stringify([category,to])]=original[previous];
  }
  config[field]=updated;
 }
 const renameAd=ad=>{
  if(!ad?.destination?.startsWith('/?'))return ad;
  const url=new URL(ad.destination,'https://cebo.invalid');
  const sub=renameMap.get(JSON.stringify([url.searchParams.get('cat'),url.searchParams.get('sub')]));
  if(sub===undefined)return ad;
  url.searchParams.set('sub',sub);
  return {...ad,destination:url.pathname+url.search+url.hash};
 };
 if(config.advert)config.advert=renameAd(config.advert);
 if(Array.isArray(config.adverts))config.adverts=config.adverts.map(renameAd);
 if(Array.isArray(config.adDraft?.adverts))config.adDraft={...config.adDraft,adverts:config.adDraft.adverts.map(renameAd)};
}

async function saveRenamedSubcategories(db,before,after,renames){
 const expected=JSON.stringify(before);
 const [ ,saved]=await db.batch([
  db.prepare(`WITH renames AS (
   SELECT json_extract(value,'$.category') AS category,
    json_extract(value,'$.from') AS previous, json_extract(value,'$.to') AS renamed
   FROM json_each(?)
  )
  UPDATE products SET data=json_set(data,'$.sub',(
   SELECT renamed FROM renames
   WHERE category=json_extract(products.data,'$.cat') AND previous=json_extract(products.data,'$.sub')
  ))
  WHERE EXISTS (SELECT 1 FROM settings WHERE id='config' AND json(data)=json(?))
  AND EXISTS (SELECT 1 FROM renames
   WHERE category=json_extract(products.data,'$.cat') AND previous=json_extract(products.data,'$.sub'))`)
   .bind(JSON.stringify(renames),expected),
  db.prepare("UPDATE settings SET data=? WHERE id='config' AND json(data)=json(?)")
   .bind(JSON.stringify(after),expected)
 ]);
 return saved.meta.changes!==0;
}

export default {async fetch(req,env){try{const u=new URL(req.url),path=u.pathname,method=req.method;
if(path==='/admin/login'&&method==='POST'){
 if(req.headers.get('Origin')!==u.origin)return new Response('Origine non autorisée',{status:403});
 if(!env.ADMIN_PASSWORD||env.ADMIN_PASSWORD.length<24)return loginPage('Configurez le secret ADMIN_PASSWORD (24 caractères minimum).',u);
 const form=await req.formData(),password=String(form.get('password')||'');
 if(!equal(await signature(env.ADMIN_PASSWORD,password),await signature(env.ADMIN_PASSWORD,env.ADMIN_PASSWORD)))return loginPage('Mot de passe incorrect.',u);
 const visit=await createAdminSession(env.ADMIN_PASSWORD,'visit',adminVisitMs);
 const entry=await adminEntry(env.ADMIN_PASSWORD,visit.nonce,Date.now()+entrySeconds*1000);
 const headers=new Headers({Location:adminDestination(u.searchParams.get('next'),u.origin),'Cache-Control':'no-store'});
 headers.append('Set-Cookie',adminCookie('cebo_admin',visit.value));
 headers.append('Set-Cookie',adminCookie('cebo_admin_entry',entry,entrySeconds));
 return new Response(null,{status:303,headers});
}
const session=await readAdminSession(req,env);
const hasWorkSession=session?.mode==='work';
const hasAdminVisit=session?.mode==='visit'&&equal(req.headers.get('X-Cebo-Admin-Visit'),session.nonce);
const authenticated=hasWorkSession||hasAdminVisit;
if(path==='/admin'||path==='/admin/'||path==='/admin.html'){
 if(!hasWorkSession&&!(session&&await hasAdminEntry(req,env.ADMIN_PASSWORD,session.nonce)))return loginPage('',u);
 return adminDocument(session);
}
if((path==='/admin.js'||path==='/theme-admin.js')&&!session)return new Response('Forbidden',{status:403});
const storefrontPath=/^\/(?:index\.html|promotions|produit(?:-[\w-]+)?\.html)?$/.test(path);
const adminStorefront=storefrontPath&&u.searchParams.get('mode')==='admin';
const adminStorefrontRequest=authenticated&&req.headers.get('X-Cebo-Storefront-Admin')==='1';
if(adminStorefront&&!session)return Response.redirect(new URL('/admin?boutique=1',u),303);
const previewAllowed=(adminStorefront&&Boolean(session))||adminStorefrontRequest||
 (Boolean(session)&&['availability','ads','appearance'].includes(u.searchParams.get('preview')));
if(env.DB&&!previewAllowed&&(path==='/'||path==='/index.html'||path==='/promotions'||/^\/produit(?:-[\w-]+)?\.html$/.test(path))){if(availability(await get(env.DB,'config')||defaults).mode!=='open'){let r=asset('/closed.html');return new Response(r.body,{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}})}}
if(path==='/produit-duo-thermos-argente.html')return Response.redirect(new URL('/produit-duo-thermos-dore.html',req.url),302);
if(path==='/produit-12.html')return Response.redirect(new URL('/produit-11.html?taille=Grande',req.url),302);
if(!path.startsWith('/api/')){
 const storefront=path==='/promotions'||/^\/produit(?:-[\w-]+)?\.html$/.test(path);
 const page=asset(storefront?'/index.html':path);
 if(adminStorefront&&page){
  const headers=new Headers(page.headers);
  headers.set('Cache-Control','no-store');
  if(!hasWorkSession&&await hasAdminEntry(req,env.ADMIN_PASSWORD,session.nonce)){
   headers.append('Set-Cookie',adminCookie('cebo_admin_entry','',0));
   const meta='<meta name="cebo-storefront-visit" content="'+session.nonce+'">';
   return new Response((await page.text()).replace('<head>','<head>'+meta),{headers});
  }
  return new Response(page.body,{headers});
 }
 return page||new Response('Page introuvable',{status:404});
}
if(!env.DB)return json({error:'Base de données indisponible'},503);
const isAdmin=path.startsWith('/api/admin/');if(isAdmin&&!authenticated)return json({error:'Connexion administrateur requise'},403);
if(method!=='GET'&&req.headers.get('Origin')!==u.origin)return json({error:'Origine non autorisée'},403);
if(path==='/api/admin/work-session'&&method==='POST'){
 if(hasWorkSession)return json({expires:session.expires});
 const work=await createAdminSession(env.ADMIN_PASSWORD,'work',workSessionMs);
 const result=json({expires:work.expires});
 result.headers.append('Set-Cookie',adminCookie('cebo_admin',work.value,workSessionMs/1000));
 return result;
}
if(path==='/api/admin/work-session'&&method==='DELETE'){
 const result=json({ok:true});
 result.headers.append('Set-Cookie',adminCookie('cebo_admin','',0));
 result.headers.append('Set-Cookie',adminCookie('cebo_admin_entry','',0));
 return result;
}
if(path==='/api/admin/continue'&&method==='POST'){
 const entry=await adminEntry(env.ADMIN_PASSWORD,session.nonce,Date.now()+entrySeconds*1000);
 const result=json({ok:true});
 result.headers.append('Set-Cookie',adminCookie('cebo_admin_entry',entry,entrySeconds));
 return result;
}
if(path==='/api/session'&&method==='GET')return json({admin:adminStorefrontRequest});
await init(env.DB);const db=env.DB,config=await get(db,'config')||defaults;
if(path==='/api/availability'&&method==='GET')return json(availability(config));
if(['/api/order','/api/products','/api/catalogue','/api/newsletter'].includes(path)&&availability(config).mode!=='open'&&!(['/api/products','/api/catalogue'].includes(path)&&method==='GET'&&previewAllowed))return json({error:'Boutique temporairement fermée'},503);
if(path==='/api/visit'&&method==='POST'){let b=await req.json();if(typeof b.id!=='string'||!/^[-a-f0-9]{36}$/i.test(b.id))return json({error:'Session invalide'},400);if(authenticated)return json({ok:true});await db.prepare('CREATE TABLE IF NOT EXISTS visitor_presence (id TEXT PRIMARY KEY, seen INTEGER NOT NULL)').run();let now=Date.now();await db.batch([db.prepare('INSERT INTO visitor_presence VALUES (?,?) ON CONFLICT(id) DO UPDATE SET seen=excluded.seen').bind(b.id,now),db.prepare('DELETE FROM visitor_presence WHERE seen<?').bind(now-86400000)]);return json({ok:true})}
if(path==='/api/admin/traffic'&&method==='GET'){await db.prepare('CREATE TABLE IF NOT EXISTS visitor_presence (id TEXT PRIMARY KEY, seen INTEGER NOT NULL)').run();let now=Date.now(),r=await db.prepare('SELECT COUNT(*) AS today, COALESCE(SUM(CASE WHEN seen>=? THEN 1 ELSE 0 END),0) AS active FROM visitor_presence WHERE seen>=?').bind(now-90000,now-86400000).first();return json({today:Number(r.today),active:Number(r.active)})}

if(path==='/api/catalogue'&&method==='GET'){
 if(u.searchParams.get('menu')==='1'){
  const visible=(await products(db)).filter(product=>product.visible);
  return json({
   categories:config.categories.map(({name,title,subs,image})=>({name,title,subs,image})),
   products:visible.map(({id,cat,sub,visible})=>({id,cat,sub,visible})),
   categoryMemberships:config.categoryMemberships||[]
  });
 }
 const canManage=adminStorefrontRequest;
 const hiddenView=canManage&&u.searchParams.get('masques')==='1';
 const editingId=canManage?u.searchParams.get('fiche'):null;
 const catalogue=publicProducts(await products(db),config,p=>p.visible||hiddenView||p.id===editingId);
 return json({products:catalogue,hiddenView,config:{...config,promotions:undefined,adDraft:undefined}});
}
if(path==='/api/products'&&method==='GET')return json(publicProducts(await products(db),config));
if(path==='/api/config'&&method==='GET')return json({...config,promotions:undefined,adDraft:undefined});
if(path==='/api/newsletter'&&method==='POST'){let b=await req.json(),email=text(b.email,254).toLowerCase();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return json({error:'E-mail invalide'},400);await db.prepare('INSERT OR IGNORE INTO newsletter VALUES (?,?)').bind(email,new Date().toISOString()).run();return json({ok:true})}
if(path==='/api/promo-quote'&&method==='POST'){let b=await req.json(),code=text(b.code,80).toUpperCase(),ps=publicProducts(await products(db),config),items=b.items;if(!code||!Array.isArray(items)||!items.length||items.length>50)return json({error:'Code ou panier invalide'},400);let saving=0,matched=false;for(const original of items){const i=resolveClearHandleThermosItem(original,ps);let p=ps.find(p=>p.id===String(i.id)),v=i.variant?p?.variants.find(v=>v.name===i.variant):p,qty=num(i.qty);if(!p||!v||v.price==null||qty==null||qty<1||qty>50)continue;let promo=(config.promotions||[]).find(r=>r.code&&String(r.code).toUpperCase()===code&&promoActive(r)&&promoMatches(r,p));if(promo){matched=true;saving+=(v.price-discounted(v.price,promo))*qty}}return matched?json({saving}):json({error:'Code promotionnel invalide pour ce panier.'},400)}
if(path==='/api/order'&&method==='POST'){let b=await req.json(),fields={};for(let k of ['name','phone','wilaya','commune','address']){fields[k]=text(b[k]);if(!fields[k])return json({error:'Informations de livraison incomplètes'},400)}if(!/^\+?[0-9 ()-]{8,20}$/.test(fields.phone))return json({error:'Téléphone invalide'},400);if(b.email){let email=text(b.email,254);if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return json({error:'E-mail invalide'},400);fields.email=email}fields.postal=text(b.postal,20);if(b.billingMode==='different'){fields.billingAddress=text(b.billingAddress,300);if(!fields.billingAddress)return json({error:'Adresse de facturation requise'},400)}let ps=publicProducts(await products(db),config),items=[],mode=b.mode==='bureau'?'bureau':'domicile',delivery=config.delivery.find(d=>d.wilaya===fields.wilaya);if(!delivery)return json({error:'Tarif de livraison non configuré pour cette wilaya'},400);
if(!Array.isArray(b.items)||!b.items.length||b.items.length>50)return json({error:'Panier invalide'},400);
let seen=new Set();for(const original of b.items){const item=resolveClearHandleThermosItem(original,ps);let p=ps.find(x=>x.id===String(item.id)),qty=num(item.qty),variant=item.variant?String(item.variant):'',v=variant?p?.variants.find(x=>x.name===variant):null,key=item.id+'~'+variant;if(seen.has(key)||!p||qty===null||qty<1||qty>50||(p.variants.length&&!v)||(variant&&!v)||v?.available===false||!Number.isFinite(v?v.price:p.price))return json({error:'Article ou variante indisponible à la commande'},400);seen.add(key);items.push({id:p.id,name:p.name,variant,qty,price:v?v.price:p.price,img:(v?.img||p.img||"").startsWith("/")?(v?.img||p.img):""})}
let code=text(b.code,80).toUpperCase();if(code){let matched=false;for(let i of items){let now=Date.now(),promo=config.promotions.find(x=>x.active&&String(x.code||'').toUpperCase()===code&&promoMatches(x,ps.find(p=>p.id===i.id))&&(!x.start||Date.parse(x.start)<=now)&&(!x.end||Date.parse(x.end)+86400000>now));if(promo){matched=true;i.price=discounted(i.price,promo)}}if(!matched)return json({error:'Code promotionnel invalide'},400)}let fees=delivery[mode]===null||delivery[mode]===undefined||delivery[mode]===''?null:num(delivery[mode]);if(fees===null)return json({error:'Livraison indisponible'},400);let id='CB-'+crypto.randomUUID().replaceAll('-','').slice(0,10).toUpperCase(),created=new Date().toISOString(),data={...fields,mode,fees,items,total:fees+items.reduce((s,i)=>s+i.price*i.qty,0)};
await db.prepare('INSERT INTO orders VALUES (?,?,?,?)')
 .bind(id,created,JSON.stringify(data),'En attente').run();
return json({id,total:data.total})}
if(path==='/api/admin/data'&&method==='GET'){
// Remove only the explicitly identified cancelled test order from the development shop.
const testId='CB-8a7322bf-7327-4032-816f-84211018a6e6';
if(u.hostname==='cebo-maison.flowerytoffee1.chatgpt.site'){
 const test=await db.prepare("SELECT id FROM orders WHERE id=? AND status='Annulée'").bind(testId).first();
 if(test) await db.prepare("DELETE FROM orders WHERE id=? AND status='Annulée'").bind(testId).run();
}
let rows=(await db.prepare('SELECT * FROM orders ORDER BY created DESC').all()).results;return json({products:await products(db),orders:rows.map(r=>({...JSON.parse(r.data),id:r.id,reference:r.id.length>13?'CB-'+r.id.slice(3).replaceAll('-','').slice(0,10).toUpperCase():r.id,created:r.created,status:r.status})),config:{...config,adDraft:await get(db,'advert_draft')},newsletter:(await db.prepare('SELECT * FROM newsletter ORDER BY created DESC').all()).results})}
if(path==='/api/admin/appearance'&&method==='GET')return json({draft:await get(db,'appearance_draft')});
if(path==='/api/admin/appearance'&&method==='POST'){let b=await req.json(),a=cleanAppearance(b.theme);if(JSON.stringify(a).length>900000)return json({error:'Images trop volumineuses. Réduisez le nombre de grandes photos.'},400);if(b.action==='publish'){let {hero,logo,...appearance}=a;let next={...config,appearance,advert:hero,...(Array.isArray(config.adverts)?{adverts:[hero,...config.adverts.slice(1)]}:{}),logo,color:appearance.colors.accent,banner:appearance.topText};if(JSON.stringify(next).length>950000)return json({error:'Réglages trop volumineux.'},400);await db.batch([db.prepare('INSERT INTO settings VALUES (?,?) ON CONFLICT(id) DO UPDATE SET data=excluded.data').bind('config',JSON.stringify(next)),db.prepare('DELETE FROM settings WHERE id=?').bind('appearance_draft')]);return json({ok:true})}if(b.action==='draft'){await db.prepare('INSERT INTO settings VALUES (?,?) ON CONFLICT(id) DO UPDATE SET data=excluded.data').bind('appearance_draft',JSON.stringify(a)).run();return json({ok:true})}return json({error:'Action inconnue'},400)}
if(path==='/api/admin/appearance'&&method==='DELETE'){await db.prepare('DELETE FROM settings WHERE id=?').bind('appearance_draft').run();return json({ok:true})}
if(path==='/api/admin/brands'&&['POST','DELETE'].includes(method)){
 const b=await req.json(),oldName=text(method==='DELETE'?b.name:b.oldName,80).trim(),name=method==='DELETE'?'':text(b.name,80).trim(),ps=await products(db);
 const brands=(config.brands||[]).filter(x=>x.name!==oldName);
 if(method==='POST'){
  if(!name)return json({error:'Nom de marque requis'},400);
  if(name!==oldName&&(brands.some(x=>x.name.toLowerCase()===name.toLowerCase())||ps.some(p=>p.brand&&p.brand.toLowerCase()===name.toLowerCase()&&p.brand!==oldName)))return json({error:'Cette marque existe déjà.'},400);
  const logo=image(b.logo);if(b.logo&&!logo)return json({error:'Logo invalide ou trop volumineux.'},400);
  brands.push({name,logo});
 }
 const next={...config,brands};
 if(oldName&&oldName!==name)next.promotions=(config.promotions||[]).flatMap(r=>r.scope==='brand'&&r.brand===oldName?(name?[{...r,brand:name}]:[]):[r]);
 if(JSON.stringify(next).length>950000)return json({error:'Taille maximale des réglages atteinte.'},400);
 const ops=[db.prepare('UPDATE settings SET data=? WHERE id=?').bind(JSON.stringify(next),'config')];
 if(oldName&&oldName!==name)ops.push(db.prepare("UPDATE products SET data=json_set(data,'$.brand',?) WHERE json_extract(data,'$.brand')=?").bind(name,oldName));
 await db.batch(ops);return json({ok:true});
}
if(path==='/api/admin/brand'&&method==='POST'){let b=await req.json(),r=await db.prepare("UPDATE products SET data=json_set(data,'$.brand',?) WHERE id=?").bind(text(b.brand,80),text(b.id,80)).run();return r.meta.changes?json({ok:true}):json({error:'Produit introuvable'},404)}
if(path==='/api/admin/adverts'&&method==='POST'){let b=await req.json(),adverts=(Array.isArray(b.adverts)?b.adverts.slice(0,8):[]).map(a=>({enabled:a.enabled===true,eyebrow:text(a.eyebrow,100),title:text(a.title,120),subtitle:text(a.subtitle,500),button:text(a.button,70),category:text(a.category,80),image:image(a.image),...adPresentation(a),animate:a.animate===true,destination:typeof a.destination==='string'&&/^\/(?!\/)[^\r\n\\]*$/.test(a.destination)?text(a.destination,600):''})),carousel={autoplay:b.carousel?.autoplay!==false,seconds:Math.max(3,Math.min(15,Math.round(Number(b.carousel?.seconds)||5))),transition:['slide','zoom','fade'].includes(b.carousel?.transition)?b.carousel.transition:'slide'},draft={adverts,carousel};let value=JSON.stringify(b.publish?{...config,...draft,advert:adverts[0]||{enabled:false}}:draft);if(value.length>950000)return json({error:'Photos trop volumineuses.'},400);await db.batch([db.prepare('INSERT INTO settings VALUES (?,?) ON CONFLICT(id) DO UPDATE SET data=excluded.data').bind(b.publish?'config':'advert_draft',value),...(b.publish?[db.prepare('DELETE FROM settings WHERE id=?').bind('advert_draft')]:[])]);return json({ok:true})}
if(path==='/api/admin/assign'&&method==='POST'){let b=await req.json(),id=text(b.id,80),cat=text(b.cat,80),sub=text(b.sub,80),category=config.categories.find(x=>x.name===cat);if(!category||(sub&&!category.subs.includes(sub)))return json({error:'Catégorie ou sous-catégorie invalide'},400);let r=await db.prepare("UPDATE products SET data=json_set(data,'$.cat',?,'$.sub',?) WHERE id=?").bind(cat,sub,id).run();return r.meta.changes?json({ok:true}):json({error:'Produit introuvable'},404)}
if(path==='/api/admin/product-visibility'&&method==='POST'){
 const {id,visible}=await req.json();
 if(typeof id!=='string'||typeof visible!=='boolean')return json({error:'Visibilité invalide'},400);
 const result=await db.prepare("UPDATE products SET data=json_set(data,'$.visible',json(?)) WHERE id=?")
  .bind(JSON.stringify(visible),id).run();
 return result.meta.changes?json({ok:true}):json({error:'Produit introuvable'},404);
}
if(path==='/api/admin/product'&&method==='GET'){
 const row=await db.prepare('SELECT data FROM products WHERE id=?').bind(u.searchParams.get('id')||'').first();
 return row?json({product:JSON.parse(row.data),config:{categories:config.categories}}):json({error:'Produit introuvable'},404);
}
if(path==='/api/admin/product'&&method==='POST'){let p=cleanProduct(await req.json());let category=config.categories.find(x=>x.name===p.cat);if(!category||(p.sub&&!category.subs.includes(p.sub)))return json({error:'Choisissez une catégorie et une sous-catégorie existantes.'},400);await db.prepare('INSERT INTO products VALUES (?,?) ON CONFLICT(id) DO UPDATE SET data=excluded.data').bind(p.id,JSON.stringify(p)).run();return json({ok:true,id:p.id})}
if(path==='/api/admin/product'&&method==='DELETE'){let b=await req.json();await db.prepare('DELETE FROM products WHERE id=?').bind(String(b.id)).run();return json({ok:true})}
if(path==='/api/admin/status'&&method==='POST'){let b=await req.json();if(!statuses.includes(b.status))return json({error:'Statut invalide'},400);await db.prepare('UPDATE orders SET status=? WHERE id=?').bind(b.status,String(b.id)).run();return json({ok:true})}
if((path==='/api/admin/category-membership'||path==='/api/admin/catalog-order')&&method==='POST'){
 let b=await req.json(),cat=text(b.cat,80),sub=text(b.sub,80),c=config.categories.find(x=>x.name===cat),ps=await products(db),ids=[...new Set((Array.isArray(b.ids)?b.ids:[]).filter(id=>ps.some(p=>p.id===id)))];
 if((cat&&!c)||(sub&&(!c||!c.subs.includes(sub))))return json({error:'Catégorie invalide'},400);
 let next={...config};
 if(path.endsWith('category-membership')){if(!cat)return json({error:'Catégorie requise'},400);let ms=next.categoryMemberships||[];for(let id of ids){let p=ps.find(p=>p.id===id);if(!((p.cat===cat&&(!sub||p.sub===sub))||ms.some(m=>m.id===id&&m.cat===cat&&m.sub===sub)))ms.push({id,cat,sub})}next.categoryMemberships=ms}
 else{
  const key=JSON.stringify([cat||'Tout',sub||'']);
  next.catalogOrders={...(next.catalogOrders||{}),[key]:ids};
  next.catalogueManualOrder={...(next.catalogueManualOrder||{}),[key]:true};
 }
 await db.prepare('UPDATE settings SET data=? WHERE id=?').bind(JSON.stringify(next),'config').run();return json({ok:true});
}
if(path==='/api/admin/gift-category'&&method==='POST'){
 const {title:rawTitle,coverImage:rawCover}=await req.json();
 const title=text(rawTitle,100);
 if(!title)return json({error:'Le nom de la rubrique est obligatoire.'},400);
 const coverImage=image(rawCover);
 if(rawCover!==undefined&&rawCover!==''&&!coverImage)return json({error:'Photo non valide.'},400);
 const patch={appearance:{copy:{giftTitle:title}}};
 if(rawCover!==undefined)patch.giftCoverImage=coverImage;
 const saved=await db.prepare(`UPDATE settings SET data=json_patch(data,?)
   WHERE id='config' RETURNING json_extract(data,'$.giftCoverImage') AS coverImage`)
  .bind(JSON.stringify(patch)).first();
 return json({title,coverImage:saved?.coverImage||''});
}
if((path==='/api/admin/gift-products'||path==='/api/admin/home-selection')&&method==='POST'){
 const {ids} = await req.json();
 const gifts=path.endsWith('gift-products');
 let next=null;
 if(gifts||ids!==null){
  const catalogue = new Set((await products(db)).map(product=>product.id));
  if(!Array.isArray(ids)||ids.length>(gifts?catalogue.size:4)||ids.some(id=>!catalogue.has(id))){
   return json({error:gifts?'Le catalogue a changé. Actualise la page avant de réessayer.':'Choisis jusqu’à quatre articles présents dans le catalogue.'},400);
  }
  next=[...new Set(ids)];
 }
 await db.prepare("UPDATE settings SET data=json_set(data,?,json(?)) WHERE id='config'")
  .bind(gifts?'$.giftProductIds':'$.homeSelectionIds',JSON.stringify(next)).run();
 return json({ids:next});
}
if(path==='/api/admin/home-tile-dominance'&&method==='POST'){
 const {dominance} = await req.json();
 const known = new Set(['idees-cadeaux',...config.categories.map(category=>category.name)]);
 const next = {};
 for(const device of ['mobile','desktop']){
  const names = dominance?.[device];
  if(!Array.isArray(names)||names.length>known.size||names.some(name=>!known.has(name))){
   return json({error:'Les catégories ont changé. Actualise la page avant de réessayer.'},400);
  }
  next[device] = [...new Set(names)];
 }
 await db.prepare("UPDATE settings SET data=json_set(data,'$.homeTileDominance',json(?)) WHERE id='config'")
  .bind(JSON.stringify(next)).run();
 return json({dominance:next});
}
if(path==='/api/admin/config'&&method==='POST'){let b=await req.json();let next={...config};let subcategoryRenames=[];if('categoryTileSize'in b)next.categoryTileSize=Math.max(120,Math.min(280,Math.round(Number(b.categoryTileSize)||165)));if(Array.isArray(b.adminNavOrder))next.adminNavOrder=[...new Set(b.adminNavOrder.map(x=>text(x,80)).filter(Boolean))].slice(0,30);if('availabilityBackground'in b)next.availability={...(config.availability||{mode:'open'}),background:image(b.availabilityBackground)};if('availability'in b){let a=b.availability||{};if(!['open','closed','countdown'].includes(a.mode))return json({error:'Mode invalide'},400);if(a.mode==='countdown'&&!(Date.parse(a.reopenAt)>Date.now()))return json({error:'Choisissez une date future'},400);next.availability={mode:a.mode,title:text(a.title,120),message:text(a.message,500),background:image(a.background),reopenAt:a.mode==='countdown'?new Date(a.reopenAt).toISOString():''}}if('availabilityText' in b){
 const {title,message}=b.availabilityText||{};
 next.availability={...(next.availability||{mode:'open'}),title:text(title,120),message:text(message,500)};
}
for(let k of ['banner','phone','email','address','social','terms'])if(k in b)next[k]=text(b[k],4000);if('logo'in b)next.logo=image(b.logo);if(next.appearance&&'banner'in b)next.appearance={...next.appearance,topText:next.banner};if('cataloguePageSize'in b){let n=Number(b.cataloguePageSize);if(!Number.isInteger(n)||n<1||n>400)return json({error:'Choisissez entre 1 et 400 produits par page.'},400);next.cataloguePageSize=n}if('cataloguePaginationMode'in b){if(!['size','pages'].includes(b.cataloguePaginationMode))return json({error:'Mode de pagination invalide.'},400);next.cataloguePaginationMode=b.cataloguePaginationMode}if('catalogueTargetPages'in b){let n=Number(b.catalogueTargetPages);if(!Number.isInteger(n)||n<1||n>400)return json({error:'Choisissez entre 1 et 400 pages.'},400);next.catalogueTargetPages=n}if('carousel'in b){let a=b.carousel||{};next.carousel={autoplay:a.autoplay!==false,seconds:Math.max(3,Math.min(15,Math.round(Number(a.seconds)||5))),transition:['slide','zoom','fade'].includes(a.transition)?a.transition:'slide'}}if(Array.isArray(b.translations)){next.translations=b.translations.slice(0,500).map(x=>({fr:text(x.fr,4000),ar:text(x.ar,4000)})).filter(x=>x.fr&&x.ar)}if('adverts'in b){let ads=Array.isArray(b.adverts)?b.adverts.slice(0,8):[];next.adverts=ads.map(a=>({enabled:a.enabled===true,eyebrow:text(a.eyebrow,100),title:text(a.title,120),subtitle:text(a.subtitle,500),image:image(a.image),button:text(a.button,70),category:text(a.category,80),destination:typeof a.destination==='string'&&/^\/(?!\/)[^\r\n\\]*$/.test(a.destination)?text(a.destination,600):'',...adPresentation(a),animate:a.animate===true}));next.advert=next.adverts[0]||{enabled:false};}if('advert'in b){let a=b.advert||{};next.advert={enabled:a.enabled===true,eyebrow:text(a.eyebrow,100),title:text(a.title,120),subtitle:text(a.subtitle,300),image:image(a.image),button:text(a.button,50),category:text(a.category,80),destination:typeof a.destination==='string'&&/^\/(?!\/)[^\r\n\\]*$/.test(a.destination)?text(a.destination,600):'',...adPresentation(a),animate:a.animate===true}}if(/^#[0-9a-f]{6}$/i.test(b.color||'')){next.color=b.color;if(next.appearance)next.appearance={...next.appearance,colors:{...next.appearance.colors,accent:b.color}}}for(let k of ['brands','delivery'])if(Array.isArray(b[k]))next[k]=b[k].slice(0,200);if(Array.isArray(b.promotions)){let rows=b.promotions.slice(0,200).map(r=>({scope:['all','category','brand','product'].includes(r.scope)?r.scope:'product',productId:text(r.productId,80),category:text(r.category,80),brand:text(r.brand,80),mode:r.mode==='DA'?'DA':'%',value:Number(r.value),code:text(r.code,80).toUpperCase(),start:text(r.start,10),end:text(r.end,10),active:r.active===true}));if(rows.some(r=>!Number.isFinite(r.value)||r.value<=0||(r.mode==='%'&&r.value>100)||(r.start&&r.end&&r.start>r.end)||(r.scope==='product'&&!r.productId)||(r.scope==='category'&&!r.category)||(r.scope==='brand'&&!r.brand)))return json({error:'Offre invalide.'},400);next.promotions=rows};if(Array.isArray(b.categories)){
 const cats=b.categories.slice(0,100).map(x=>({name:text(x.name,80),title:text(x.title,100),subs:[...new Set((Array.isArray(x.subs)?x.subs:[]).map(v=>text(v,80)).filter(Boolean))],image:image(x.image)}));
 if(cats.some(x=>!x.name||!x.title)||new Set(cats.map(x=>x.name)).size!==cats.length)return json({error:'Catégories non valides ou en double.'},400);
 subcategoryRenames=readSubcategoryRenames(b.subcategoryRenames,config.categories,cats);
 if(!subcategoryRenames)return json({error:'Renommage invalide. Actualise la liste et choisis un nom de sous-catégorie disponible.'},400);
 const renameMap=new Map(subcategoryRenames.map(({category,from,to})=>[JSON.stringify([category,from]),to]));
 const before=new Map(config.categories.map(category=>[category.name,category]));
 const after=new Map(cats.map(category=>[category.name,category]));
 for(const {id,name,cat,sub} of await products(db)){
  const previous=before.get(cat),category=after.get(cat);
  const renamed=renameMap.get(JSON.stringify([cat,sub]))??sub;
  if((!category&&previous)||(sub&&previous?.subs.includes(sub)&&!category?.subs.includes(renamed))){
   return json({error:'Réaffectez le produit « '+name+' » avant de supprimer sa catégorie ou sous-catégorie.',product:{id,name}},400);
  }
 }
 next.categories=cats;
 if(subcategoryRenames.length)applySubcategoryRenames(next,subcategoryRenames,renameMap);
}
if(JSON.stringify(next).length>950000)return json({error:'Photos trop volumineuses. Réduisez leur taille ou leur nombre.'},400);
if(subcategoryRenames.length){
 if(!await saveRenamedSubcategories(db,config,next,subcategoryRenames))return json({error:'Les catégories ont changé. Actualise la page avant de réessayer.'},409);
 return json({ok:true});
}
await db.prepare('INSERT INTO settings VALUES (?,?) ON CONFLICT(id) DO UPDATE SET data=excluded.data').bind('config',JSON.stringify(next)).run();return json({ok:true})}
return json({error:'Introuvable'},404)
}catch(e){return json({error:'Opération impossible. Vérifiez les données et réessayez.'},500)}}};

async function updateUtensilPhotos(db){
 const marker='utensil_photo_corrections_v1';
 if(db.completedMigrations.has(marker))return;
 const replacements=[
  ['presse-ail-metallique-naive-cook','/cebo-accessoires-cuisine-2110.webp','/cebo-presse-ail-photo.webp'],
  ['roulette-pizza-lisse-bois','/cebo-ustensile-service-2094.webp','/cebo-roulette-lisse-inox.webp'],
  ['roulette-pate-crantee-bois','/cebo-ustensile-service-2095.webp','/cebo-roulette-crantee-inox.webp']
 ];
 const angled='/cebo-ustensile-bois-2100.webp';
 const front='/cebo-ustensile-bois-2101.webp';
 await db.batch([
  ...replacements.map(([id,oldPhoto,newPhoto])=>db.prepare(
   'UPDATE products SET data=replace(data,?,?) WHERE id=?'
  ).bind(JSON.stringify(oldPhoto),JSON.stringify(newPhoto),id)),
  db.prepare(`UPDATE products SET data=json_set(replace(data,?,?), '$.img', ?)
   WHERE id=? AND json_extract(data,'$.img')=?`
  ).bind(JSON.stringify(front),JSON.stringify(angled),front,'spatule-large-manche-bois',angled),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}

async function addGoldUtensilsAndPlanter(db){
 const marker='gold_utensils_and_planter_v1';
 if(db.completedMigrations.has(marker))return;
 const photo=id=>'/cebo-dore-jardin-'+id+'.webp';
 const base={brand:'',stock:0,cost:0,originalPrice:0,visible:true,featured:true,hoverPhoto:'none',photos:[],variants:[]};
 const utensils=[
  [2087,'ecumoire-doree','Écumoire dorée',350,'Tête ronde perforée et long manche doré avec ouverture de suspension.'],
  [2085,'spatule-pleine-doree','Spatule pleine dorée',350,'Spatule à tête large et pleine, avec long manche doré.'],
  [2084,'spatule-ajouree-doree','Spatule ajourée dorée',350,'Tête large à cinq fentes et long manche doré.'],
  [2082,'louche-doree-gravee','Louche dorée gravée',3500,'Louche ronde et profonde à motifs décoratifs sur le manche et dans le cuilleron.'],
  [2081,'louche-doree-cerises','Louche dorée à motif cerises',450,'Cuilleron carré aux angles arrondis et manche orné de deux cerises rouges.'],
  [2079,'fouet-dore-manche-bois','Fouet doré à manche en bois',450,'Fouet à fils dorés, manche en bois clair et embout décapsuleur.']
 ].map(([assetId,id,name,price,desc])=>({
  ...base,id,name,price,desc,img:photo(assetId),cat:'Ustensiles de cuisine',sub:'Ustensiles'
 }));
 const planter={
  ...base,id:'pot-decoratif-blanc-pelle',name:'Pot décoratif blanc avec pelle',cat:'Maison',sub:'Objets décoratifs',
  price:1650,img:photo(2073),photos:[photo(2074)],variantKind:'color',
  desc:'Pot blanc à motif en relief et pelle décorative sur un socle commun. Deux modèles au choix, vendus à l’unité.',
  variants:[
   ['Fleurs roses',2073,'#a95363'],
   ['Feuillage vert',2074,'#4f6642']
  ].map(([name,assetId,color])=>({name,color,img:photo(assetId),price:1650,stock:0,cost:0,originalPrice:0,available:true}))
 };
 await db.batch([
  ...[...utensils,planter].map(product=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(product.id,JSON.stringify(product))),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}

async function addVasesAndSeasoningAccessories(db){
 const marker='vases_and_seasoning_accessories_v1';
 if(db.completedMigrations.has(marker))return;
 const photo=id=>'/cebo-vases-assaisonnement-'+id+'.webp';
 const base={brand:'',stock:0,cost:0,originalPrice:0,visible:true,featured:true,hoverPhoto:'none',photos:[],variants:[]};
 const variant=(name,assetId,price,color)=>({name,img:photo(assetId),price,color,stock:0,cost:0,originalPrice:0,available:true});
 const products=[
  {...base,id:'vase-cannele-bleu-petrole-dore',name:'Vase cannelé bleu pétrole et doré',cat:'Maison',sub:'Vases',
   price:2950,img:photo(2069),photos:[photo(2070)],variantKind:'size',
   variants:[variant('Petit',2069,2950,'#153646'),variant('Grand',2070,3500,'#153646')],
   desc:'Vase bleu pétrole à relief cannelé, avec deux bandes dorées au col et à la base. Deux tailles vendues à l’unité.'},
  {...base,id:'distributeur-assaisonnement-carre',name:'Distributeur d’assaisonnement carré',cat:'Vaisselle',sub:'Accessoires de table',
   price:600,img:photo(2050),photos:[photo(2051)],variantKind:'color',
   variants:[variant('Argenté',2050,600,'#a6a6a6'),variant('Argenté et doré',2051,600,'#b89948')],
   desc:'Distributeur carré à base transparente, avec corps brossé et couvercle verseur. Deux finitions vendues à l’unité.'},
  {...base,id:'pulverisateur-huile-capuchon-dore',name:'Pulvérisateur d’huile à capuchon doré',cat:'Vaisselle',sub:'Carafes, bouteilles et brocs',
   price:300,img:photo(2052),desc:'Flacon cylindrique transparent avec tête de pulvérisation dorée et buse noire.'},
  ...[
   ['moulin-poivre-noir', 'Moulin à poivre noir',2046,500,'Moulin manuel noir à tête arrondie et vis de réglage argentée.'],
   ['moulin-poivre-cristal-dore','Moulin à poivre en cristal à tête dorée',2047,1800,'Corps transparent à reliefs et tête ronde dorée.'],
   ['moulin-poivre-cristal-transparent','Moulin à poivre en cristal transparent',2044,900,'Moulin transparent avec tête bombée et vis de réglage argentée.']
  ].map(([id,name,assetId,price,desc])=>({...base,id,name,price,desc,img:photo(assetId),cat:'Vaisselle',sub:'Accessoires de table'}))
 ];
 await db.batch([
  ...products.map(product=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(product.id,JSON.stringify(product))),
  ...[2073,2074].map(id=>db.prepare('UPDATE products SET data=replace(data,?,?) WHERE id=?')
   .bind(JSON.stringify('/cebo-dore-jardin-'+id+'.webp'),JSON.stringify('/cebo-pot-anneau-'+id+'.webp'),'pot-decoratif-blanc-pelle')),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}

async function addJarsAndOliveOilBottles(db){
 const marker='jars_and_olive_oil_bottles_v1';
 if(db.completedMigrations.has(marker))return;
 const photo=id=>'/cebo-bocaux-huiliers-'+id+'.webp';
 const base={brand:'',stock:0,cost:0,originalPrice:0,visible:true,featured:true,hoverPhoto:'none',photos:[],variants:[]};
 const jars=[
  [2042,'bocal-cylindrique-couvercle-bambou','Bocal cylindrique en verre à couvercle en bambou',240,'Bocal transparent à parois droites et couvercle plat.'],
  [2037,'petit-pot-verre-bambou-hermetique','Petit pot hermétique en verre à couvercle en bambou',150,'Petit pot arrondi en verre avec couvercle en bambou et fermeture hermétique.'],
  [2040,'pot-bas-verre-couvercle-effet-bois','Pot bas en verre à couvercle effet bois',150,'Pot rond et bas, avec un couvercle plein à finition effet bois.'],
  [2039,'pot-bas-verre-couvercle-argente','Pot bas en verre à couvercle argenté',150,'Pot rond et bas avec couvercle à bord argenté et centre transparent.'],
  [2041,'pot-bas-verre-couvercle-fenetre-bois','Pot bas en verre à couvercle effet bois avec fenêtre',null,'Pot rond et bas avec couvercle à bord effet bois et centre transparent.']
 ].map(([assetId,id,name,price,desc])=>({...base,id,name,price,desc,img:photo(assetId),cat:'Rangement de cuisine',sub:'Bocaux et pots'}));
 const products=[
  ...jars,
  {...base,id:'saliere-moulin-manivelle-bambou',name:'Salière moulin à manivelle en bambou',price:1200,img:photo(2043),
   cat:'Vaisselle',sub:'Accessoires de table',desc:'Moulin à sel à manivelle avec base en bambou et réservoir transparent.'},
  {...base,id:'huilier-verre-vert-olive-oil',name:'Huilier en verre vert Olive Oil',price:250,img:photo(2035),photos:[photo(2036)],
   cat:'Vaisselle',sub:'Carafes, bouteilles et brocs',variantKind:'size',
   desc:'Huilier en verre vert foncé à bec verseur, avec inscription Olive Oil et motif de branche d’olivier dorés.',
   variants:[['25 cl',2035,250],['50 cl',2036,350]].map(([name,assetId,price])=>({
    name,img:photo(assetId),price,stock:0,cost:0,originalPrice:0,available:true,color:'#45451c'
   }))}
 ];
 await db.batch([
  ...products.map(product=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(product.id,JSON.stringify(product))),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}

async function addGlassJarsAndKitchenRacks(db){
 const marker='glass_jars_and_kitchen_racks_v1';
 if(db.completedMigrations.has(marker))return;
 const photo=id=>'/cebo-bocaux-supports-'+id+'.webp';
 const base={brand:'',stock:0,cost:0,originalPrice:0,visible:true,featured:true,hoverPhoto:'none',
  cat:'Rangement de cuisine',sub:'Bocaux et pots',photos:[],variants:[]};
 const glassJars=[
  ['bocal-verre-fermeture-metal','Bocal en verre à fermeture métallique',2032,450,2033,550,
   'Bocal transparent avec couvercle en verre, joint noir et fermeture à levier métallique.'],
  ['bocal-verre-cannele-couvercle-verre','Bocal cannelé avec couvercle en verre',2030,450,2029,750,
   'Bocal transparent à cannelures verticales et couvercle en verre à bouton.']
 ].map(([id,name,smallId,smallPrice,largeId,largePrice,desc])=>({
  ...base,id,name,desc,price:smallPrice,img:photo(smallId),photos:[photo(largeId)],variantKind:'size',
  variants:[['Petit',smallId,smallPrice],['Grand',largeId,largePrice]].map(([name,assetId,price])=>({
   name,img:photo(assetId),price,color:'#e5e5e5',available:true,stock:0,cost:0,originalPrice:0
  }))
 }));
 const racks=[
  [2027,'ensemble-assaisonnement-support-dore-effet-bois','Ensemble d’assaisonnement effet bois sur support doré',5200,
   'Support doré avec six petits pots, quatre grands bocaux et deux bouteilles à bec verseur.'],
  [2026,'ensemble-sept-pots-blancs-support','Ensemble de 7 pots blancs avec support',7200,
   'Sept pots blancs à couvercle effet bois, sur un support métallique à deux niveaux avec base en bois.'],
  [2022,'trio-pots-cerfs-dores-support-bois','Trio de pots à cerfs dorés avec support en bois',2950,
   'Trois pots transparents sur un support en bois, avec cuillères et couvercles ornés de cerfs dorés.']
 ].map(([assetId,id,name,price,desc])=>({...base,id,name,price,desc,img:photo(assetId)}));
 await db.batch([
  ...[...glassJars,...racks].map(product=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(product.id,JSON.stringify(product))),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}

async function addStorageJarSets(db){
 const marker='storage_jar_sets_v1';
 if(db.completedMigrations.has(marker))return;
 const photo=id=>'/cebo-lots-bocaux-'+id+'.webp';
 const base={brand:'',stock:0,cost:0,originalPrice:0,visible:true,featured:true,hoverPhoto:'none',
  cat:'Rangement de cuisine',sub:'Bocaux et pots',photos:[],variants:[]};
 const sets=[
  [2020,'quatre-pots-ronds-support-bois','Set de 4 pots ronds en verre avec support en bois',2500,
   'Quatre pots cylindriques transparents à couvercle en bambou, dans un support en bois.', ''],
  [2024,'quatre-pots-carres-support-bois','Set de 4 pots carrés en verre avec support en bois',null,
   'Quatre pots transparents à coins arrondis et couvercle en bambou, dans un support en bois.', ''],
  [1986,'trio-bocaux-good-morning','Set de 3 bocaux Good Morning',3250,
   'Trois bocaux en verre de tailles différentes, à décor de marguerites et couvercles en bambou.', ''],
  [1984,'trio-bocaux-luminarc-zigzag','Set de 3 bocaux Luminarc à zigzags',1750,
   'Trois bocaux en verre de tailles différentes, à motif zigzag noir et rouge et couvercles rouges.', 'Luminarc'],
  [1980,'trio-bocaux-carres-cerises','Set de 3 bocaux carrés à motif cerises',2200,
   'Trois bocaux carrés à coins arrondis, avec décor de cerises et couvercles en bambou.', ''],
  [1982,'trio-bocaux-ronds-cerises','Set de 3 bocaux ronds à motif cerises',1950,
   'Trois bocaux cylindriques de hauteurs différentes, avec décor de cerises et couvercles en bambou.', '']
 ].map(([assetId,id,name,price,desc,brand])=>({...base,id,name,price,desc,brand,img:photo(assetId)}));
 const detergent={
  ...base,id:'trio-bocaux-verre-lessive',name:'Set de 3 bocaux en verre pour la lessive',price:2200,img:photo(1988),
  cat:'Maison',sub:'Accessoires de salle de bain',
  desc:'Trois bocaux transparents de tailles différentes pour les produits de lessive, avec couvercles en bambou et poignées en corde.'
 };
 await db.batch([
  ...[...sets,detergent].map(product=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(product.id,JSON.stringify(product))),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}

async function addRosetteJarsAndWovenBaskets(db){
 const marker='rosette_jars_and_woven_baskets_v1';
 if(db.completedMigrations.has(marker))return;
 const photo=id=>'/cebo-rosaces-corbeilles-'+id+'.webp';
 const base={
  brand:'',stock:0,cost:0,originalPrice:0,visible:true,featured:true,hoverPhoto:'none',
  cat:'Rangement de cuisine',photos:[],variants:[]
 };
 const jarSets=[
  [1975,'trio-bocaux-carres-rosaces','Lot de 3 bocaux carrés à rosaces',2200,'carrés aux angles arrondis'],
  [1977,'trio-bocaux-ronds-rosaces','Lot de 3 bocaux ronds à rosaces',1950,'cylindriques']
 ].map(([assetId,id,name,price,shape])=>({
  ...base,id,name,price,img:photo(assetId),sub:'Bocaux et pots',
  desc:'Trois bocaux '+shape+' de hauteurs différentes, décorés de rosaces multicolores et munis de couvercles en bambou.'
 }));
 const baskets=[
  [1970,'corbeille-tressee-brune-ronde-grande','Grande corbeille ronde tressée brune','Corbeille ronde profonde, à bords évasés et tressage ajouré.'],
  [1971,'corbeille-tressee-brune-ronde-petite','Petite corbeille ronde tressée brune','Corbeille ronde compacte, à bords évasés et tressage ajouré.'],
  [1972,'corbeille-tressee-brune-rectangulaire','Corbeille rectangulaire tressée brune','Corbeille rectangulaire à angles arrondis, avec fond tressé et bords ajourés.'],
  [1973,'corbeille-tressee-brune-ovale','Corbeille ovale tressée brune','Corbeille ovale allongée à fond tressé et bords ajourés.']
 ].map(([assetId,id,name,desc])=>({
  ...base,id,name,desc,price:900,img:photo(assetId),sub:'Paniers et corbeilles'
 }));
 await db.batch([
  ...[...jarSets,...baskets].map(product=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(product.id,JSON.stringify(product))),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}

async function addHandledBasketsAndWovenTray(db){
 const marker='handled_baskets_and_woven_tray_v1';
 if(db.completedMigrations.has(marker))return;
 const photo=id=>'/cebo-paniers-anses-'+id+'.webp';
 const base={brand:'',stock:0,cost:0,originalPrice:0,visible:true,featured:true,hoverPhoto:'none',
  cat:'Rangement de cuisine',sub:'Paniers et corbeilles',photos:[],variants:[]};
 const handled={
  ...base,id:'panier-rectangulaire-tresse-deux-anses',name:'Panier rectangulaire tressé à deux anses',
  price:1100,img:photo(1966),photos:[photo(1967),photo(1968)],variantKind:'size',
  desc:'Panier rectangulaire ajouré avec deux anses tressées. Trois tailles vendues à l’unité.',
  variants:[['Petit',1966,1100],['Moyen',1967,1200],['Grand',1968,1250]].map(([name,id,price])=>({
   name,img:photo(id),price,stock:0,cost:0,originalPrice:0,available:true,color:'#9b7748'
  }))
 };
 const pieces=[
  [1963,'corbeille-ovale-claire-ajouree','Corbeille ovale tressée claire','Corbeille ovale peu profonde à tressage ajouré et fond tressé.'],
  [1964,'corbeille-ronde-claire-ajouree','Corbeille ronde tressée claire','Corbeille ronde à rebord tressé et parois ajourées.'],
  [1961,'corbeille-tressee-bicolore-naturel-blanc','Corbeille tressée naturel et blanc','Corbeille ajourée aux sections tressées blanc et naturel.'],
  [1960,'plateau-rectangulaire-tresse-bicolore','Plateau tressé naturel et blanc à anses','Plateau rectangulaire à deux anses, avec bande centrale blanche.', 'Plateaux']
 ].map(([assetId,id,name,desc,sub=base.sub])=>({...base,id,name,desc,sub,price:900,img:photo(assetId)}));
 await db.batch([
  ...[handled,...pieces].map(product=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(product.id,JSON.stringify(product))),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}

async function addWovenServingPieces(db){
 const marker='woven_serving_pieces_v1';
 if(db.completedMigrations.has(marker))return;
 const photo=id=>'/cebo-plateaux-tresses-'+id+'.webp';
 const base={brand:'',stock:0,cost:0,originalPrice:0,visible:true,featured:true,hoverPhoto:'none',
  cat:'Rangement de cuisine',sub:'Paniers et corbeilles',photos:[],variants:[]};
 const pieces=[
  [1956,'corbeille-carree-naturel-blanc','Corbeille carrée tressée naturel et blanc',900,
   'Corbeille carrée à bords évasés, avec alternance de sections blanches et couleur naturelle.'],
  [1957,'corbeille-rectangulaire-naturel-blanc','Corbeille rectangulaire tressée naturel et blanc',900,
   'Corbeille rectangulaire à fond tressé et parois ajourées bicolores.'],
  [1948,'plateau-tresse-fond-motif-feuilles','Plateau tressé à fond motif feuilles',800,
   'Plateau rectangulaire à rebord tressé et fond blanc à motif de feuilles brun doré.','Plateaux'],
  [1940,'pot-cylindrique-tresse','Pot cylindrique tressé',750,
   'Pot de rangement cylindrique ouvert, avec un rebord tressé épais.']
 ].map(([assetId,id,name,price,desc,sub=base.sub])=>({...base,id,name,price,desc,sub,img:photo(assetId)}));
 const roundTray={
  ...base,id:'plateau-rond-tresse-naturel',name:'Plateau rond tressé naturel',price:900,sub:'Plateaux',
  img:photo(1944),photos:[photo(1945)],variantKind:'size',
  desc:'Plateau rond à fond tressé et rebord bas. Deux tailles vendues à l’unité.',
  variants:[['Petit',1944,900],['Grand',1945,1100]].map(([name,assetId,price])=>({
   name,img:photo(assetId),price,stock:0,cost:0,originalPrice:0,available:true,color:'#ad8b4b'
  }))
 };
 const roundBasketId='corbeille-tressee-bicolore-naturel-blanc';
 const oldPhoto='/cebo-paniers-anses-1961.webp';
 await db.batch([
  ...[...pieces,roundTray].map(product=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(product.id,JSON.stringify(product))),
  db.prepare(`UPDATE products SET data=json_set(data,'$.name',?,'$.img',?,'$.photos',json_insert(
   coalesce(json_extract(data,'$.photos'),json('[]')),'$[#]',?)) WHERE id=? AND json_extract(data,'$.img')=?`)
   .bind('Corbeille ronde tressée naturel et blanc',photo(1958),oldPhoto,roundBasketId,oldPhoto),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}

async function addServingTraysAndPalmDishes(db){
 const marker='serving_trays_and_palm_dishes_v1';
 if(db.completedMigrations.has(marker))return;
 const photo=id=>'/cebo-service-palmiers-'+id+'.webp';
 const base={brand:'',stock:0,cost:0,originalPrice:0,visible:true,featured:true,hoverPhoto:'none',photos:[],variants:[]};
 const products=[
  {...base,id:'plateaux-carres-tresses-poignees-bois',name:'Plateau carré tressé à poignées en bois',
   cat:'Rangement de cuisine',sub:'Plateaux',price:null,img:photo(1941),variantKind:'size',
   desc:'Plateau carré à rebord tressé et deux poignées cylindriques en bois. Présenté en trois tailles.',
   variants:['Petit','Moyen','Grand'].map(name=>({name,price:null,stock:0,cost:0,originalPrice:0,available:true,color:'#aa8246'}))},
  {...base,id:'plateau-ovale-tresse-motif-feuilles',name:'Plateau ovale tressé à motif feuilles',
   cat:'Rangement de cuisine',sub:'Plateaux',price:800,img:photo(1938),
   desc:'Plateau ovale à bord tressé, prises latérales blanches et fond blanc à motif de feuilles dorées.'},
  {...base,id:'coffret-tasses-fleurs-orange-mauve',name:'Coffret de tasses et soucoupes à fleurs orange et mauves',
   cat:'Vaisselle',sub:'Services à café et thé',price:6500,img:photo(1919),
   desc:'Coffret rose comprenant deux formats de tasses avec soucoupes assorties. Décor de petites fleurs orange et mauves, anses ornées de roses en relief et finitions dorées.'},
  {...base,id:'plat-blanc-palmier-dore',name:'Plat blanc à palmier doré',
   cat:'Vaisselle',sub:'Centre de table',price:1800,img:photo(1911),
   desc:'Plat rond blanc avec palmier doré et longues palmes au centre.'},
  {...base,id:'coupe-feuille-doree-palmier',name:'Coupe feuille dorée à palmier',
   cat:'Vaisselle',sub:'Centre de table',price:1800,img:photo(1912),
   desc:'Coupe entièrement dorée en forme de feuille, surmontée d’un palmier au tronc texturé.'}
 ];
 await db.batch([
  ...products.map(product=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(product.id,JSON.stringify(product))),
  db.prepare(`UPDATE products SET data=json_set(data,'$.photos',json_insert(
   coalesce(json_extract(data,'$.photos'),json('[]')),'$[#]',?)) WHERE id=?`)
   .bind(photo(1939),'plateau-tresse-fond-motif-feuilles'),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}

async function addGinghamTraySets(db){
 const marker='gingham_tray_sets_v1';
 if(db.completedMigrations.has(marker))return;
 const sets=[
  [1927,'rectangulaires',2950],
  [1928,'ronds',null],
  [1929,'ovales',2950]
 ].map(([assetId,shape,price])=>({
  id:'lot-trois-plateaux-vichy-'+shape,name:'Lot de 3 plateaux tressés '+shape+' à carreaux vichy',
  cat:'Rangement de cuisine',sub:'Plateaux',brand:'',price,stock:0,cost:0,originalPrice:0,
  visible:true,featured:true,hoverPhoto:'none',img:'/cebo-plateaux-vichy-'+assetId+'.webp',photos:[],variants:[],
  desc:'Trois plateaux '+shape+' de tailles différentes, avec fond en tissu vichy rouge et blanc et bordure à pompons blancs. Vendus en lot.'
 }));
 await db.batch([
  ...sets.map(product=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(product.id,JSON.stringify(product))),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}

async function addDecoratedCupSets(db){
 const marker='decorated_cup_sets_v1';
 if(db.completedMigrations.has(marker))return;
 const photo=id=>'/cebo-coffrets-motifs-'+id+'.webp';
 const products=[
  [1914,'coffret-tasses-geometrie-etoilee','Coffret de tasses à frise géométrique étoilée',8500,
   'Tasses à anses angulaires et soucoupes polygonales, avec frise géométrique à étoiles et finitions dorées.'],
  [1915,'coffret-tasses-eventails','Coffret de tasses à frise d’éventails',8500,
   'Tasses à anses angulaires et soucoupes polygonales, décorées d’une frise d’éventails et de liserés dorés.'],
  [1916,'coffret-tasses-arabesques-rose-taupe','Coffret de tasses à arabesques rose et taupe',5800,
   'Tasses ivoire à arabesques rose et taupe et soucoupes rondes assorties.'],
  [1918,'coffret-tasses-losanges-bordeaux','Coffret de tasses à losanges et volutes bordeaux',5800,
   'Tasses ivoire à frise de losanges et de volutes bordeaux, avec soucoupes rondes assorties.'],
  [1921,'coffret-tasses-arabesques-dorees','Coffret de tasses à arabesques dorées',5800,
   'Tasses claires et soucoupes rondes à décor asymétrique d’arabesques dorées.',[1926]]
 ].map(([assetId,id,name,price,description,extraPhotos=[]])=>({
  id,name,price,brand:'',stock:0,cost:0,originalPrice:0,visible:true,featured:true,hoverPhoto:'none',
  cat:'Vaisselle',sub:'Services à café et thé',img:photo(assetId),photos:extraPhotos.map(photo),variants:[],
  desc:description+' Le coffret comprend 6 grandes tasses et 6 petites tasses, avec leurs soucoupes.'
 }));
 await db.batch([
  ...products.map(product=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(product.id,JSON.stringify(product))),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}

async function addSpeckledSaucepansAndCrescentCupSet(db){
 const marker='speckled_saucepans_and_crescent_cup_set_v1';
 if(db.completedMigrations.has(marker))return;
 const photo=id=>'/cebo-casseroles-croissant-'+id+'.webp';
 const base={brand:'',stock:0,cost:0,originalPrice:0,visible:true,featured:true,hoverPhoto:'none',photos:[],variants:[]};
 const cookware={...base,cat:'Cuisson',sub:'Casseroles'};
 const products=[
  {...cookware,id:'casserole-claire-mouchetee-manche-noir',name:'Casserole claire mouchetée à manche noir',
   price:1500,img:photo('16cm'),photos:[photo('18cm')],variantKind:'size',
   desc:'Casserole à parois droites, finition claire mouchetée et manche noir. Deux diamètres vendus à l’unité.',
   variants:[['16 cm','16cm',1500],['18 cm','18cm',1650]].map(([name,assetId,price])=>({
    name,img:photo(assetId),price,stock:0,cost:0,originalPrice:0,available:true,color:'#d8d6cb'
   }))},
  {...cookware,id:'casserole-creme-manche-amovible-14',name:'Casserole crème à manche amovible · 14 cm',
   price:1600,img:photo(1883),photos:[photo(1885)],
   desc:'Casserole crème mouchetée de 14 cm avec bec verseur et manche noir amovible à bouton crème. Le dessous comporte un disque métallique.'},
  {...base,id:'coffret-tasses-croissants-fleuris-dores',name:'Coffret de tasses à croissants fleuris dorés',
   price:5800,img:photo(1925),cat:'Vaisselle',sub:'Services à café et thé',
   desc:'Coffret de 6 grandes et 6 petites tasses blanches avec leurs soucoupes. Le décor doré associe un croissant de lune à de fines fleurs.'}
 ];
 await db.batch([
  ...products.map(product=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(product.id,JSON.stringify(product))),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}

async function updateSmallCupHandlePhotos(db){
 const marker='small_cup_handle_photos_v2';
 if(db.completedMigrations.has(marker))return;
 const updates=[
  ['coffret-tasses-arabesques-rose-taupe','cebo-coffrets-motifs-1916'],
  ['coffret-tasses-losanges-bordeaux','cebo-coffrets-motifs-1918'],
  ['coffret-tasses-arabesques-dorees','cebo-coffrets-motifs-1921'],
  ['coffret-tasses-arabesques-dorees','cebo-coffrets-motifs-1926'],
  ['coffret-tasses-croissants-fleuris-dores','cebo-casseroles-croissant-1925']
 ];
 await db.batch([
  ...updates.map(([id,file])=>db.prepare('UPDATE products SET data=replace(replace(data,?,?),?,?) WHERE id=?')
   .bind(
    JSON.stringify('/'+file+'.webp'),JSON.stringify('/'+file+'-petites-anses.webp'),
    JSON.stringify('/'+file+'-anses.webp'),JSON.stringify('/'+file+'-petites-anses.webp'),id
   )),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}

async function updateGoldArabesqueCover(db){
 const marker='gold_arabesque_cover_v1';
 if(db.completedMigrations.has(marker))return;
 await db.batch([
  db.prepare(`UPDATE products SET data=json_set(data,'$.img',?)
   WHERE id=? AND json_extract(data,'$.img')=?`)
   .bind('/cebo-coffrets-motifs-1921-arabesques-visibles.webp','coffret-tasses-arabesques-dorees',
    '/cebo-coffrets-motifs-1921-petites-anses.webp'),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}

// Keep the original link for the first finish. The other finishes now have their own stock and SKU.
const clearHandleThermosModels=[
 {id:'duo-thermos-ivoire-anses-transparentes',finish:'Ivoire et argenté'},
 {id:'duo-thermos-ivoire-dore-anses-transparentes',finish:'Ivoire et doré'},
 {id:'duo-thermos-argent-miroir-anses-transparentes',finish:'Argenté miroir et doré'}
];

function resolveClearHandleThermosItem(item,products){
 if(String(item.id)!==clearHandleThermosModels[0].id||!item.variant)return item;
 const model=clearHandleThermosModels.find(candidate=>candidate.finish===item.variant);
 const product=model&&products.find(record=>record.id===model.id);
 return product&&!product.variants.length?{...item,id:model.id,variant:''}:item;
}

async function splitClearHandleThermos(db){
 const marker='cebo_clear_handle_thermos_three_models_v1';
 if(db.completedMigrations.has(marker))return;
 const [first,...siblings]=clearHandleThermosModels;
 const row=await db.prepare('SELECT data FROM products WHERE id=?').bind(first.id).first();
 if(!row)return;
 const source=JSON.parse(row.data);
 const variants=clearHandleThermosModels.map(model=>source.variants?.find(variant=>variant.name===model.finish));
 if(variants.some(variant=>!variant))return;
 const records=clearHandleThermosModels.map((model,index)=>{
  const variant=variants[index];
  return {...source,id:model.id,name:'Duo de thermos à poignées transparentes · '+model.finish.toLowerCase(),
   img:variant.img,photos:[],hoverPhoto:'none',hoverImage:'',variants:[],
   price:variant.price,stock:variant.stock,cost:variant.cost??source.cost??0,
   originalPrice:variant.originalPrice??0,visible:source.visible&&variant.available!==false};
 });
 const configRow=await db.prepare('SELECT data FROM settings WHERE id=?').bind('config').first();
 const config=configRow&&JSON.parse(configRow.data);
 const statements=[
  db.prepare(`INSERT INTO products (id,data)
   SELECT json_extract(value,'$.id'),value FROM json_each(?)
   WHERE (SELECT data FROM products WHERE id=?)=?
   AND NOT EXISTS (SELECT 1 FROM products WHERE id IN (?,?))
   AND (SELECT data FROM settings WHERE id='config')=?
   ON CONFLICT(id) DO UPDATE SET data=excluded.data`)
   .bind(JSON.stringify(records),first.id,row.data,...siblings.map(model=>model.id),configRow?.data??null)
 ];
 if(config){
  if(config.catalogOrders){
   config.catalogOrders=Object.fromEntries(Object.entries(config.catalogOrders).map(([key,ids])=>[
    key,ids.includes(first.id)?ids.flatMap(id=>id===first.id?clearHandleThermosModels.map(model=>model.id):[id]):ids
   ]));
  }
  if(Array.isArray(config.categoryMemberships)){
   config.categoryMemberships=config.categoryMemberships.flatMap(item=>item.id===first.id
    ?clearHandleThermosModels.map(model=>({...item,id:model.id})): [item]);
  }
  if(Array.isArray(config.promotions)){
   config.promotions=config.promotions.flatMap(offer=>offer.scope==='product'&&String(offer.productId)===first.id
    ?clearHandleThermosModels.map(model=>({...offer,productId:model.id})): [offer]);
  }
  statements.push(db.prepare(`UPDATE settings SET data=?
   WHERE id='config' AND data=? AND (SELECT data FROM products WHERE id=?)=?`)
   .bind(JSON.stringify(config),configRow.data,first.id,JSON.stringify(records[0])));
 }
 statements.push(db.prepare(`INSERT OR IGNORE INTO settings (id,data)
  SELECT ?,'true' WHERE (SELECT data FROM products WHERE id=?)=?`)
  .bind(marker,first.id,JSON.stringify(records[0])));
 await db.batch(statements);
}

async function correctSwanNapkinHolder(db){
 const marker='cebo_swan_napkin_holder_v1';
 if(db.completedMigrations.has(marker))return;
 await db.batch([
  db.prepare(`UPDATE products SET data=json_set(data,'$.name',?,'$.desc',?,'$.sub',
   CASE WHEN json_extract(data,'$.cat')='Vaisselle' AND json_extract(data,'$.sub')='Centre de table'
    THEN 'Accessoires de table' ELSE json_extract(data,'$.sub') END)
   WHERE id=? AND json_extract(data,'$.name')=?`)
   .bind('Porte-serviettes double cygne doré','Porte-serviettes doré en forme de deux cygnes aux ailes stylisées, sur un socle ovale.',
    'double-cygne-dore','Double cygne doré'),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}

async function centerAnnotatedCataloguePhotos(db){
 const marker='cebo_center_annotated_catalogue_photos_v1';
 if(db.completedMigrations.has(marker))return;
 const photos=[
  ['duo-thermos-alpha-rosace-doree','/duo-cebo-3687.webp','/duo-cebo-3688.webp','/alpha-rosaces-argente-centre.webp'],
  ['duo-thermos-alpha-arabesques-dorees','/cebo-alpha-verres-3683.webp','/cebo-alpha-verres-3684.webp','/alpha-arabesques-argente-centre.webp'],
  ['cremier-sucrier-paris-maison-de-famille','/cebo-accessoires-cuisine-2149.webp','/cebo-accessoires-cuisine-2149.webp','/paris-cremier-sucrier-centre.webp']
 ];
 await db.batch([
  ...photos.map(([id,cover,variant,replacement])=>db.prepare(
   'UPDATE products SET data=replace(replace(data,?,?),?,?) WHERE id=?'
  ).bind(JSON.stringify(cover),JSON.stringify(replacement),JSON.stringify(variant),JSON.stringify(replacement),id)),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}

async function addFragranceAndServingProducts(db){
 const marker='cebo_fragrance_and_serving_products_v1';
 if(db.completedMigrations.has(marker))return;
 const config=await get(db,'config')||defaults;
 const vaseCategory=config.categories.find(category=>category.name==='Maison');
 const tableCategory=config.categories.find(category=>category.name==='Vaisselle');
 if(!vaseCategory||!tableCategory)return;
 const base={brand:'',cost:0,stock:0,originalPrice:0,featured:false,
  hoverPhoto:'none',variants:[],variantKind:'color',photos:[]};
 const photo=number=>{
  const path='/cebo-service-maison-'+number+'.jpg';
  return ASSETS[path]?path:'';
 };
 const variants=[
  ['Coco Vanilla',5484,'#e9cc83'],
  ['English Pear Freesia',5485,'#bbd9d6'],
  ['Ebony Rose',5486,'#d6d4a5']
 ].map(([name,number,color])=>({name,img:photo(number),color,price:null,stock:0,available:true}));
 const fragrances={
  ...base,id:'diffuseur-home-aromatic-life-100-ml',name:'Diffuseur Home Aromatic Life · 100 ml',
  brand:'Home Aromatic Life',cat:vaseCategory.name,
  sub:vaseCategory.subs.includes('Objets décoratifs')?'Objets décoratifs':'',
  price:null,img:ASSETS[HOME_AROMATIC_COVER]?HOME_AROMATIC_COVER:variants[0].img,visible:variants.every(variant=>variant.img),variants,
  photos:variants.map(variant=>variant.img).filter(Boolean),
  desc:'Diffuseur de parfum d’intérieur de 100 ml, proposé en trois senteurs.',
  specs:'Contenance : 100 ml'
 };
 const serving=[
  [5487,'cuilleres-aperitif-ardoise-3','3 cuillères apéritives sur ardoise','Services de table',1200,
   'Trois cuillères blanches à manche relevé présentées sur un plateau rectangulaire en ardoise.'],
  [5489,'coupelles-paris-bord-dore-6','Lot de 6 coupelles Paris à bord doré','Coupelles et verrines',750,
   'Six coupelles en verre transparent strié, chacune avec un bord doré.','Sigma Home'],
  [5491,'coupelles-carrees-plateau-bois-3','3 coupelles carrées sur plateau en bois','Services de table',2200,
   'Trois coupelles blanches carrées, aux angles arrondis, sur un plateau rectangulaire en bois.'],
  [5493,'coupelles-rondes-planche-bois-3','3 coupelles rondes sur planche en bois','Services de table',null,
   'Trois coupelles rondes blanches présentées sur une planche de service en bois avec manche.'],
  [5495,'mini-tajine-ivoire-filet-dore','Mini-tajine de présentation ivoire à filet doré','Services de table',450,
   'Mini-tajine de présentation avec base ronde et couvercle conique ivoire à filets dorés.'],
  [5497,'coupelles-carrees-ardoise-4','4 coupelles carrées sur ardoise','Services de table',null,
   'Quatre coupelles carrées blanches alignées sur un plateau rectangulaire en ardoise.'],
  [5499,'coupelles-inclinees-cuilleres-3','3 coupelles inclinées avec cuillères','Services de table',2200,
   'Trois coupelles blanches inclinées, chacune accompagnée d’une petite cuillère assortie.']
 ].map(([number,id,name,subcategory,price,desc,brand=''])=>{
  const img=photo(number);
  return {...base,id,name,brand,cat:tableCategory.name,
   sub:tableCategory.subs.includes(subcategory)?subcategory:'',price,desc,img,visible:Boolean(img)};
 });
 await db.batch([
  ...[fragrances,...serving].map(product=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)')
   .bind(product.id,JSON.stringify(product))),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}

async function addGlassDipSetAndWoodenUtensils(db){
 const marker='cebo_glass_dip_set_and_wooden_utensils_v1';
 if(db.completedMigrations.has(marker))return;
 const config=await get(db,'config')||defaults;
 const items=[
  {id:'coupelles-verre-ardoise-4',name:'4 coupelles en verre sur ardoise',price:1500,
   cat:'Vaisselle',sub:'Coupelles et verrines',desc:'Quatre coupelles rondes en verre transparent, présentées sur un plateau rectangulaire en ardoise.'},
  {id:'louche-bois-verni',name:'Louche en bois verni',price:450,cat:'Ustensiles de cuisine',sub:'Ustensiles',
   desc:'Louche en bois de teinte miel à cuilleron rond et profond, avec trou de suspension.'},
  {id:'cuillere-cuisine-bois-clair',name:'Cuillère de cuisine en bois clair',price:350,brand:'Shanping',
   cat:'Ustensiles de cuisine',sub:'Ustensiles',desc:'Cuillère en bois clair à tête ovale et manche percé pour la suspendre.'},
  {id:'spatule-bois-fonce',name:'Spatule en bois foncé',price:200,brand:'Shanping',
   cat:'Ustensiles de cuisine',sub:'Ustensiles',desc:'Spatule plate en bois brun à lame large et manche percé pour la suspendre.'}
 ];
 const base={brand:'',cost:0,stock:0,originalPrice:0,visible:true,featured:false,
  hoverPhoto:'none',variantKind:'color',variants:[],photos:[]};
 const records=items.map(item=>{
  const category=config.categories.find(category=>category.name===item.cat);
  const img='/'+item.id+'.webp';
  if(!category||!ASSETS[img])return null;
  return {...base,...item,sub:category.subs.includes(item.sub)?item.sub:'',img};
 });
 if(records.some(record=>!record))return;
 await db.batch([
  ...records.map(record=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(record.id,JSON.stringify(record))),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}

async function addBlackSilverDishRack(db){
 const marker='cebo_black_silver_dish_rack_v1';
 if(db.completedMigrations.has(marker))return;
 const config=await get(db,'config')||defaults;
 const category=config.categories.find(category=>category.name==='Rangement de cuisine');
 const img=DISH_RACK_COVER;
 if(!category||!ASSETS[img])return;
 const product={
  id:'egouttoir-vaisselle-noir-argente',name:'Égouttoir à vaisselle noir et argenté',
  brand:'',cat:category.name,sub:category.subs.includes('Égouttoirs')?'Égouttoirs':'',
  price:6200,cost:0,stock:0,originalPrice:0,visible:true,featured:false,
  variantKind:'color',variants:[],hoverPhoto:'none',img,photos:[],
  desc:'Égouttoir noir à bordure argentée et supports croisés. Il comprend un range-assiettes, un porte-couverts compartimenté et un bac récupérateur d’eau rainuré.'
 };
 await db.batch([
  db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(product.id,JSON.stringify(product)),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}

async function updateDishRackCover(db){
 const marker='cebo_dish_rack_single_photo_v1';
 if(db.completedMigrations.has(marker)||!ASSETS[DISH_RACK_COVER])return;
 await db.batch([
  db.prepare("UPDATE products SET data=json_set(data,'$.img',?,'$.photos',json('[]')) WHERE id=?")
   .bind(DISH_RACK_COVER,'egouttoir-vaisselle-noir-argente'),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}

async function addDecorAndKitchenCollection(db){
 const marker='cebo_decor_and_kitchen_collection_v1';
 if(db.completedMigrations.has(marker))return;
 const config=await get(db,'config')||defaults;
 const base={brand:'',cost:0,stock:0,originalPrice:0,visible:true,featured:false,
  hoverPhoto:'none',variantKind:'color',variants:[],photos:[]};
 const lanterns=[
  ['duo-lanternes-dome-ajoure', 'Duo de lanternes à dôme ajouré',16500,
   'Deux lanternes de tailles différentes avec parois vitrées, portes ouvrantes et dômes ajourés en forme de bulbe.'],
  ['duo-lanternes-rectangulaires-ornement', 'Duo de lanternes rectangulaires à ornement',13500,
   'Deux lanternes vitrées de tailles différentes, avec un dôme ouvragé et un ornement métallique au centre de chaque porte.']
 ].map(([id,name,price,desc])=>{
  const variants=[
   ['Doré','dore','#a4844d'],
   ['Argenté','argente','#c3c6c8']
  ].map(([name,suffix,color])=>({name,color,img:'/'+id+'-'+suffix+'.webp',price,stock:0,available:true}));
  return {...base,id,name,price,desc,cat:'Maison',sub:'Bougies et porte-bougies',variantKind:'size',variantLabel:'Finition',
   img:variants[0].img,photos:[variants[1].img],variants};
 });
 const items=[
  ['egouttoir-argente-deux-niveaux','Égouttoir argenté à deux niveaux','Rangement de cuisine','Égouttoirs',6200,
   'Égouttoir en métal argenté, avec range-assiettes, panier surélevé, porte-couverts noir et bac récupérateur noir.'],
  ['egouttoir-ivoire-bac-avant','Égouttoir ivoire avec bac avant','Rangement de cuisine','Égouttoirs',5600,
   'Égouttoir ivoire à bordure argentée, avec porte-couverts latéral, supports pour verres et bac rainuré à l’avant.'],
  ['theiere-graduee-verre-anse-ambre-700','Théière graduée en verre à anse ambrée · 700 ml','Vaisselle','Théières',800,
   'Théière en verre transparent à corps facetté, anse ambrée et couvercle en bois. Graduation jusqu’à 700 ml.'],
  ['six-pots-carres-support-bois','Set de 6 pots carrés sur support en bois','Vaisselle','Accessoires de table',null,
   'Six pots carrés blancs disposés en deux rangées sur un support en bois, chacun avec un couvercle en bois et un bouton rond.'],
  ['bouquet-decoratif-jaune-blanc','Bouquet de bougies jaune et blanc','Maison','Bougies et porte-bougies',null,
   'Bouquet de bougies en forme de roses jaunes et blanches, présenté sous un emballage transparent noué avec des rubans jaune et vert.']
 ].map(([id,name,cat,sub,price,desc])=>({...base,id,name,cat,sub,price,desc,img:'/'+id+'.webp'}));
 const records=[...lanterns,...items].map(item=>{
  const category=config.categories.find(category=>category.name===item.cat);
  if(!category||![item.img,...item.photos,...item.variants.map(variant=>variant.img)].every(path=>ASSETS[path]))return null;
  return {...item,sub:category.subs.includes(item.sub)?item.sub:''};
 });
 if(records.some(record=>!record))return;
 await db.batch([
  ...records.map(record=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(record.id,JSON.stringify(record))),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}

async function addScentSetsAndTablePieces(db){
 const marker='cebo_scent_sets_and_table_pieces_v1';
 if(db.completedMigrations.has(marker))return;
 const config=await get(db,'config')||defaults;
 const photo=name=>'/'+name+'.webp';
 const base={brand:'',cost:0,stock:0,originalPrice:0,visible:true,featured:false,
  hoverPhoto:'none',variantKind:'color',variants:[],photos:[]};
 const variant=(name,color,image,price)=>({name,color,img:photo(image),price,stock:0,available:true});
 const scentVariants=[
  variant('Natural Lavender','#8053a6','coffret-parfum-lavande-naturelle',2800),
  variant('Amber Musk','#3f5349','coffret-parfum-amber-musk',2800)
 ];
 const burnerVariants=[
  variant('Noir','#242322','brule-encens-ajoure-noir',2200),
  variant('Brun','#5f3932','brule-encens-ajoure-brun',2200)
 ];
 const configurable=[
  {...base,id:'coffret-parfum-ambiance-bougies',name:'Coffret parfum d’ambiance et bougies',cat:'Maison',sub:'Bougies et porte-bougies',
   price:2800,variantKind:'size',variantLabel:'Parfum',variants:scentVariants,img:scentVariants[0].img,photos:[scentVariants[1].img],
   desc:'Coffret fleuri avec un flacon de parfum d’ambiance, des bâtonnets et deux bougies dans des pots assortis. Au choix : Natural Lavender ou Amber Musk.'},
  {...base,id:'brule-encens-cylindrique-ajoure',name:'Brûle-encens cylindrique ajouré',cat:'Maison',sub:'Objets décoratifs',
   price:2200,variantKind:'size',variantLabel:'Coloris',variants:burnerVariants,img:burnerVariants[0].img,
   photos:[burnerVariants[1].img,photo('brule-encens-ajoure-ouvert')],
   desc:'Brûle-encens rond à motif floral ajouré et liserés dorés. Le couvercle se retire pour accéder à la coupelle perforée. Au choix : noir ou brun.'}
 ];
 const items=[
  ['brule-encens-soleil-dore','Brûle-encens soleil doré','Maison','Objets décoratifs',1900,
   'Brûle-encens sur pied, avec décor en soleil doré, coupelle ouvragée et couvercle ajouré surmonté d’un bouton transparent facetté.'],
  ['brule-encens-fleur-noire-dore','Brûle-encens fleur noire et dorée','Maison','Objets décoratifs',1900,
   'Brûle-encens sur socle noir à liserés dorés, avec contour en forme de fleur et couvercle ajouré surmonté d’un motif de feuille.'],
  ['beurrier-rond-zebda-couteau','Beurrier rond « زبدة » avec couteau','Vaisselle','Accessoires de table',1650,
   'Beurrier rond blanc avec inscription arabe « زبدة », couvercle en bois et couteau logé dans le couvercle.'],
  ['sucrier-rond-sokkar-bois','Bonbonnière ronde « سكاكر » à couvercle en bois','Vaisselle','Accessoires de table',1650,
   'Bonbonnière ronde blanche avec inscription arabe « سكاكر » et couvercle plat en bois.'],
  ['beurrier-rectangulaire-ivoire','Beurrier rectangulaire ivoire','Vaisselle','Accessoires de table',900,
   'Beurrier ivoire avec plateau rectangulaire et cloche aux angles arrondis, munie d’un bouton.']
 ].map(([id,name,cat,sub,price,desc])=>({...base,id,name,cat,sub,price,desc,img:id==='sucrier-rond-sokkar-bois'?SKAAKAR_COVER:photo(id)}));
 const records=[...configurable,...items].map(item=>{
  const category=config.categories.find(category=>category.name===item.cat);
  if(!category||![item.img,...item.photos,...item.variants.map(variant=>variant.img)].every(path=>ASSETS[path]))return null;
  return {...item,sub:category.subs.includes(item.sub)?item.sub:''};
 });
 if(records.some(record=>!record))return;
 await db.batch([
  ...records.map(record=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(record.id,JSON.stringify(record))),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}

async function correctSkaakarBowl(db){
 const marker='cebo_skaakar_bowl_v1';
 if(db.completedMigrations.has(marker)||!ASSETS[SKAAKAR_COVER])return;
 await db.batch([
  db.prepare(`UPDATE products SET data=json_set(data,
   '$.img',CASE WHEN json_extract(data,'$.img')=? THEN ? ELSE json_extract(data,'$.img') END,
   '$.name',replace(json_extract(data,'$.name'),?,?),
   '$.desc',replace(json_extract(data,'$.desc'),?,?))
   WHERE id=?`)
   .bind(OLD_SKAAKAR_COVER,SKAAKAR_COVER,
    'Sucrier rond « سكر »','Bonbonnière ronde « سكاكر »',
    'Sucrier rond blanc avec inscription arabe « سكر »','Bonbonnière ronde blanche avec inscription arabe « سكاكر »',
    'sucrier-rond-sokkar-bois'),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}

async function addFigurinesAndKitchenPieces(db){
 const marker='cebo_figurines_and_kitchen_pieces_v1';
 if(db.completedMigrations.has(marker))return;
 const config=await get(db,'config')||defaults;
 const items=[
  ['figurine-chiot-maison-bleu','Figurine chiot dans sa maison bleue','Maison','Objets décoratifs',1900,
   'Petite maison blanche et bleu pastel à base en forme de nuage, avec un nœud au-dessus de la niche et un chiot couché à l’intérieur.'],
  ['porte-ustensiles-chef-ardoise','Porte-ustensiles chef avec ardoise','Ustensiles de cuisine','Ustensiles',2500,
   'Pot à ustensiles crème décoré d’un chef moustachu qui tient une ardoise noire à bordure jaune.'],
  ['figurine-danseuse-robe-rouge','Figurine danseuse en robe rouge','Maison','Objets décoratifs',2400,
   'Figurine de danseuse en robe rouge à pois jaunes, sur un socle ovale de couleur jaune.'],
  ['figurine-homme-coupelle-bleue','Figurine homme à la coupelle bleue','Maison','Objets décoratifs',2400,
   'Figurine d’un homme en veste bleue qui tient une coupelle incurvée bleu clair à pois roses, sur un socle jaune.'],
  ['pomme-decorative-ivoire-tressee','Pomme décorative ivoire effet tressé','Maison','Objets décoratifs',2100,
   'Pomme décorative à relief effet tressé, avec tige et feuille dorées.'],
  ['calendrier-perpetuel-bois-ananas','Calendrier perpétuel en bois motif ananas','Maison','Objets décoratifs',1200,
   'Calendrier de bureau à blocs amovibles avec jours et mois en anglais. Le support en bois porte un petit ananas blanc et doré.'],
  ['saliere-poivriere-bambou-sur-support','Duo salière et poivrière en bambou','Vaisselle','Accessoires de table',1350,
   'Deux petits contenants bombés en bambou, à dessus perforé, présentés sur un support avec poignée centrale.'],
  ['porte-couverts-metal-noir-base-bois','Porte-couverts en métal noir à base en bois','Ustensiles de cuisine','Ustensiles',850,
   'Range-couverts ajouré en métal noir, avec fond en bois et silhouette de fourchette à l’avant.'],
  ['tasse-noire-anse-doree-soucoupe-bois','Tasse noire avec soucoupe en bois et cuillère','Vaisselle','Mugs et tasses',2200,
   'Tasse noire à anse carrée et filet dorés, présentée avec une soucoupe ronde en bois et une cuillère dorée.']
 ];
 const base={brand:'',cost:0,stock:0,originalPrice:0,visible:true,featured:false,
  hoverPhoto:'none',variantKind:'color',variants:[],photos:[]};
 const records=items.map(([id,name,cat,sub,price,desc])=>{
  const category=config.categories.find(category=>category.name===cat);
  const img='/'+id+'.webp';
  if(!category||!ASSETS[img])return null;
  return {...base,id,name,cat,sub:category.subs.includes(sub)?sub:'',price,desc,img};
 });
 if(records.some(record=>!record))return;
 await db.batch([
  ...records.map(record=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(record.id,JSON.stringify(record))),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}

async function updateHomeAromaticCover(db){
 const marker='cebo_home_aromatic_three_scents_v1';
 if(db.completedMigrations.has(marker)||!ASSETS[HOME_AROMATIC_COVER])return;
 await db.batch([
  db.prepare(`UPDATE products SET data=json_set(data,'$.img',?,'$.photos',json((
    SELECT json_group_array(path) FROM (
     SELECT value AS path FROM json_each(products.data,'$.photos') WHERE type='text'
     UNION SELECT json_extract(products.data,'$.img')
     UNION SELECT json_extract(value,'$.img') FROM json_each(products.data,'$.variants')
    ) WHERE path IS NOT NULL AND path<>'' AND path<>?
   ))) WHERE id=?`)
   .bind(HOME_AROMATIC_COVER,HOME_AROMATIC_COVER,'diffuseur-home-aromatic-life-100-ml'),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}

async function addMirrorTraysAndVaseSets(db){
 const marker='cebo_mirror_trays_and_vase_sets_v1';
 if(db.completedMigrations.has(marker))return;
 const config=await get(db,'config')||defaults;
 const image=name=>'/'+name+'.webp';
 const base={brand:'',cost:0,stock:0,originalPrice:0,visible:true,featured:false,
  hoverPhoto:'none',variantKind:'color',variants:[],photos:[]};
 const variant=(name,color,file,price)=>({name,color,img:image(file),price,stock:0,available:true});
 const trays=[
  variant('Petit','#bc9749','plateau-miroir-home-petit',750),
  variant('Moyen','#bc9749','plateau-miroir-home-moyen',1000),
  variant('Grand','#bc9749','plateau-miroir-home-grand',1500)
 ];
 const vaseFinishes=[
  variant('Noir marbré et doré','#34302e','ensemble-vases-assiette-marbre-noir',null),
  variant('Ivoire marbré et doré','#e9dfcc','ensemble-vases-assiette-marbre-ivoire',null),
  variant('Ivoire à plumes bleues','#7490b6','ensemble-vases-assiette-plumes-festonne',null)
 ];
 const items=[
  {...base,id:'plateau-miroir-rectangulaire-home',name:'Plateau miroir rectangulaire HOME à bord doré',
   cat:'Rangement de cuisine',sub:'Plateaux',price:750,variantKind:'size',variantLabel:'Format',variants:trays,
   img:image('plateau-miroir-home-trois-formats'),photos:trays.map(item=>item.img),
   desc:'Plateau rectangulaire à fond miroir et bordure dorée aux angles arrondis. Choisis le format petit, moyen ou grand. Chaque format est vendu à l’unité.'},
  {...base,id:'ensemble-vases-assiette-festonne',name:'Ensemble de 2 vases et assiette festonnée',
   cat:'Maison',sub:'Vases',price:null,variantKind:'size',variantLabel:'Décor',variants:vaseFinishes,
   img:vaseFinishes[0].img,photos:vaseFinishes.slice(1).map(item=>item.img),
   desc:'Deux vases de hauteurs différentes et une assiette décorative à bord festonné et strié, avec finitions dorées. Trois décors au choix.'},
  {...base,id:'ensemble-vases-plumes-bleues-pompons',name:'Ensemble de 2 vases à pompons et assiette Plumes bleues',
   cat:'Maison',sub:'Vases',price:null,img:image('ensemble-vases-plumes-bleues-pompons'),
   desc:'Deux vases ivoire à cols ondulés, ornés de cordons à pompons, et une assiette ronde assortie. Décor de plumes bleues et finitions dorées.'},
  {...base,id:'plat-couvert-sur-pied-blanc-dore',name:'Plat couvert sur pied blanc et doré',
   cat:'Vaisselle',sub:'Accessoires de table',price:null,img:image('plat-couvert-sur-pied-blanc-dore'),
   desc:'Plat de présentation rond avec couvercle blanc et ornements dorés ajourés, sur un pied assorti.'}
 ];
 const records=items.map(item=>{
  const category=config.categories.find(category=>category.name===item.cat);
  if(!category||![item.img,...item.photos,...item.variants.map(option=>option.img)].every(path=>ASSETS[path]))return null;
  return {...item,sub:category.subs.includes(item.sub)?item.sub:''};
 });
 if(records.some(record=>!record))return;
 await db.batch([
  ...records.map(record=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(record.id,JSON.stringify(record))),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}

async function addPlantersAndMirrorDome(db){
 const marker='cebo_planters_and_mirror_dome_v1';
 if(db.completedMigrations.has(marker))return;
 const config=await get(db,'config')||defaults;
 const image=id=>'/'+id+'.webp';
 const variant=(name,color,id,price)=>({name,color,img:image(id),price,stock:0,available:true});
 const knit=[
  variant('Petit','#8a8176','cache-pot-gris-maille-petit',600),
  variant('Moyen','#8a8176','cache-pot-gris-maille-moyen',900),
  variant('Grand','#8a8176','cache-pot-gris-maille-grand',1300)
 ];
 const goldRim=[
  variant('Bleu clair','#d9e4fb','pot-double-lisere-dore-bleu-clair',700),
  variant('Bleu pétrole','#174449','pot-double-lisere-dore-petrole',700),
  variant('Noir','#212121','pot-double-lisere-dore-noir',700)
 ];
 const base={brand:'',cost:0,stock:0,originalPrice:0,visible:true,featured:false,
  hoverPhoto:'none',variantKind:'color',variants:[],photos:[]};
 const items=[
  {...base,id:'cache-pot-gris-relief-maille',name:'Cache-pot gris à relief effet maille',cat:'Maison',sub:'Vases',
   price:600,variantKind:'size',variantLabel:'Taille',variants:knit,img:image('cache-pot-gris-maille-trois-tailles'),
   photos:knit.map(option=>option.img),
   desc:'Cache-pot rond gris taupe, à paroi épaisse et relief extérieur effet maille. Trois tailles au choix, vendues à l’unité.'},
  {...base,id:'pot-decoratif-double-lisere-dore',name:'Pot décoratif à double liseré doré',cat:'Maison',sub:'Vases',
   price:700,variantKind:'size',variantLabel:'Coloris',variants:goldRim,img:image('pot-double-lisere-dore-trois-coloris'),
   photos:goldRim.map(option=>option.img),
   desc:'Pot rond à finition brillante, avec une large bordure et un filet dorés. Au choix en bleu clair, bleu pétrole ou noir, à l’unité.'},
  {...base,id:'plat-dore-cloche-miroir-bouton-facette',name:'Plat doré à cloche miroir et bouton facetté',cat:'Vaisselle',sub:'Accessoires de table',
   price:null,img:image('plat-dore-cloche-miroir-bouton-facette'),
   desc:'Plat rond sur support ajouré doré, avec cloche à finition miroir et bouton transparent facetté.'}
 ];
 const records=items.map(item=>{
  const category=config.categories.find(category=>category.name===item.cat);
  if(!category||![item.img,...item.photos,...item.variants.map(option=>option.img)].every(path=>ASSETS[path]))return null;
  return {...item,sub:category.subs.includes(item.sub)?item.sub:''};
 });
 if(records.some(record=>!record))return;
 await db.batch([
  ...records.map(record=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(record.id,JSON.stringify(record))),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}

async function updatePetrolVasePhotos(db){
 const marker='cebo_petrol_vase_two_sizes_v1';
 const id='vase-cannele-bleu-petrole-dore';
 const cover='/vase-cannele-bleu-petrole-deux-tailles.webp';
 const photosByOriginal={
  '/cebo-vases-assaisonnement-2069.webp':'/vase-cannele-bleu-petrole-petit.webp',
  '/cebo-vases-assaisonnement-2070.webp':'/vase-cannele-bleu-petrole-grand.webp'
 };
 if(db.completedMigrations.has(marker)||![cover,...Object.values(photosByOriginal)].every(path=>ASSETS[path]))return;
 const row=await db.prepare('SELECT data FROM products WHERE id=?').bind(id).first();
 if(!row)return;
 const vase=JSON.parse(row.data);
 const updatedPhoto=path=>photosByOriginal[path]||path;
 const photos=[...new Set([...Object.values(photosByOriginal),...(vase.photos||[]).map(updatedPhoto)])];
 const variants=(vase.variants||[]).map(variant=>({...variant,img:updatedPhoto(variant.img)}));
 const updated=JSON.stringify({...vase,img:cover,photos,variants});
 await db.batch([
  db.prepare('UPDATE products SET data=? WHERE id=? AND data=?').bind(updated,id,row.data),
  db.prepare('INSERT OR IGNORE INTO settings SELECT ?,? WHERE EXISTS (SELECT 1 FROM products WHERE id=? AND data=?)')
   .bind(marker,'true',id,updated)
 ]);
}

async function addEssenceGiftBox(db){
 const marker='cebo_essence_gift_box_v1';
 if(db.completedMigrations.has(marker))return;
 const config=await get(db,'config')||defaults;
 const category=config.categories.find(item=>item.name==='Maison');
 if(!category)return;
 const photo=suffix=>'/coffret-essence-'+suffix+'.webp';
 const variants=[
  ['Beige rosé','beige-rose','#cda98f'],
  ['Orange','orange','#eb8619'],
  ['Noir','noir','#242321'],
  ['Blanc','blanc','#f3f1ec']
 ].map(([name,suffix,color])=>({name,color,img:photo(suffix),price:null,stock:0,available:true}));
 const sub='Bougies et porte-bougies';
 const product={
  id:'coffret-essence-parfum-ambiance',name:'Coffret Essence · Parfum d’ambiance',
  cat:category.name,sub:category.subs.includes(sub)?sub:'',brand:'',
  desc:'Coffret Essence avec une bougie parfumée, un diffuseur à bâtonnets et un spray d’ambiance. Quatre coloris au choix. Chaque coloris est vendu en coffret.',
  price:null,cost:0,stock:0,originalPrice:0,visible:true,featured:false,hoverPhoto:'none',
  variantKind:'size',variantLabel:'Coloris',variants,img:photo('quatre-coloris'),
  photos:[...variants.map(item=>item.img),photo('boites-fermees')]
 };
 if(![product.img,...product.photos].every(path=>ASSETS[path]))return;
 await db.batch([
  db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(product.id,JSON.stringify(product)),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}

async function addGoldCandleHolders(db){
 const marker='cebo_gold_candle_holders_v1';
 if(db.completedMigrations.has(marker))return;
 const config=await get(db,'config')||defaults;
 const category=config.categories.find(item=>item.name==='Maison');
 if(!category)return;
 const sub='Bougies et porte-bougies';
 const photo=name=>'/cebo-bougeoir-'+name+'.webp';
 const base={brand:'',cat:category.name,sub:category.subs.includes(sub)?sub:'',
  stock:0,cost:0,originalPrice:0,visible:true,featured:false,hoverPhoto:'none',variantKind:'color',variants:[],photos:[]};
 const leafVariants=[
  ['Monstera haut','monstera-haut'],
  ['Plumes haut','plumes-haut'],
  ['Monstera bas','monstera-bas'],
  ['Feuille texturée','feuille-texturee']
 ].map(([name,suffix])=>({name,img:photo(suffix),price:450,color:'#bf942d',stock:0,available:true}));
 const products=[
  {...base,id:'bougeoir-dore-a-feuille',name:'Bougeoir doré à motif feuille',price:450,
   img:photo('feuilles-quatre-modeles'),photos:leafVariants.map(item=>item.img),
   variantKind:'size',variantLabel:'Modèle',variants:leafVariants,
   desc:'Bougeoir doré à coupelle en verre transparent. Quatre modèles au choix, vendus à l’unité.'},
  ...[
   ['photophore-geometrique-verre-ambre','Photophore géométrique à verre ambré','geometrique',2800,
    'Cylindre en verre ambré dans une structure ajourée à motifs géométriques, avec une finition dorée et rosée.'],
   ['photophore-sur-pieds-ornement-facette','Photophore sur pieds à ornement facetté','facette',2950,
    'Photophore sur pieds à boule avec verre ambré, structure dorée et argentée et ornement transparent facetté.'],
   ['trio-bougeoirs-dores-coupelles-lisses','Trio de bougeoirs dorés à coupelles lisses','trio-lisses',1800,
    'Trois bougeoirs de hauteurs différentes, sur tiges dorées, avec des coupelles lisses et des bases rondes transparentes.'],
   ['trio-bougeoirs-dores-bases-bulles','Trio de bougeoirs dorés à bases bullées','trio-bulles',2500,
    'Trois bougeoirs à tiges dorées de hauteurs différentes, avec des coupelles étagées et des bases sphériques à bulles.'],
   ['trio-bougeoirs-dores-coupelles-facettees','Trio de bougeoirs dorés à coupelles facettées','trio-facettes',2500,
    'Trois bougeoirs sur tiges dorées de hauteurs différentes, avec des coupelles transparentes facettées et des bases rondes en verre.'],
   ['trio-bougeoirs-dores-volutes','Trio de bougeoirs dorés à volutes','trio-volutes',2950,
    'Trois bougeoirs dorés de hauteurs différentes, avec une coupelle cylindrique, une tige recourbée en volute et un socle rond.']
  ].map(([id,name,suffix,price,desc])=>({...base,id,name,img:photo(suffix),price,desc}))
 ];
 if(!products.every(item=>[item.img,...item.photos].every(path=>ASSETS[path])))return;
 await db.batch([
  ...products.map(item=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(item.id,JSON.stringify(item))),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}

async function addCandleHolderTriosAndKitchenStands(db){
 const marker='cebo_candle_holder_trios_and_kitchen_stands_v1';
 if(db.completedMigrations.has(marker))return;
 const config=await get(db,'config')||defaults;
 const photo=suffix=>'/cebo-deco-support-'+suffix+'.webp';
 const base={brand:'',cost:0,stock:0,originalPrice:0,visible:true,featured:false,
  hoverPhoto:'none',variantKind:'color',variants:[],photos:[]};
 const candles='Bougies et porte-bougies';
 const variants=[
  ['Doré','tasses-dore','#c49535'],['Argenté','tasses-argente','#babbbd']
 ].map(([name,suffix,color])=>({name,color,img:photo(suffix),price:2400,stock:0,available:true}));
 const products=[
  ...[
   ['trio-bougeoirs-dores-strass','Trio de bougeoirs dorés à strass','trio-strass','Maison',candles,2200,
    'Trois bougeoirs dorés de hauteurs différentes, avec des coupelles ornées de rangées de strass et des socles ronds.'],
   ['trio-bougeoirs-argentes-coniques','Trio de bougeoirs argentés à coupelles coniques','trio-argente','Maison',candles,2800,
    'Trois bougeoirs argentés de hauteurs différentes, sur tiges fines, avec des coupelles coniques et des socles ronds.'],
   ['trio-bougeoirs-dores-coupelles-octogonales','Trio de bougeoirs dorés à coupelles octogonales','trio-octogonal','Maison',candles,2500,
    'Trois bougeoirs de hauteurs différentes avec des coupelles en verre à bords octogonaux, des tiges dorées et des bases rondes transparentes.'],
   ['trio-bougeoirs-dores-boules-effet-bois','Trio de bougeoirs dorés à boules effet bois','trio-boules','Maison',candles,null,
    'Trois bougeoirs à coupelles cylindriques et socles dorés, avec une, deux ou trois boules effet bois selon la hauteur.'],
   ['vase-verre-strie-col-evase','Vase en verre strié à col évasé','vase-strie','Maison','Vases',2500,
    'Vase en verre transparent à fines stries verticales, avec un col évasé et une base ronde à relief lobé.'],
   ['porte-essuie-tout-arceau-rouge','Porte-essuie-tout à arceau rouge','essuie-tout-rouge','Rangement de cuisine','',900,
    'Porte-essuie-tout à poser, avec un arceau rouge et une base carrée en bois.'],
   ['porte-essuie-tout-bois-carre','Porte-essuie-tout en bois à base carrée','essuie-tout-bois','Rangement de cuisine','',600,
    'Porte-essuie-tout à poser en bois, avec une tige droite et une base carrée.'],
   ['porte-tasses-bois-six-pateres','Porte-tasses en bois à six patères','tasses-bois','Rangement de cuisine','Porte-tasses',600,
    'Porte-tasses à poser en bois, avec six patères réparties sur trois niveaux et un socle carré.']
  ].map(([id,name,suffix,cat,sub,price,desc])=>({...base,id,name,cat,sub,price,desc,img:photo(suffix)})),
  {...base,id:'porte-tasses-metal-bois-deux-finitions',name:'Porte-tasses en métal et bois',
   cat:'Rangement de cuisine',sub:'Porte-tasses',price:2400,
   desc:'Porte-tasses à crochets métalliques sur un socle rond en bois. Deux finitions au choix, vendues à l’unité.',
   img:photo('tasses-deux-finitions'),photos:variants.map(item=>item.img),variantKind:'size',variantLabel:'Finition',variants}
 ];
 const records=products.map(item=>{
  const category=config.categories.find(cat=>cat.name===item.cat);
  if(!category||![item.img,...item.photos].every(path=>ASSETS[path]))return null;
  return {...item,sub:category.subs.includes(item.sub)?item.sub:''};
 });
 if(records.some(item=>!item))return;
 await db.batch([
  ...records.map(item=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(item.id,JSON.stringify(item))),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}

async function addTablewareAndRefreshGiftBox(db){
 const marker='cebo_pitched_tableware_and_gift_box_v1';
 if(db.completedMigrations.has(marker))return;
 const config=await get(db,'config')||defaults;
 const photo=suffix=>'/cebo-pichet-table-'+suffix+'.webp';
 const base={brand:'',cost:0,stock:0,originalPrice:0,visible:true,featured:false,
  hoverPhoto:'none',variantKind:'color',variants:[],photos:[]};
 const variants=[
  ['Pastèque','pasteque','#d63d44'],['Fraise','fraise','#c82741'],['Citron','citron','#efbd49']
 ].map(([name,suffix,color])=>({name,color,img:photo(suffix),price:1950,stock:0,available:true}));
 const products=[
  ...[
   ['pichet-blanc-relief-martele','Pichet blanc à relief martelé','pichet-martele','Vaisselle','Carafes, bouteilles et brocs',1100,
    'Pichet blanc avec bec verseur, bord festonné, anse et frise géométrique au col.'],
   ['service-blanc-relief-pichet-jatte-tasses','Service blanc en relief avec pichet, jatte et tasses','service-blanc','Vaisselle','Services à eau',4200,
    'Service blanc avec un pichet à bord festonné, une jatte et des tasses assorties. Décor en relief.'],
   ['service-blanc-dore-pichet-jatte-tasses','Service blanc et doré avec pichet, jatte et tasses','service-dore','Vaisselle','Services à eau',null,
    'Service blanc et doré avec un pichet cannelé à bord festonné, une jatte et des tasses assorties.'],
   ['bol-couvert-hello-my-friend','Bol couvert Hello! My friend','hello-my-friend','Vaisselle','Assiettes et bols',1950,
    'Bol blanc à deux poignées avec décor de chat et couvercle brun brillant.'],
   ['boite-conservation-roses-couvercle','Boîte de conservation à motif roses','conservation-roses','Rangement de cuisine','Boîtes de conservation',450,
    'Boîte ronde à motif de roses et couvercle translucide, bordure rose et valve rouge. Vendue à l’unité.']
  ].map(([id,name,suffix,cat,sub,price,desc])=>({...base,id,name,cat,sub,price,desc,img:photo(suffix)})),
  {...base,id:'bol-couvert-sweet-fruit',name:'Bol couvert Sweet Fruit',cat:'Vaisselle',sub:'Assiettes et bols',
   price:1950,desc:'Bol blanc à deux anses, avec couvercle transparent et bouton effet bois. Trois motifs fruités au choix, vendus à l’unité.',
   img:photo('sweet-fruit-trois-motifs'),photos:variants.map(item=>item.img),variantKind:'size',variantLabel:'Motif',variants}
 ];
 const giftCover='/coffret-parfum-deux-senteurs.webp';
 if(!ASSETS[giftCover])return;
 const records=products.map(item=>{
  const category=config.categories.find(cat=>cat.name===item.cat);
  if(!category||![item.img,...item.photos].every(path=>ASSETS[path]))return null;
  return {...item,sub:category.subs.includes(item.sub)?item.sub:''};
 });
 if(records.some(item=>!item))return;
 await db.batch([
  ...records.map(item=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)').bind(item.id,JSON.stringify(item))),
  db.prepare(`UPDATE products SET data=json_set(data,'$.img',?,'$.photos',json((
   SELECT json_group_array(path) FROM (
    SELECT json_extract(value,'$.img') AS path FROM json_each(products.data,'$.variants')
    UNION SELECT json_extract(products.data,'$.img')
    UNION SELECT value FROM json_each(products.data,'$.photos') WHERE type='text'
   ) WHERE path IS NOT NULL AND path<>'' AND path<>?
  ))) WHERE id='coffret-parfum-ambiance-bougies'`).bind(giftCover,giftCover),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}

async function addShowcaseAdvert(db){
 const marker='cebo_showcase_advert_v1';
 if(db.completedMigrations.has(marker))return;
 const config=await get(db,'config')||defaults;
 const slides=Array.isArray(config.adverts)?config.adverts:[config.advert].filter(Boolean);
 const ad={
  enabled:true,layout:'showcase',animate:true,eyebrow:'CÉBO · MAISON & TABLE',
  title:'Le plaisir de recevoir.',subtitle:'Des pièces pour dresser la table et des coffrets à offrir.',
  button:'Voir les nouveautés',destination:'/?new=1#catalogue',image:'',
  productIds:['service-blanc-relief-pichet-jatte-tasses','vase-cannele-bleu-petrole-dore','coffret-parfum-ambiance-bougies']
 };
 const changes=[];
 if(slides.length<8){
  changes.push(db.prepare("UPDATE settings SET data=json_set(data,'$.adverts',json(?),'$.advert',json(?)) WHERE id='config'")
   .bind(JSON.stringify([ad,...slides]),JSON.stringify(ad)));
 }
 const draft=await get(db,'advert_draft');
 if(Array.isArray(draft?.adverts)&&draft.adverts.length<8){
  changes.push(db.prepare("UPDATE settings SET data=json_set(data,'$.adverts',json(?)) WHERE id='advert_draft'")
   .bind(JSON.stringify([ad,...draft.adverts])));
 }
 await db.batch([...changes,db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')]);
}

// Preserve the saved record when a product already exists in the Cloudflare catalogue.
async function addCeboPublishedProducts(db){
 const marker='cebo_cloudflare_v275_catalogue';
 if(db.completedMigrations.has(marker))return;
 const additions=[{"id":"d749d840-8226-4951-b7e3-89aad5580896","name":"Corbeille à pain avec cloche transparente","brand":"","cat":"Rangement de cuisine","sub":"Paniers et corbeilles","price":2400,"originalPrice":0,"variantKind":"size","img":"/corbeille-ensemble.jpg","photos":["/corbeille-petite.jpg","/corbeille-moyenne.jpg","/corbeille-grande.jpg"],"desc":"Corbeille tressée avec tissu vichy rouge et blanc et cloche transparente à bouton facetté. Disponible en trois tailles, vendues à l’unité.","specs":"","visible":true,"featured":false,"variants":[{"name":"Petite","color":"#c9ac7b","img":"/corbeille-petite.jpg","price":2400,"originalPrice":0,"cost":0},{"name":"Moyenne","price":3000,"color":"#c9ac7b","img":"/corbeille-moyenne.jpg","cost":0},{"name":"Grande","price":3800,"color":"#c9ac7b","img":"/corbeille-grande.jpg","cost":0}],"hoverPhoto":"none","cost":0},{"cat":"Vaisselle","sub":"Accessoires de table","brand":"","visible":true,"featured":true,"originalPrice":0,"hoverPhoto":"none","variantKind":"size","variants":[{"name":"Avec anses","price":250,"img":"/table-bambou-1707.jpg","color":"#f3efe5","available":true,"cost":0},{"name":"Sans anses","price":250,"img":"/table-bambou-1709.jpg","color":"#f3efe5","available":true,"cost":0}],"photos":["/table-bambou-1709.jpg"],"id":"sucrier-blanc-deux-modeles","name":"Sucrier blanc avec couvercle","price":250,"img":"/table-bambou-1707.jpg","desc":"Sucrier blanc à couvercle, vendu à l’unité. Deux modèles au choix, avec deux anses ou sans anses.","cost":0},{"brand":"","cat":"Vaisselle","originalPrice":0,"visible":true,"featured":true,"hoverPhoto":"none","id":"duo-thermos-poignees-pailletees","name":"Duo de thermos à poignées pailletées · 0,7 L et 1 L","price":15000,"desc":"Deux thermos élancés de 0,7 L et 1 L, avec poignées droites transparentes à décor pailleté et becs dorés.","sub":"thermos","img":"/cebo-duos-ginkgo-3697.webp","variantKind":"color","variants":[{"name":"Argenté et doré","color":"#bcc0c4","img":"/cebo-duos-ginkgo-3698.webp","price":15000,"originalPrice":0,"available":true,"cost":0},{"name":"Champagne","color":"#baaa83","img":"/cebo-duos-ginkgo-3699.webp","price":15000,"originalPrice":0,"available":true,"cost":0},{"name":"Ivoire et doré","color":"#eee5d3","img":"/cebo-duos-ginkgo-3700.webp","price":15000,"originalPrice":0,"available":true,"cost":0}],"photos":["/cebo-duos-ginkgo-3698.webp","/cebo-duos-ginkgo-3699.webp","/cebo-duos-ginkgo-3700.webp"],"cost":0},{"brand":"","cat":"Vaisselle","originalPrice":0,"visible":true,"featured":true,"hoverPhoto":"none","id":"duo-thermos-bande-gravee-anses-courbes","name":"Duo de thermos à bande gravée et anses courbes · 0,7 L et 1 L","price":9200,"desc":"Deux thermos de 0,7 L et 1 L, à bande décorative gravée, poignée courbe et bouton ovale.","sub":"thermos","img":"/cebo-duos-ginkgo-3702.webp","variantKind":"color","variants":[{"name":"Ivoire et doré","color":"#eee5d3","img":"/cebo-duos-ginkgo-3703.webp","price":9200,"originalPrice":0,"available":true,"cost":0},{"name":"Argenté et doré","color":"#c0bfc0","img":"/cebo-duos-ginkgo-3704.webp","price":9200,"originalPrice":0,"available":true,"cost":0},{"name":"Champagne vieilli","color":"#9d8b6c","img":"/cebo-duos-ginkgo-3705.webp","price":9200,"originalPrice":0,"available":true,"cost":0},{"name":"Argenté foncé","color":"#55525b","img":"/cebo-duos-ginkgo-3706.webp","price":9200,"originalPrice":0,"available":true,"cost":0}],"photos":["/cebo-duos-ginkgo-3703.webp","/cebo-duos-ginkgo-3704.webp","/cebo-duos-ginkgo-3705.webp","/cebo-duos-ginkgo-3706.webp"],"cost":0},{"id":"verre-feuilles-ginkgo-dorees","name":"Verre à feuilles de ginkgo dorées 6 pcs","brand":"","cat":"Vaisselle","sub":"Verres","price":2500,"originalPrice":0,"variantKind":"color","variantLabel":"","img":"/cebo-duos-ginkgo-2214.webp","photos":[],"hoverImage":"","hoverPhoto":"none","desc":"Verre transparent à feuilles de ginkgo dorées, souligné d’un filet doré près du bord.","specs":"","visible":true,"featured":true,"variants":[],"cost":0}];
 await db.batch([
  ...additions.map(product=>db.prepare('INSERT OR IGNORE INTO products VALUES (?,?)')
   .bind(product.id,JSON.stringify(product))),
  db.prepare('INSERT OR IGNORE INTO settings VALUES (?,?)').bind(marker,'true')
 ]);
}
