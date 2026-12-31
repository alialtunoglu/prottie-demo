'use strict'
let builder, updateBox
const categories=['Tüm ürünler','Kornet','Tablet çikolata','Kutular']
const paths=['#magaza','#magaza/kornet','#magaza/tablet','#magaza/kutular']
const titles=['Antep Fıstığı','Chocolate Cookie','Yer Fıstığı & Karamel','Yaban Mersini & Beyaz Çikolata']
const shot=(n,form)=>form?(n>=2?'sahne':'bitter'):(n<2?'sahne':'cone')
const pic=(name,n,alt='',extra='')=>`<img src="media/${name}${n}.webp" alt="${alt}" draggable="false" ${extra}>`
const fold=s=>s.toLocaleLowerCase('tr-TR').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i')
const rowProduct=(n,form)=>({n,form,title:titles[n],link:url(n,form),price:packs[form][0].price,label:form?'Tekli tablet çikolata':'6’lı kornet',img:form?'bar':'pack'})
const catalogue=[0,1].flatMap(form=>tastes.map((_,n)=>rowProduct(n,form))).concat([
 ...[
  ['6','Kornet kolisi'],['8','Tablet kolisi'],['karma','Karışık koli']
 ].map(([code,title])=>{
    const mix=koli.preset(code),{packs,tablets}=koli.status(mix)
    const label=[packs&&packs+' × 6’lı paket',tablets&&tablets+' tekli tablet'].filter(Boolean).join(' ve ')
    return {title,label,link:'#karma/'+code,price:koli.price(mix),mix}
 }),
 {title:'Kendi kutunu oluştur',label:'6’lı kornet paketleri ve tekli tabletler',link:'#kutum',price:packs[1][0].price,mix:koli.preset('karma'),custom:true}
])
const frame=(href,copy)=>`<a class="textlink" href="${href}">${copy} ${icon('arrow')}</a>`
const crumbs=items=>`<nav class="crumbs" aria-label="Sayfa yolu"><a href="#anasayfa">Ana sayfa</a>${items.map(([text,href])=>`<i>/</i>${href?`<a href="${href}">${text}</a>`:`<span>${text}</span>`}`).join('')}</nav>`
const navpair=(label,group)=>`<button class="circle" data-step="-1" data-axis="${group}" aria-label="Önceki ${label}">${icon('back')}</button><button class="circle" data-step="1" data-axis="${group}" aria-label="Sonraki ${label}">${icon('arrow')}</button>`
const fade=(el,keyframes,time=550,delay=0)=>{
 if(!el||reduce.matches)return
 return el.animate(keyframes,{duration:time,delay,easing:'cubic-bezier(.22,.72,.19,1)',fill:'backwards'})
}
let sort="default",stopPage=()=>{},stories,heroJump
function boxPicture(item){
 return `<div class="triplet">${cartonItems(item.mix).filter((_,i,all)=>[0,Math.floor(all.length/2),all.length-1].includes(i)).map(i=>pic(catalogue[i].img,catalogue[i].n)).join('')}</div>`
}
function recommendations(heading,list){
 return `<section class="wrap suggestions">
 <div class="heading"><h2>${heading}</h2>${frame('#magaza','Tüm ürünler')}</div>
 <div class="grid">${list.map(i=>card(catalogue[i])).join('')}</div>
 </section>`
}
// The gallery uses the same ordered photographs on desktop, touch and zoom.
let photos=[],currentPhoto=0
function photosFor(n,form){
 const back=shot(n,form)
 return form?[
  ['bar','Tablet kutusu'],[back,'Kırılmış tablet'],['macro','Dolgunun dokusu'],['tablet','Çikolata kesiti']
 ]:[
  [choice%2?'ten':'pack',choice%2?'10’lu paket':'6’lı paket'],[back,'Kornete yakından bakış'],
  ['studio','Paket ve kornet'],['single','Tekli ambalaj'],['life',tastes[n].mood],['macro','Dolgunun dokusu'],['kornet','Çıtır külah']
 ]
}
function stamp(i){
 const [k,desc]=photos[i]
 return `<button class="tile ${k}" data-do="zoom" data-n="${i}" aria-label="${desc} görselini büyüt">${pic(k,product.n,titles[product.n]+' · '+desc,i>1?'loading="lazy"':'')}<span>${icon('zoom')}</span></button>`
}
// Enter only approved values per 100 g. A zero is a value, null is unknown.
// Columns: energy (kcal), protein (g), carbohydrate (g), fat (g), optional sugars (g).
const nutritionPer100g={
 'kornet/antep-fistigi':                  [null,null,null,null,null],
 'kornet/chocolate-cookie':               [null,null,null,null,null],
 'kornet/yer-fistigi-karamel':             [null,null,null,null,null],
 'kornet/yaban-mersini-beyaz-cikolata':   [null,null,null,null,null],
 'tablet/antep-fistigi':                  [null,null,null,null,null],
 'tablet/chocolate-cookie':               [null,null,null,null,null],
 'tablet/yer-fistigi-karamel':             [null,null,null,null,null],
 'tablet/yaban-mersini-beyaz-cikolata':   [null,null,null,null,null]
}
function nutritionTable(n,form){
 const sku=(form?'tablet/':'kornet/')+tastes[n].id
 const row=nutritionPer100g[sku]
 const fields=['Enerji','Protein','Karbonhidrat','Yağ']
 if(row?.[4]!=null)fields.push('Şeker')
 const values=fields.map((_,i)=>row?.[i])
 const pending=values.some(value=>value==null)
 return `<table class="nutrition">
 <caption><span>Besin değerleri <small>· 100 g</small></span>${pending?'<small>Üretici onayı bekleniyor</small>':''}</caption>
 <thead><tr>${fields.map(label=>`<th scope="col">${label}</th>`).join('')}</tr></thead>
 <tbody><tr>${values.map((value,i)=>`<td>${value==null?'—':value.toLocaleString('tr-TR')} <small>${i?'g':'kcal'}</small></td>`).join('')}</tr></tbody>
 </table>`
}
function productPage(n,form){
 const same=product?.n===n&&product?.form===form
 if(!same){choice=0;regular=false;amount=1}
 product={n,form};currentPhoto=0
 const t=tastes[n]
 photos=photosFor(n,form)
 main.innerHTML=`<section class="wrap detail" data-fl="${n}">
 ${crumbs([['Mağaza','#magaza'],[form?'Tablet çikolata':'Kornet',paths[1+form]],[t.name]])}
 <div class="product-layout">
 <div class="gallery"><div class="pictures" aria-label="Ürün fotoğrafları">${photos.map((_,i)=>stamp(i)).join('')}</div>
 <div class="mini-nav" aria-label="Galeri önizlemeleri">${photos.map(([k,desc],i)=>`<button data-do="picture" aria-label="${desc}" aria-pressed="${i===0}" data-n="${i}" class="${k}">${pic(k,n)}</button>`).join('')}</div></div>
 <div class="options">
 <div class="form-switch" aria-label="Ürün tipi">${formNames.map((l,i)=>`<a href="${url(n,i)}" ${i===form?'aria-current="page"':''}>${l}</a>`).join('')}</div>
 <h1>${t.name}</h1>
 <p class="description">${form?t.bar:t.lead}</p>
 ${nutritionTable(n,form)}
 <div class="variants"><div class="fine">Tat seçimi</div><div class="flavours">${tastes.map((v,i)=>`<a class="flavour" data-fl="${i}" title="${v.name}" href="${url(i,form)}" aria-label="${v.name}" ${i===n?'aria-current="page"':''}>${media('taste',i)}</a>`).join('')}</div></div>
 <div class="size-label"><span class="fine">Paket boyu</span><span id="price-each"></span></div>
 <div class="choices" role="group" aria-label="Paket boyu">${packs[form].map((pack,i)=>`<button data-do="choose" data-n="${i}" title="${pack.title}" aria-label="${pack.title}">${pack.title.replace(' paket','').replace('Toplu · 12 adet','12’li').replace('Toplu · ','')}</button>`).join('')}</div>
 <div class="frequency" role="group" aria-label="Teslimat">
 <button data-do="frequency" data-n="0"><i></i>Tek seferlik <strong id="once"></strong></button>
 <button data-do="frequency" data-n="1"><i></i>Aylık abonelik <small>−%10</small><strong id="monthly"></strong></button></div>
 <p class="note" id="plan-info" hidden>Her ay gönderilir. Aboneliğim’den ay atlayabilir, tadı değiştirebilir veya iptal edebilirsin.</p>
 <div class="buy">${stepper('amount',0,amount,'Paket',false,true)}<button class="cta" id="detail-add" data-do="add">Sepete ekle</button></div>
 <div class="note ship"></div>
 <details><summary>İçindekiler ve alerjenler</summary>${ingredients(n,form)}</details>
 <details><summary>Saklama ve teslimat</summary><p>Oda sıcaklığında saklanır. Özel soğuk paketleme gerektirmez. Saklama koşulları için ürün etiketini kontrol et.</p></details>
 <details><summary>Paket ve toplu alım seçenekleri</summary><p>${form?'12 tabletlik toplu alım seçeneği vardır.':'Toplu alım için 10 adet 6’lı paket ya da 5 adet 10’lu paket seçebilirsin.'} Aynı üründe bu adede ulaştığında indirimli fiyat otomatik uygulanır. Farklı tatlar için <a class="under" href="#kutum">Kutunu oluştur</a></p></details>
 </div></div>
 </section>${recommendations(form?'Aynı tatlar, çıtır külahlar':'Tablet çikolatalar',[0,1,2,3].map(i=>i+(form?0:4)))}`
 const strip=$('.pictures'), opts=$('.options')
 strip.addEventListener('scroll',()=>{
   const i=strip.scrollLeft>1&&strip.scrollLeft+strip.clientWidth>=strip.scrollWidth-2?photos.length-1:Math.round(strip.scrollLeft/(strip.children[1].offsetLeft-strip.children[0].offsetLeft||1))
   all('.mini-nav button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 },{passive:true})
 // Keep the nutrition row in view while the gallery scrolls past the order column.
 const mobile=matchMedia('(max-width:760px)')
 const nutrition=$('.nutrition',opts), buy=$('.buy',opts)
 const fit=()=>{
  if(mobile.matches){
   if(nutrition.parentNode!==buy)buy.prepend(nutrition)
   return
  }
  if(nutrition.parentNode===buy) $('.description',opts).after(nutrition)
  const top=$('#header').offsetHeight+16
  const overflow=opts.offsetHeight+top+16-innerHeight
  const rows=['h1','.description','.nutrition'].map(selector=>$(selector,opts).offsetTop)
  const start=overflow<=0?0:rows.find(y=>y>=overflow)??rows.at(-1)
  opts.style.setProperty('--stick',top-start+'px')
 }
 const resize=new ResizeObserver(fit)
 fit();resize.observe(opts);window.addEventListener('resize',fit)
 stopPage=()=>{resize.disconnect();window.removeEventListener('resize',fit)}
 updatePrice()
 all('.tile').forEach((el,i)=>fade(el,[{opacity:.15,translate:'0 12px'},{opacity:1,translate:'0 0'}],625,42*i))
}
function showPhoto(i){
 const rail=$('.pictures')
 rail.scrollTo({left:rail.children[i].offsetLeft-rail.children[0].offsetLeft,behavior:reduce.matches?'instant':'smooth'})
}
function updatePrice(){
 const {n,form}=product,p=packs[form][choice]
 all('.choices button').forEach((b,i)=>b.setAttribute('aria-pressed',i===choice))
 all('.frequency button').forEach((b,i)=>b.setAttribute('aria-pressed',i===+regular))
 $('#once').textContent=money(p.price)
 $('#monthly').textContent=money(p.price*.9)
 $('#plan-info').hidden=!regular
 $('.buy output').textContent=amount
 $('.buy button').disabled=amount<=1
 const price=p.price*(regular?.9:1), total=lineCost({form,pick:choice,price,qty:amount,subscription:regular})
 $('#detail-add').innerHTML=`Sepete ekle <span>${money(total)}</span>`
 $('#price-each').textContent=money(total/(amount*p.count))+' / adet'
 const desc=choice>=2?p.count+' kornet · ':''
 $('.ship').textContent=(total<price*amount-.01?'Toplu alım fiyatı uygulandı. ':desc)+(regular?'Her ay teslimat':'Üye olmadan satın alabilirsin')
 const thumb=$('.mini-nav button')
 if(!form&&!thumb.classList.contains(choice%2?'ten':'pack')){
   photos=photosFor(n,form)
   $('.tile').outerHTML=stamp(0)
   thumb.className=photos[0][0];thumb.innerHTML=pic(photos[0][0],n)
   thumb.setAttribute('aria-label',photos[0][1]);showPhoto(0)
   fade($('.tile img'),[{opacity:0,transform:'scale(.94)'},{opacity:1,transform:'scale(1)'}],470)
 }
}
function zoom(i){
 currentPhoto=(i+photos.length)%photos.length
 const [key,desc]=photos[currentPhoto]
 show(titles[product.n]+' · '+desc,`<div class="zoom-view">
 <button class="magnify" aria-label="Görseli yakınlaştır" aria-pressed="false">${pic(key,product.n,desc)}</button>
 <div class="zoom-controls">${navpair('görsel','photos')}<span>${currentPhoto+1} / ${photos.length}</span></div></div>`,'lightbox')
 const area=$('.magnify')
 area.onclick=()=>area.setAttribute('aria-pressed',area.getAttribute('aria-pressed')==='false')
 area.onpointermove=e=>{
  const b=area.getBoundingClientRect()
  $('img',area).style.transformOrigin=100*(e.clientX-b.x)/b.width+'% '+100*(e.clientY-b.y)/b.height+'%'
 }
 swipe(area,d=>zoom(currentPhoto+d))
}


function menu(){
 show('Menü',`<nav class="menu-links">${paths.map((path,i)=>frame(path,categories[i])).join('')}${frame('#kutum','Kutunu oluştur')}${frame('#topluluk','İlk ısırık')}<button data-do="account">Aboneliğim ${icon('user')}</button>${frame('#biz-kimiz','Biz kimiz')}${frame('#uretim','Üretim')}${frame('#icindekiler','İçindekiler')}</nav>`)
 $('.hamburger').setAttribute('aria-expanded','true')
}
function search(){
 show('Ürün ara','<label class="query">'+icon('search')+'<input id="query" type="search" placeholder="Tat veya ürün adı" aria-label="Tat veya ürün adı" autocomplete="off"></label><div id="results" aria-live="polite"></div>')
 const input=$('#query')
 function results(){
   const terms=fold(input.value.trim()).split(/\s+/)
   const matches=catalogue.filter(item=>terms.every(term=>fold(item.title+' '+item.label+' '+(item.form?'çikolata':'kornet')).includes(term)))
   $('#results').innerHTML=matches.map(item=>`<a href="${item.link}" class="found" data-fl="${item.n??'box'}">
   ${item.mix?'<div class="visual">'+boxPicture(item)+'</div>':pic(item.img,item.n)}<span><b>${item.title}</b><small>${item.label}</small></span>${icon('arrow')}</a>`).join('')||'<p>Bu aramayla eşleşen ürün yok. Başka bir tat dene.</p>'
 }
 input.oninput=results;input.focus();results()
}
Object.assign(actions,{
 search,zoom,picture:showPhoto,
 up:()=>scrollTo({top:0,behavior:reduce.matches?'instant':'smooth'}),
 benefit:()=>info('Her ay %10 indirim',`<p>Kornet veya tabletini seçip “Aylık abonelik”i işaretle. Her gönderide %10 indirim kazanırsın. Aboneliğim’den ara verebilir, tadı değiştirebilir veya aboneliğini iptal edebilirsin.</p><a href="#magaza" class="cta">Mağazaya git ${icon('arrow')}</a>`),
 quick:(i,dir,source)=>{
  const a=catalogue[i]
  if(a.mix)addCarton(a.mix,source)
  else add(a.n,a.form,0,false,1,source)
 }
})
const onScreen=el=>{if(!el)return false;const r=el.getBoundingClientRect();return r.top<innerHeight*.6&&r.bottom>innerHeight*.4}
function step(where,dir){
 if(where==='photos')zoom(currentPhoto+dir)
 if(where==='hero')heroJump?.(dir)
 if(where==='fan')stories?.(dir)
}
document.addEventListener('keydown',e=>{
 if(e.defaultPrevented||e.target.closest('.shelf,#icindekiler')||!['ArrowLeft','ArrowRight'].includes(e.key)||e.metaKey||e.ctrlKey||e.altKey||e.target.matches('input,select,textarea'))return
 const dir=e.key==='ArrowRight'?1:-1
 if(panel.open){if(panel.classList.contains('lightbox'))step('photos',dir);return}
 if(onScreen($('.films'))||e.target.closest('.films'))step('fan',dir)
 else if(onScreen($('.screen,.duo')))step('hero',dir)
})
document.addEventListener('click',e=>{
 const move=e.target.closest('[data-axis]')
 if(move)return step(move.dataset.axis,+move.dataset.step)
 const b=e.target.closest('button[data-do]')
 if(b&&!b.disabled){
   const {do:name,n,dir}=b.dataset
   actions[name](+n,+dir,b)
   if(!e.detail&&!b.isConnected){
    const key=`button[data-do="${name}"]${n!==undefined?'[data-n="'+n+'"]':''}${dir?'[data-dir="'+dir+'"]':''}`
    $(key)?.focus({preventScroll:true})
   }
   return
 }
 const target=e.target.closest('a[href^="#"]')
 if(!target||e.ctrlKey||e.metaKey||e.shiftKey||target.hash==='#icerik')return
 e.preventDefault()
 const next=target.hash
 if(panel.open)panel.close()
 history.replaceState({...history.state,y:scrollY},'')
 if(next!==location.hash)history.pushState({y:0},'',next)
 route()
 if(!e.detail&&!panel.open)main.focus({preventScroll:true})
})
function route(back=false){
 stopPage();stopPage=()=>{}
 if(panel.open)panel.close()
 const [page,a,b]=location.hash.slice(1).split('/')
 const n=tastes.findIndex(t=>t.id===b),pdp=page==='urun'&&n>=0
 const kit=['kutum','karma'].includes(page)
 document.body.classList.remove('at-stage')
 const last=product
 if(!pdp)product=null
 if(pdp){
   const keep=last&&last.form===+(a==='tablet')?{choice,amount,regular}:null
   if(keep){product={n,form:last.form};({choice,amount,regular}=keep)}
   productPage(n,+(a==='tablet'))
 }else if(page==='magaza')shop(a)
 else if(kit)builder(page,a)
 else if(page==='biz-kimiz')main.innerHTML=bizMarkup()
 else if(page==='uretim')main.innerHTML=uretimMarkup()
 else home(page==='deneyim'||(!page&&['kornet','paket'].includes(new URLSearchParams(location.search).get('ac'))))
 document.title=(pdp?titles[n]+' · '+formNames[product.form]:page==='magaza'?'Mağaza':kit?'Kutunu oluştur':({'biz-kimiz':'Biz kimiz',uretim:'Üretim',topluluk:'İlk ısırık',icindekiler:'İçindekiler',deneyim:'Korneti aç'})[page]||'Proteinli atıştırmalıklar')+' · prottie'
 all('.mast a').forEach(link=>link.toggleAttribute('data-active',link.hash==='#'+page||pdp&&link.hash==='#magaza'))
 const section=page==='topluluk'?$('#elciler'):page==='icindekiler'?$('#icindekiler'):null
 const y=section?section.getBoundingClientRect().top+scrollY-$('#header').offsetHeight:0
 scrollTo(0,back&&history.state?.y!=null?history.state.y:y)
 if(!kit&&!pdp&&page!=='magaza')syncScreen?.(true)
 if(page==='rapor')report()
 if(page==='abonelik')account()

}
