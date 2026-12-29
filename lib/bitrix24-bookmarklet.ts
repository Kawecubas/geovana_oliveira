/**
 * Código do botão de favoritos "Enviar imóveis ao site".
 * Roda dentro do Bitrix24 (usuário logado), lê o catálogo pela sessão do
 * próprio usuário e envia para /api/bitrix24/importar num formulário POST.
 */
export function buildBookmarklet(opts: {
  siteUrl: string;
  secret: string;
  catalogId: number;
  sectionId?: number | null;
}) {
  const cfg = JSON.stringify({
    u: `${opts.siteUrl.replace(/\/$/, "")}/api/bitrix24/importar`,
    s: opts.secret,
    ib: opts.catalogId,
    sec: opts.sectionId || null,
  });

  const code = `(async()=>{const C=${cfg};
if(!window.BX||!BX.rest){alert('Abra o seu Bitrix24 e clique de novo neste favorito.');return}
const t=document.createElement('div');t.style.cssText='position:fixed;z-index:99999;right:20px;bottom:20px;background:#5B5D43;color:#F7F7F3;padding:14px 18px;border-radius:8px;font:14px Arial;box-shadow:0 8px 30px rgba(0,0,0,.3)';document.body.appendChild(t);const say=m=>t.textContent=m;
const call=(m,p)=>new Promise((ok,ko)=>BX.rest.callMethod(m,p||{},r=>r.error()?ko(new Error(m+': '+r.error())):ok(r)));
const all=async(m,p,k)=>{let o=[],s=0;for(let g=0;g<100&&s!==undefined;g++){const r=await call(m,Object.assign({},p,{start:s}));o=o.concat((r.data()||{})[k]||[]);s=r.answer&&r.answer.next}return o};
try{say('Lendo o catálogo de imóveis...');
const props=await all('catalog.productProperty.list',{filter:{iblockId:C.ib},select:['id','name','code','propertyType','userType','multiple']},'productProperties');
const L=props.filter(p=>p.propertyType=='L').map(p=>p.id);
const enums=L.length?await all('catalog.productPropertyEnum.list',{filter:{propertyId:L},select:['id','value']},'productPropertyEnums'):[];
const f={iblockId:C.ib};if(C.sec)f.iblockSectionId=C.sec;
const products=await all('catalog.product.list',{filter:f,select:['id','iblockId','name','active','iblockSectionId','previewText','detailText'].concat(props.map(p=>'property'+p.id)),order:{id:'ASC'}},'products');
const prices={},images={};let i=0;
for(const p of products){i++;say('Lendo preços e fotos '+i+'/'+products.length+'...');
const pr=(await call('catalog.price.list',{filter:{productId:p.id},select:['productId','price','catalogGroupId']})).data().prices||[];pr.sort((a,b)=>a.catalogGroupId-b.catalogGroupId);prices[p.id]=pr[0]?pr[0].price:null;
const im=(await call('catalog.productImage.list',{productId:p.id,select:['id','type','detailUrl']})).data().productImages||[];images[p.id]=im.map(x=>({id:x.id,type:x.type,url:x.detailUrl}))}
say('Enviando '+products.length+' imóveis ao site...');
const fm=document.createElement('form');fm.method='POST';fm.action=C.u;fm.target='_blank';
const add=(n,v)=>{const x=document.createElement('textarea');x.name=n;x.value=v;fm.appendChild(x)};
add('secret',C.s);add('payload',JSON.stringify({iblockId:C.ib,props,enums,products,prices,images}));
fm.style.display='none';document.body.appendChild(fm);fm.submit();fm.remove();
say('Pronto! O resultado abriu em uma nova aba.');setTimeout(()=>t.remove(),6000)}
catch(e){say('Erro: '+e.message);setTimeout(()=>t.remove(),12000)}})()`;

  return `javascript:${encodeURIComponent(code.replace(/\n/g, ""))}`;
}
