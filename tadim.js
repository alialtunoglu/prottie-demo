'use strict'
const chapters=[
 {sku:0,lines:['Antep','fıstığı'],intro:'Çıtır külahın içinde kadifemsi Antep fıstığı kreması.'},
 {sku:2,lines:['Yer fıstığı','& karamel'],intro:'Kavrulmuş yer fıstığı, karamel kreması ve incecik külah.'},
 {sku:1,lines:['Chocolate','Cookie'],intro:'Beyaz krema ve kıtır kakaolu kurabiye parçaları.'},
 {sku:3,lines:['Yaban mersini','& beyaz çikolata'],intro:'Yaban mersininin hafif ekşiliğiyle beyaz çikolatanın uyumu.'}
]
let syncScreen
const packetView=new URLSearchParams(location.search).get('ac')!=='kornet'
let engine
function loadEngine(){
 const script=src=>new Promise((resolve,reject)=>{
   const element=document.createElement('script')
   element.onload=resolve; element.onerror=reject
   element.src=src;document.head.append(element)
 })
 return engine??=Promise.all([script('kornet.js?v=5'),location.protocol==='file:'?script('yerel.js'):null])
}
function screenMarkup(){
 return `<section class="journey" aria-label="Dört tat">
  <div class="screen">
   <div class="backdrop" aria-hidden="true">${chapters.map(()=>'<i></i>').join('')}</div>
   <div class="model" aria-hidden="true">${pic(packetView?'single':'cone',0,'','class="standin" fetchpriority="high"')}</div>
   <div class="wrap paper-copy">
     <div class="chapter-copy" aria-live="polite"></div>
     <div class="purchase"></div>
     <nav class="filmstrip" aria-label="Tat seç">${chapters.map(({sku},i)=>{
       const item=catalogue[sku]
       return `<button aria-label="${item.title}" data-goto="${i}">${pic('cone',item.n)}</button>`
     }).join('')}</nav>
     <button class="next-taste">${icon('south')}<span>Sonraki tat</span></button>
   </div>
   <div class="trail"><i></i></div>
  </div></section>`
}
function renderOrder(sku){
 const item=catalogue[sku]
 return `<a href="${item.link}" class="offer-photo" aria-label="${item.title} detayları">${pic(item.form?'bar':'studio',item.n)}</a>
   <div class="offer-info">
    <a class="offer-top" href="${item.link}"><strong>${item.title}</strong><span>${item.form?'1 tablet':'6’lı paket'}</span></a>
    <div class="offer-bottom"><span>${money(item.price)}</span><button data-do="quick" data-n="${sku}" aria-label="${item.title} sepete ekle">Sepete ekle ${icon('plus')}</button></div>
   </div>`
}
function bindScreen(){
 const rail=$('.journey'),stage=$('.screen'),host=$('.model'),dots=all('[data-goto]'),info=$('.chapter-copy'),order=$('.purchase')
 const clamp=(n,lo,hi)=>Math.min(hi,Math.max(lo,n))
 let index=-1,run=0,lead=0,tick=0,lastY=0,going=null,timeout,model,attempted=false,opening=false
 function paint(i,fast){
   const dir=i>index?1:-1,first=index===-1
   const {sku,lines,intro}=chapters[i],item=catalogue[sku]
   index=i
   stage.dataset.chapter=i
   dots.forEach((btn,j)=>btn.setAttribute('aria-pressed',i===j))
   info.innerHTML=`<p class="form-intro">Proteinli kornet</p>
   <h1>${lines.map(l=>`<span><span>${l}</span></span>`).join(' ')}</h1>
   <p class="chapter-desc">${intro}</p><a href="${item.link}">Ürünü incele ${icon('out')}</a>
   <button type="button" class="turn-cone" aria-label="${item.title} korneti 360 derece döndür">
    <svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M13 17C6 17 2 15 2 12S6 7 12 7s10 2 10 5q0 2-4 3.5M9.5 13.5 13 17l-3.5 3.5"/></svg>360°
   </button>`
   $('.turn-cone',info).onclick=()=>model?.rotate()
   order.innerHTML=renderOrder(sku)
   if(!fast||first&&scrollY<5){
     all('h1 span span',info).forEach((s,j)=>fade(s,[{transform:'translateY('+dir*106+'%)'},{transform:'none'}],530,j*42))
     fade($('.offer-photo img'),[{opacity:.5,transform:'translateY('+dir*7+'%)'},{opacity:1,transform:'none'}],390)
     fade($('.chapter-desc'),[{opacity:0},{opacity:1}],460,70)
   }
 }
 function update(immediate=false){
  tick=0
  const y=scrollY-rail.offsetTop,h=stage.offsetHeight,visible=y<rail.offsetHeight&&y>=-h
  if(visible&&!attempted){
    attempted=true
    loadEngine().then(()=>{
      if(!host.isConnected)return
      model=window.mountCone?.(host,packetView)||null
      update(true)
    }).catch(()=>{model=null;if(host.isConnected)update(true)})
  }
  const hasPacket=packetView&&model!==null
  lead=hasPacket?.66*h:0
  run=Math.max(1,(rail.offsetHeight-h-lead)/3)
  const raw=clamp((y-lead)/run,0,3)
  document.body.classList.toggle('at-stage',y<rail.offsetHeight-$('#header').offsetHeight)
  const current=going??Math.round(raw)
  if(index!==current)paint(current,immediate||Math.abs(lastY-y)>h*1.6)
  const foil=lead?clamp(y/lead,0,1):1
  const standby=$('.standin',host)
  standby.hidden=foil>=.5&&model!==null
  const src=foil<.5?'media/single0.webp':'media/cone'+chapters[current].sku+'.webp'
  if(standby.getAttribute('src')!==src)standby.src=src
  opening=foil<.94
  stage.classList.toggle('can-turn',!reduce.matches&&foil>=.999&&Math.abs(raw-Math.round(raw))<.085)
  const next=$('.next-taste span'),label=opening?'Paketi aç':index===3?'Paketlere geç':'Sonraki tat'
  if(next.parentElement.getAttribute("aria-label")!==label){next.textContent=label;next.parentElement.setAttribute("aria-label",label)}
  model?.sync(raw,index,reduce.matches?Math.round(foil):foil,!reduce.matches,visible,immediate)
  $('.trail i').style.transform='scaleX('+((raw+1)/4)+')'
  lastY=y
 }
 function refresh(){if(!tick)tick=requestAnimationFrame(()=>update())}
 function free(){going=null;clearTimeout(timeout);refresh()}
 function go(i){
   const n=clamp(i,0,4)
   going=clamp(n,0,3)
   clearTimeout(timeout)
   update()
   const y=rail.offsetTop+(n===4?rail.offsetHeight-$('#header').offsetHeight:lead+n*run)
   scrollTo({top:y,behavior:reduce.matches||Math.abs(scrollY-y)>run*1.4?'instant':'smooth'})
   timeout=setTimeout(free,970)
 }
 syncScreen=update
 heroJump=step=>go(opening&&step>0?0:index+step)
 dots.forEach((el,i)=>el.onclick=()=>go(i))
 $('.next-taste').onclick=()=>heroJump(1)
 swipe(stage,d=>heroJump(d))
 stage.addEventListener('pointermove',e=>{
   if(!reduce.matches&&e.pointerType==='mouse')model?.move((e.clientX/innerWidth-.5)*2,(e.clientY/innerHeight-.5)*2)
 })
 stage.addEventListener('pointerleave',()=>model?.move(0,0))
 const listeners={scroll:refresh,resize:refresh,wheel:free,touchstart:free,scrollend:free}
 for(const [event,fn] of Object.entries(listeners))window.addEventListener(event,fn,{passive:true})
 reduce.addEventListener('change',refresh)
 return ()=>{
  for(const [event,fn] of Object.entries(listeners))window.removeEventListener(event,fn)
  reduce.removeEventListener('change',refresh)
  model?.dispose()
  clearTimeout(timeout);cancelAnimationFrame(tick);heroJump=syncScreen=null
 }
}
// Photographs carry the colour, price and pack contents remain visible.
function card(item,shelf=false){
 const {title,n,form,mix,price,label,link,custom}=item
 const image=mix?cartonArt(mix,custom):
   (shelf?`<div class="packshot">${pic(item.img,n,title,'loading="lazy"')}</div>`:form?`<div class="bar-set">${pic('bar',n,title,'loading="lazy"')}${pic('tablet',n,'','loading="lazy"')}</div>`:pic('studio',n,title,'loading="lazy"'))+
   pic(form?'bitter':'macro',n,'','loading="lazy" class="switch"')
 const desc=mix?label:form?'Tablet çikolata · Tekli':'Proteinli kornet · 6’lı paket'
 return `<article class="stock" data-fl="${mix?'box':n}">
  <a href="${link}" class="goods" aria-label="${title}, ${desc}">
    <div class="stockshot">${image}</div>
    <h3>${title}</h3><p>${desc}</p>
    <div class="prices">${custom?'İçeriğe göre fiyat':money(price)} ${!mix&&!form?`<span>${money(price/6)} / adet</span>`:''}</div>
  </a>
  ${custom?`<a class="take" href="#kutum">Oluştur ${icon('arrow')}</a>`:`<button class="take" data-do="quick" data-n="${catalogue.indexOf(item)}" aria-label="${title}, ${desc} sepete ekle">Ekle ${icon('plus')}</button>`}
 </article>`
}
function shop(category){
 const idx=Math.max(0,paths.indexOf('#magaza'+(category?'/'+category:'')))
 const head=['Mağaza','Kornetler','Tablet çikolatalar','Kutular']
 const intro=['Kornetleri 6’lı ve 10’lu paketlerde, tablet çikolataları tekli alabilirsin. Dört tadı denemek için kendi kutunu oluştur.','Çıtır külah, dört farklı dolgu. Tek tatlı paketler 6 veya 10 adet.','Dört farklı dolguyla sütlü ve beyaz çikolata. Tekli veya 12’li toplu alım.','Hazır bir koli seç veya 6’lı kornet paketleriyle tekli tabletleri dilediğin gibi bir araya getir.']
 main.innerHTML=`<section class="wrap market">
 <div class="shelf-title"><div><h1>${head[idx]}</h1><p>${intro[idx]}</p></div><a href="#kutum" class="box-link">Kutunu oluştur ${icon('out')}</a></div>
 <div class="catalog-nav"><nav aria-label="Koleksiyonlar">${paths.map((path,i)=>`<a href="${path}" ${i===idx?'aria-current="page"':''}>${categories[i]}</a>`).join('')}</nav>
 <label class="sorting"><select aria-label="Ürünleri sırala"><option value="default">Önerilen sıralama</option><option value="low">Fiyat, artan</option><option value="high">Fiyat, azalan</option></select>${icon('down')}</label></div>
 <div class="grid"></div></section>`
 const select=$('.sorting select')
 select.value=sort
 const display=()=>{
  const list=catalogue.filter(item=>!idx||(idx===3?item.mix:item.form===idx-1))
  if(sort!=='default')list.sort((a,b)=>(a.price-b.price)*(sort==='low'?1:-1))
  $('.grid').innerHTML=list.map(item=>card(item)).join('')
 }
 select.onchange=()=>{sort=select.value;display()}
 display()
}
function invitation(){
 return `<section class="invitation">
 <a class="basket-scene" href="#kutum" aria-label="Kornet paketleri ve tabletlerle kutunu oluştur">
  <div class="case-logo">${picLogo()}</div>
  ${cartonArt(koli.preset("karma"))}
 </a>
 <div class="invitation-copy"><h2>Kutuna hangileri girsin?</h2>
 <p>6’lı kornet paketlerini ve tekli tablet çikolataları aynı kutuda bir araya getir.</p>
 <a href="#kutum" class="cta">Kutunu oluştur ${icon('arrow')}</a></div></section>`
}
function picLogo(){return '<img width="150" src="media/prottie.svg" alt="prottie">'}
function cartonArt(counts,custom=false){
 const list=custom?[0,1,6,null,null,null,null,null]:cartonItems(counts)
 return `<div class="smallbox carton-art" style="--cols:${Math.ceil(list.length/2)}">${list.map(i=>i===null?'<span class="spare">'+icon('plus')+'</span>':pic(catalogue[i].img,catalogue[i].n,'','loading="lazy"')).join('')}</div>`
}
function home(unwrap=false){
 main.innerHTML=(unwrap?screenMarkup():sceneMarkup())+shelfMarkup()+filmMarkup()+icerikMarkup()+invitation()+sertifikaMarkup()
 const detach=unwrap?bindScreen():bindScene(),clearShelf=bindShelf(),clearFilms=bindFilms()
 bindIcerik()
 stopPage=()=>{detach();clearShelf();clearFilms()}
}
