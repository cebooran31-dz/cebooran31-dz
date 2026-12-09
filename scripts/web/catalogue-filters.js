const catalogueFilterParams={
 min:'prix-min',max:'prix-max',brand:'filtre-marque',sort:'tri'
};
const defaultCatalogueFilters={min:null,max:null,brand:'',sort:''};

function cataloguePriceLimit(value){
 if(value==null||String(value).trim()==='')return null;
 const number=Number(value);
 return Number.isSafeInteger(number)&&number>=0?number:null;
}

function readCatalogueFilters(params){
 const min=cataloguePriceLimit(params.get(catalogueFilterParams.min));
 const max=cataloguePriceLimit(params.get(catalogueFilterParams.max));
 const sort=params.get(catalogueFilterParams.sort);
 const validRange=min===null||max===null||min<=max;
 return {
  min:validRange?min:null,max:validRange?max:null,
  brand:params.get(catalogueFilterParams.brand)?.trim()||'',
  sort:['prix-croissant','prix-decroissant'].includes(sort)?sort:''
 };
}

function countCatalogueFilters(filters){
 return [filters.min!==null||filters.max!==null,Boolean(filters.brand),Boolean(filters.sort)]
  .filter(Boolean).length;
}

function catalogueOffer(product){
 const variants=product.variants.length?product.variants:[product];
 let price=null;
 for(const item of variants){
  if(item.available===false||typeof item.price!=='number'||!Number.isFinite(item.price)||item.price<0)continue;
  if(price===null||item.price<price)price=item.price;
 }
 return {price};
}

function filterCatalogueProducts(list,filters){
 if(!countCatalogueFilters(filters))return list;
 const rows=[];
 for(const product of list){
  if(filters.brand&&product.brand!==filters.brand)continue;
  const {price}=catalogueOffer(product);
  if((filters.min!==null&&(price===null||price<filters.min))||
   (filters.max!==null&&(price===null||price>filters.max)))continue;
  rows.push({product,price});
 }
 if(filters.sort){
  const direction=filters.sort==='prix-decroissant'?-1:1;
  rows.sort((a,b)=>{
   if(a.price===null)return b.price===null?0:1;
   if(b.price===null)return -1;
   return (a.price-b.price)*direction;
  });
 }
 return rows.map(({product})=>product);
}

function writeCatalogueFilters(url,filters){
 url.searchParams.delete('en-stock');
 for(const [key,param] of Object.entries(catalogueFilterParams)){
  const value=filters[key];
  if(value===null||value==='')url.searchParams.delete(param);
  else url.searchParams.set(param,String(value));
 }
 url.searchParams.delete('page');
 url.searchParams.delete('filtres');
 return url;
}
