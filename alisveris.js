'use strict'
const $ = (s,root=document)=>root.querySelector(s)
const all = (s,root=document)=>Array.from(root.querySelectorAll(s))
const icons = {
  arrow:'M3 12h18m-7-7 7 7-7 7', out:'M5 19 19 5M6 5h13v13',down:'m5 9 7 7 7-7',south:'M12 2v19m-6-6 6 6 6-6',
  bag:'M5 7h14l1.5 13q0 1-1 1h-15q-1 0-1-1L5 7Zm4 2V6a3 3 0 0 1 6 0v3',
  plus:'M5 12h14M12 5v14',minus:'M5 12h14',x:'M5 5l14 14M5 19 19 5',menu:'M2 8h20M2 16h20',
  sugar:'M3 8v8l9 5 3-1.7M12 21v-9m-2-1L3 7m4-2 5-2 9 5v8l-2 1m-4-6 6-3M2 2l20 20',
  bolt:'M14 2 4 14h7l-1 8 10-12h-7l1-8Z',play:'M7 4v16l13-8z',check:'m4 12 5 5L20 6',back:'M21 12H3m7-7-7 7 7 7'
}
function icon(k) {return `<svg aria-hidden="true" viewBox="0 0 24 24" class="ico"><path d="${icons[k]}" ${k==='play'?'fill="currentColor"':''}/></svg>`}
Object.assign(icons,{
 user:'M17 8a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM3 22c0-5 4-7 9-7s9 2 9 7',
 search:'M18.5 10.5a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-2 6 5 5',
 zoom:'M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-2 6 5 5M6 10h8m-4-4v8',
 up:'M12 21V3m-7 7 7-7 7 7',pause:'M8 4v16M16 4v16',
 bag:'M4 7h16l1.2 14H2.8ZM8 8V6a4 4 0 1 1 8 0v2',menu:'M2 9h20M2 15h20'
})
all('[data-icon]').forEach(e=>e.innerHTML=icon(e.dataset.icon))
const tastes = [
  {name:'Antep Fıstığı',id:'antep-fistigi',title:'Antep <br>Fıstığı',lead:'İncecik, çıtır bir külahın içinde kadifemsi Antep fıstığı kreması.',bar:'Sütlü çikolatanın içinde yumuşacık Antep fıstığı dolgusu.',code:'AYSE10',slug:'ayse',person:'Ayşe',mood:'Sahil molası'},
  {name:'Chocolate Cookie',id:'chocolate-cookie',title:'Chocolate <br>Cookie',lead:'Çıtır külahın içinde kakaolu kurabiye parçalarıyla dolu beyaz krema.',bar:'Çikolata kaplamanın altında kıtır kurabiye parçaları ve beyaz krema.',code:'CAN10',slug:'can',person:'Can',mood:'Maç çıkışı'},
  {name:'Yer Fıstığı & Karamel',id:'yer-fistigi-karamel',title:'Yer Fıstığı <br>& Karamel',lead:'Kavrulmuş yer fıstığı ve karamel kreması, çıtır kornetin her ısırığında.',bar:'İnce çikolata kabuğunun altında karamel ve kavrulmuş yer fıstığı parçaları.',code:'DURU10',slug:'duru',person:'Duru',mood:'Kahve yanı'},
  {name:'Yaban Mersini & Beyaz Çikolata',id:'yaban-mersini-beyaz-cikolata',title:'Yaban <br>Mersini & <br>Beyaz Çikolata',lead:'Beyaz çikolatanın yumuşak tadı, yaban mersininin hafif ekşiliği ve çıtır külah.',bar:'Beyaz çikolatanın içinde yaban mersinli, mor bir krema.',code:'ECE10',slug:'ece',person:'Ece',mood:'Parkta bir tur'}
]
const formNames=['Kornet','Tablet çikolata']
const packs=[
  [{title:'6’lı paket',count:6,price:359},{title:'10’lu paket',count:10,price:549},{title:'Toplu · 10 × 6',count:60,price:2990},{title:'Toplu · 5 × 10',count:50,price:2490}],
  [{title:'Tekli',count:1,price:99},{title:'Toplu · 12 adet',count:12,price:990}]
]
const money=n=>'₺'+Number(n.toFixed(2)).toLocaleString('tr-TR',{minimumFractionDigits:Number.isInteger(+n.toFixed(2))?0:2})
const sum=a=>a.reduce((x,y)=>x+y,0)
function media(name,n,alt='',other=''){
  const dimensions={taste:[100,100],pack:[1024,1632],ten:[1024,1632],single:[1792,672],life:[496,990],macro:[700,700],bar:[896,1664],cone:[1254,1254]}
  const [w,h]=dimensions[name]
  const size=other.includes('width=')?'':`width="${w}" height="${h}"`
  return `<img src="media/${name}${n}.webp" alt="${alt}" data-img="${name}" ${size} ${other}>`
}
const url=(n,form=0)=>`#urun/${form?'tablet':'kornet'}/${tastes[n].id}`
const trigger=(action,n,label,cls='round',symbol='plus')=>`<button class="${cls}" data-do="${action}" data-n="${n}" aria-label="${label}">${icon(symbol)}</button>`
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem('prottie-krom:'+key))??fallback}catch{return fallback}}
const store=(key,value)=>{try{localStorage.setItem('prottie-krom:'+key,JSON.stringify(value))}catch{}}
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const panel=$('#sheet'),main=$('main')
let cart=read('cart',[]),coupon=read('coupon',''),product,choice,regular,amount
// Minimum payable total in TL after discounts. null disables this check.
const orderRules={minimumTL:null}
let box=koli.empty(),plans=read('plans',[])
const ref=new URLSearchParams(location.search).get('ref') || location.pathname.slice(1)
const linked=tastes.find(t=>t.slug===ref)
const mixes=['3-2-1-0','1-3-1-1','1-1-3-1','1-1-1-3']
function creatorBox(n) {
  coupon=tastes[n].code
  syncCart()
  panel.close()
  const next='#kutum/'+mixes[n]
  if(location.hash===next)route()
  else {history.replaceState({...history.state,y:scrollY},'');location.hash=next}
}
if(linked){coupon=linked.code;store('coupon',coupon)}
function swipe(el,fn){
  let start
  el.addEventListener('touchstart',e=>{start=e.touches[0]},{passive:true})
  el.addEventListener('touchend',e=>{
    if(!start)return
    const x=e.changedTouches[0].clientX-start.clientX,y=e.changedTouches[0].clientY-start.clientY
    if(Math.abs(x)>52&&Math.abs(x)>Math.abs(y)*1.5)fn(x<0?1:-1)
    start=null
  })
}
function lineCost({form,pick,custom,price,qty,subscription}){
  if(custom)return price*qty
  const bulk=packs[form][form?1:pick+2]
  if(!bulk)return price*qty
  const group=bulk.count/packs[form][pick].count
  return Math.floor(qty/group)*bulk.price*(subscription?0.9:1)+(qty%group)*price
}
function stepper(action,n,q,label,upper=false,lower=q===0){
  return `<span class="stepper"><button data-do="${action}" data-n="${n}" data-dir="-1" ${lower?'disabled':''} aria-label="${label} azalt">${icon('minus')}</button><output>${q}</output><button data-do="${action}" data-n="${n}" data-dir="1" ${upper?'disabled':''} aria-label="${label} artır">${icon('plus')}</button></span>`
}
// Only publish a label after receiving the complete approved text for this SKU.
// Key: kornet/<taste id> or tablet/<taste id>. Value: { contents, allergens }.
const productLabels={}
function ingredients(n,form=0,compact=false){
  const label=productLabels[(form?'tablet/':'kornet/')+tastes[n].id]
  if(label?.contents && label.allergens)return `<p>${label.contents}</p><p><strong>Alerjenler</strong> · ${label.allergens}</p>`
  const note=compact?'İçindekiler ve alerjen bilgileri henüz kesinleşmedi.':'Bu açıklama tadı anlatır. İçindekiler ve alerjenler için onaylı ürün etiketi bekleniyor.'
  return `<p>${form?tastes[n].bar:tastes[n].lead}</p><p>${note}</p>`
}
function show(title,body,style='drawer'){
  $('video',panel)?.pause()
  panel.className=style
  panel.innerHTML=`<div class="panel"><div class="panel-head"><h2 id="panel-title">${title}</h2>${trigger('close',0,'Kapat','iconbtn','x')}</div>${body}</div>`
  if(!panel.open)panel.showModal()
  panel.scrollTop=0
  $('.panel-head button',panel).focus({preventScroll:true})
}
panel.addEventListener('close',()=>{
  $('video',panel)?.pause()
  $('.hamburger').setAttribute('aria-expanded','false')
})
panel.addEventListener('click',e=>{if(e.target===panel)panel.close()})
function info(title,content){show(title,`<div class="prose">${content}</div>`)}
function reel(n){
  const t=tastes[n]
  show(t.person+' · '+t.mood,`<video src="media/${n}.mp4" autoplay muted loop playsinline controls poster="media/life${n}.webp" aria-label="${t.mood} · sessiz tanıtım"></video>
    <div class="reel-foot"><p>${t.name} · 6’lı kornet</p><strong>${t.code} ile %10 indirim</strong>
      <button class="cta full" data-do="creator-add" data-n="${n}">Sepete ekle · ${money(packs[0][0].price*.9)} ${icon('plus')}</button>
      <div class="row"><button class="under" data-do="creatorbox" data-n="${n}">${['Ayşe’nin','Can’ın','Duru’nun','Ece’nin'][n]} kutusunu aç</button>
      <button class="under" data-do="reel" data-n="${(n+1)%tastes.length}">Sonraki ${icon('arrow')}</button></div></div>`,'reel')
  swipe($('.panel'),dir=>reel((n+dir+tastes.length)%tastes.length))
}
function syncCart(){
  store('cart',cart);store('coupon',coupon)
  updateBag()
}
function updateBag(){
  const count=sum(cart.map(i=>i.qty))
  $('[data-count]').textContent=count
  $('.bag').setAttribute('aria-label','Sepeti aç, '+count+' ürün')
}
function flightOrigin(source){
  const card=source.closest('.purchase,.stock,.an-order,.detail')
  const images=card?card.querySelectorAll('.offer-photo img,.stockshot img:not(.switch),.an-product img,.pictures img'):
    source.id==='add-box'?document.querySelectorAll('.tk-case'):[]
  for(const image of images){
    const r=image.getBoundingClientRect()
    if(r.width && r.height && r.top+r.height/2>70 && r.top+r.height/2<innerHeight && r.left+r.width/2>0 && r.left+r.width/2<innerWidth)return image
  }
  return source
}
async function flyToBag(row,start,mobile,hero){
  const bag=$('.mast .bag'), icon=bag.querySelector('svg')||bag
  const end=icon.getBoundingClientRect()
  const x=start.left+start.width/2, y=start.top+start.height/2
  const dx=end.left+end.width/2-x, dy=end.top+end.height/2-y
  const bend=Math.min(90,innerWidth*.2,Math.abs(dy)*.24)
  const parcel=document.createElement('div')
  parcel.className='bag-flight'
  parcel.setAttribute('aria-hidden','true')
  parcel.style.cssText=`position:fixed;pointer-events:none;z-index:9999;left:${x-36}px;top:${y-48}px;width:72px;height:96px;display:grid;place-items:center;filter:drop-shadow(0 6px 6px #0003)`
  parcel.innerHTML=basketImage(row)
  if(row.custom)parcel.firstElementChild.style.cssText="width:100%;height:72px;grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-rows:minmax(0,1fr)"
  for(const img of parcel.querySelectorAll('img')){
    img.style.cssText='width:100%;height:100%;object-fit:contain;min-width:0;min-height:0'
    img.fetchPriority='high'
  }
  document.body.append(parcel)
  // Lift away from the tap, then accelerate along an arc into the bag.
  const frames=Array.from({length:41},(_,i)=>{
    const t=i/40, arc=Math.sin(Math.PI*t)
    const px=dx*t+(x>innerWidth*.5?-1:1)*bend*arc
    const py=dy*t-Math.min(82,y*.24)*arc
    const scale=(.36+.64*Math.min(1,t*5))*(1-.92*t*t*t)
    return {transform:`translate3d(${px}px,${py}px,0) rotate(${-16*Math.sin(2*Math.PI*t)}deg) scale(${scale})`,opacity:Math.min(1,t*14,(1-t)*18)}
  })
  if(!mobile){
    const edge=innerWidth-46
    const reach=Math.min(1,Math.abs(dy)/490)
    frames.forEach((frame,i)=>{
      const t=i/40, arc=Math.sin(Math.PI*t)
      // Clear the hero artwork along the right margin before turning into the bag.
      const u=hero?1-Math.pow(1-t,5):t
      const px=hero?(edge-x)*u+(dx-edge+x)*Math.pow(t,5):dx*t
      const py=dy*(hero?t*t:t)-arc*Math.min(100,Math.abs(dy)*.3)
      const size=(.78+.32*Math.sin(Math.PI*Math.min(1,t*1.7)))*(1-.92*t*t)
      frame.transform=`translate3d(${px}px,${py}px,0) perspective(480px) rotateY(${arc*24}deg) rotate(${-14*reach*Math.sin(2*Math.PI*t)}deg) scale(${size})`
    })
  }
  const flight=parcel.animate(frames,{duration:mobile?550:450,delay:mobile?150:80,fill:'both',easing:mobile?'cubic-bezier(.22,.42,.66,.2)':'cubic-bezier(.32,.08,.5,1)'})
  await flight.finished.catch(()=>{})
  parcel.remove()
  updateBag()
  bag.animate([{transform:'scale(1)'},{transform:'translateY(2px) scale(1.2)'},{transform:'scale(.96)'},{transform:'scale(1)'}],{duration:280,easing:'ease-out'})
}
let lastAddition=0
async function afterAdd(row,source){
  const ticket=++lastAddition
  const mobile=matchMedia('(max-width:760px)').matches
  const animate=source && !reduce.matches
  const origin=animate && !mobile?flightOrigin(source):source
  const start=animate && origin.getBoundingClientRect()
  if((mobile || animate) && panel.open)panel.close()
  let page=main.firstElementChild
  const goShop=!product && location.hash.split('/')[0]!=='#magaza'
  const interrupted=()=>ticket!==lastAddition || page!==main.firstElementChild || panel.open
  if(animate){
    // Persist immediately, but let the visible count land with the parcel.
    store('cart',cart);store('coupon',coupon)
    source.animate([{scale:1},{scale:.94},{scale:1}],mobile?150:80)
    if(origin!==source && origin.tagName==='IMG'){
      origin.animate([{opacity:1},{opacity:.12,offset:.2},{opacity:.12,offset:.7},{opacity:1}],530)
    }
    await flyToBag(row,start,mobile,!!source.closest('.purchase'))
    if((mobile && !goShop) || interrupted())return
    if(mobile)await new Promise(resolve=>setTimeout(resolve,150))
    if(interrupted())return
    if(mobile && goShop){
      const exit=main.animate([{opacity:1},{opacity:0}],{duration:160,easing:'ease-in',fill:'forwards'})
      await exit.finished.catch(()=>{})
      exit.cancel()
      if(interrupted())return
    }
  }else syncCart()
  if(goShop){
    const enterShop=()=>{
      if(interrupted())return
      history.replaceState({...history.state,y:scrollY},'')
      history.pushState({y:0},'','#magaza')
      route()
      page=main.firstElementChild
    }
    if(animate && !mobile && document.startViewTransition){
      document.documentElement.classList.add('cart-arrival')
      try{
        await document.startViewTransition(enterShop).finished
      }finally{
        document.documentElement.classList.remove('cart-arrival')
      }
      if(interrupted())return
    }else{
      enterShop()
      if(animate && !mobile)fade(page,[{transform:'translateY(10px)'},{transform:'none'}],220)
    }
    if(animate && mobile){
      fade($('.market'),[{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'none'}],300)
      const sku=row.form*4+row.n
      all('.market .grid > *').slice(0,4).forEach((card,i)=>{
        fade(card,[{opacity:0},{opacity:1}],240,i*38)
        if(!row.custom && card.querySelector('.take[data-n="'+sku+'"]')){
          fade(card,[{boxShadow:'0 0 0 2px #201a122e'},{boxShadow:'0 0 0 2px transparent'}],850,250)
        }
      })
    }
  }
  if(mobile)return
  showCart()
  const line=panel.querySelectorAll('.lines .line')[cart.indexOf(row)]
  if(!line)return
  if(line.getBoundingClientRect().bottom>panel.getBoundingClientRect().bottom){
    panel.scrollTop+=line.getBoundingClientRect().top-panel.getBoundingClientRect().top-$('.panel-head',panel).offsetHeight-12
  }
  if(animate){
    line.querySelector('.itempic').animate([{scale:.9},{scale:1.04},{scale:1}],{duration:370,delay:100,fill:'backwards'})
    line.querySelector('output').animate([{scale:1},{scale:1.25},{scale:1}],{duration:320,delay:210})
  }
}
// Only suppress repeated desktop activations of the same item during its flight.
let lastTap
function duplicateTap(id){
  if(matchMedia('(max-width:760px)').matches)return false
  const now=performance.now()
  if(lastTap?.id===id && now-lastTap.time<530)return true
  lastTap={id,time:now}
  return false
}
function add(n,form=0,pick=0,subscription=false,qty=1,source=null,custom=null){
  const p=packs[form][pick],id=[n,form,pick,subscription,custom?.join('-')].join('.')
  if(duplicateTap(id))return
  const old=cart.find(row=>row.id===id)
  if(old)old.qty+=qty
  else cart.push({id,n,form,pick,subscription,custom:custom?.slice(),qty,price:p.price*(subscription?.9:1)})
  afterAdd(old||cart[cart.length-1],source)
}
function cartonItems(counts){
  return counts.flatMap((qty,i)=>Array(qty).fill(i))
}
function addCarton(counts,source){
  if(!koli.status(counts).valid||!sum(counts))return
  const id='koli.'+counts.join('-')
  if(duplicateTap(id))return
  const old=cart.find(row=>row.id===id)
  if(old)old.qty++
  else cart.push({id,custom:counts.slice(),price:koli.price(counts),qty:1})
  afterAdd(old||cart[cart.length-1],source)
}
function itemName(row){
  if(row.custom?.length===8){
    const {packs,tablets}=koli.status(row.custom)
    return packs&&tablets?'Karışık koli':packs?'Kornet kolisi':'Tablet kolisi'
  }
  return row.custom?(sum(row.custom)===10?'10’lu':'6’lı')+' özel kutu':tastes[row.n].name
}
function itemInfo(row){
  if(row.custom?.length===8){
    return row.custom.map((q,i)=>q?q+' × '+tastes[i%4].name+(i<4?' (6’lı kornet)':' (tablet)'):'').filter(Boolean).join(' · ')
  }
  if(row.custom)return row.custom.map((q,n)=>q?q+' × '+tastes[n].name:'').filter(Boolean).join(', ')
  return formNames[row.form]+' · '+packs[row.form][row.pick].title+(row.subscription?' · Her ay':'')
}
function totals(){
  const subtotal=sum(cart.map(lineCost))
  const discount=coupon?Math.round(subtotal*10)/100:0
  return {subtotal,discount,total:subtotal-discount}
}
function cost(){
  const {subtotal,discount,total}=totals()
  return `<div class="cost"><div class="row">Ara toplam <span>${money(subtotal)}</span></div>
    ${coupon?`<div class="row">${coupon} · %10 indirim <span>−${money(discount)}</span></div>`:''}
    <div class="row"><strong>Toplam</strong><strong>${money(total)}</strong></div></div>`
}
function orderGap(){
  return Math.max(0, Math.round((orderRules.minimumTL||0)*100)-Math.round(totals().total*100))/100
}
function minimumNotice(){
  if(!orderRules.minimumTL)return ''
  const gap=orderGap()
  return `<p class="minimum" role="status">Minimum sipariş tutarı ${money(orderRules.minimumTL)}. ${gap?'Sepetine '+money(gap)+' daha ekle.':'Minimum tutara ulaştın.'}</p>`
}
function promos(){
  return coupon?`<div class="coupon row"><strong>${icon('check')} ${coupon} uygulandı</strong><button class="under" data-do="uncode">Kaldır</button></div>`:`<form id="discount"><label for="code">İndirim veya elçi kodu</label><div class="row"><input id="code" placeholder="Örn. AYSE10" autocomplete="off" maxlength="25"><button class="cta">Uygula</button></div><span role="alert"></span></form>`
}
function basketImage(row){
  if(!row.custom)return media(row.form?'bar':row.pick%2?'ten':'pack',row.n,itemName(row))
  if(row.custom.length===8){
    return `<span class="basket-box carton-thumb">${cartonItems(row.custom).map(i=>media(i<4?'pack':'bar',i%4)).join('')}</span>`
  }
  const contents=row.custom.flatMap((qty,n)=>Array.from({length:qty},()=>media('single',n))).join('')
  return `<span class="basket-box">${contents}</span>`
}
function showCart(){
  if(!cart.length)return show('Sepetin',`<div class="empty">${icon('bag')}<h3>Sepetin boş.</h3><a href="#magaza" class="cta">Mağazaya git ${icon('arrow')}</a></div>`)
  show('Sepetin',`<div class="lines">${cart.map((r,i)=>`<article class="line">
    <a href="${r.custom?'#kutum/'+r.custom.join('-'):url(r.n,r.form)}" data-fl="${r.custom?'box':r.n}" class="itempic" aria-label="${itemName(r)}">${basketImage(r)}</a>
    <div><div class="row"><strong>${itemName(r)}</strong>${trigger('del',i,'Ürünü kaldır','iconbtn','x')}</div>
    <small>${itemInfo(r)}</small>
    ${lineCost(r)<r.price*r.qty-0.01?'<small class="saving">Toplu alım fiyatı uygulandı</small>':''}
    <div class="row">${stepper('qty',i,r.qty,itemName(r))}<b>${money(lineCost(r))}</b></div></div></article>`).join('')}</div>
    ${promos()}${cost()}${minimumNotice()}
    <button class="cta full" data-do="checkout" ${orderGap()?"disabled":""}>Ödemeye geç ${icon('arrow')}</button>
    ${location.hash.split('/')[0]==='#magaza'
      ? '<button class="under center" data-do="close">Alışverişe devam et</button>'
      : '<a class="under center" href="#magaza">Alışverişe devam et</a>'}<p class="small">Demo sepeti · Fiyatlar temsilidir.</p>`)
}
function checkout(){
  if(!cart.length||orderGap())return showCart()
  const plan=cart.some(r=>r.subscription)
  show(plan?'Abonelik onayı':'Misafir alışverişi',`<div class="checkout"><p>${plan?'Aylık gönderim için demo hesabı kullanılıyor.':'Üye olmadan devam ediyorsun.'}</p>
    <div class="sample"><strong>Örnek teslimat</strong><p>Kadıköy, İstanbul</p><strong>Ödeme simülasyonu</strong><p>Kart bilgisi alınmaz. Tahsilat, gönderim ve gerçek üyelik yapılmaz.</p></div>
    ${promos()}${cost()}${minimumNotice()}
    ${plan?'<p class="small">Elçi indirimi yalnızca bu siparişe uygulanır. Sonraki gönderimler aylık abonelik fiyatı üzerinden hesaplanır.</p>':''}
    <button class="cta full" data-do="finish" ${orderGap()?"disabled":""}>Demo siparişi tamamla ${icon('check')}</button>
    <button class="under center" data-do="cart">Sepete dön</button></div>`,'drawer checkout-mode')
}
function nextMonth(date=new Date()){
  const d=new Date(date),day=d.getDate()
  d.setDate(1);d.setMonth(d.getMonth()+1)
  d.setDate(Math.min(day,new Date(d.getFullYear(),d.getMonth()+1,0).getDate()))
  return d.toISOString()
}
function finish(){
  if(!cart.length||orderGap())return showCart()
  const fresh=cart.filter(r=>r.subscription).map(row=>({...row,next:nextMonth()}))
  plans.push(...fresh)
  store('plans',plans)
  if(coupon)store('sales',[...read('sales',[]),{coupon,total:totals().total}])
  coupon='';cart=[];syncCart()
  info('Demo tamamlandı',`<p>Ödeme alınmadı ve gerçek bir sipariş oluşturulmadı.</p>${fresh.length?'<button class="cta" data-do="account">Aboneliğimi yönet</button>':'<a class="cta" href="#magaza">Mağazaya dön</a>'}`)
}
function account(){
  store('plans',plans)
  if(!plans.length)return info('Aboneliğim','<p>Bu cihazda etkin bir demo aboneliği yok.</p><a class="cta" href="#magaza">Mağazaya git</a>')
  show('Aboneliğim',plans.map((r,i)=>`<article class="plan"><h3>${itemName(r)}</h3>
    <p>${itemInfo(r)} · ${r.qty} adet · ${money(lineCost(r))}</p>
    <p>Sonraki gönderim <strong>${new Date(r.next).toLocaleDateString('tr-TR',{dateStyle:'long'})}</strong></p>
    <label>Tadı değiştir<select data-plan="${i}">${tastes.map((t,n)=>`<option value="${n}" ${r.n===n?'selected':''}>${t.name}</option>`).join('')}</select></label>
    <div class="row"><button data-do="skip" data-n="${i}" class="under">Bir ay atla</button><button class="under" data-do="cancel" data-n="${i}">İptal et</button></div></article>`).join('')+'<p class="small">Bu örnek abonelik yalnızca bu tarayıcıda tutulur.</p>')
}
function report(){
  const sales=read('sales',[])
  const rows=tastes.map(t=>{
    const selected=sales.filter(r=>r.coupon===t.code)
    const value=sum(selected.map(r=>r.total))
    return [t.code,selected.length,value.toFixed(2),(.08*value).toFixed(2)]
  })
  rows.unshift(['Kod','Satış','Ciro (TL)','Pay (TL)'])
  const csv=encodeURIComponent('\uFEFF'+rows.map(r=>r.join(';')).join('\r\n'))
  info('Elçi satışları',`<p>Yalnızca bu tarayıcıda tamamlanan kodlu demo siparişleri. Örnek komisyon, indirim sonrası tutarın %8’i.</p>
  <table>${rows.map(r=>`<tr>${r.map(s=>`<td>${s}</td>`).join('')}</tr>`).join('')}</table>
  <a class="cta" href="data:text/csv;charset=utf-8,${csv}" download="prottie-demo.csv">CSV indir</a>`)
}
function shareBox(){
  const share=new URL(location.href)
  share.hash='kutum/'+box.join('-')
  if(!coupon)share.searchParams.delete('ref')
  if(coupon)share.searchParams.set('ref',tastes.find(t=>t.code===coupon).slug)
  show('Kutunu paylaş',`<div class="prose"><p>${itemInfo({custom:box})}</p><label>Bu demoya özel bağlantı<input readonly id="share-url"></label>
    <button class="cta full" data-do="copy">Bağlantıyı kopyala</button>
    <p class="small">Bağlantıyı açtığında kutundaki seçimler hazır olacak.</p></div>`)
  $('#share-url').value=share.href
}
const actions={
  lineup:()=>show('prottie ailesi','<img class="lineup" src="media/aile.webp" width="3200" height="1800" alt="Dört tatta prottie tablet, kornet paketi ve tekli ambalaj">','macro family'),
  close:()=>panel.close(),menu:()=>menu(),cart:showCart,checkout,finish,account,report,
  reel,creatorbox:creatorBox,
  choose:n=>{choice=n;updatePrice()},
  frequency:n=>{regular=!!n;updatePrice()},
  amount:(_,dir)=>{amount=Math.max(1,amount+dir);updatePrice()},
  add:(_,dir,source)=>add(product.n,product.form,choice,regular,amount,source),
  'creator-add':(n,dir,source)=>{coupon=tastes[n].code;add(n,0,0,false,1,source)},
  'box-add':(_,dir,source)=>addCarton(box,source),
  share:shareBox,
  copy:async()=>{const field=$('#share-url');field.select();try{await navigator.clipboard.writeText(field.value);$('[data-do="copy"]').textContent='Bağlantı kopyalandı'}catch{$('[data-do="copy"]').textContent='Kopyalamak için ⌘C veya Ctrl+C'}},
  qty:(i,dir)=>{cart[i].qty+=dir;if(cart[i].qty<=0)cart.splice(i,1);syncCart();showCart()},
  del:i=>{cart.splice(i,1);syncCart();showCart()},
  uncode:()=>{coupon='';syncCart();refreshPayment()},
  skip:i=>{plans[i].next=nextMonth(plans[i].next);account()},
  cancel:i=>info('Aboneliği iptal et',`<p>${itemName(plans[i])} için demo gönderimlerini durdurmak istiyor musun?</p><button class="cta" data-do="end" data-n="${i}">Aboneliği iptal et</button><button class="under" data-do="account">Vazgeç</button>`),
  end:i=>{plans.splice(i,1);account()},
  ingredients:n=>info(tastes[n].name,`${media('macro',n)}${ingredients(n)}<a href="${url(n)}" class="cta">Ürünü incele ${icon('arrow')}</a>`),
  faq:()=>info('Sık sorulan sorular','<h3>Üye olmam gerekir mi?</h3><p>Tek seferlik alışverişte misafir olarak devam edebilirsin. Aboneliğini yönetmek için bir hesap gerekir.</p><h3>Kutumu karıştırabilir miyim?</h3><p>6’lı kornet paketleriyle tekli tabletleri aynı koliye koyabilirsin. Kalan yeri kutunu oluştururken görebilirsin.</p><h3>Soğuk kargo gerekiyor mu?</h3><p>Hayır, yaz aylarında da özel soğuk paketleme gerekmiyor.</p>'),
  recipe:()=>info('Çıtır yoğurt kasesi',`${media('macro',1)}<p>Bir kâse süzme yoğurdun üzerine bir muz dilimle. Chocolate Cookie korneti iri parçalar hâlinde kır. Çıtır kalması için yemeden hemen önce ekle.</p><button class="cta" data-do="cookie">6’lı korneti sepete ekle</button>`),
  cookie:(_,dir,source)=>add(1,0,0,false,1,source),
  ambassador:()=>show('prottie elçisi ol',`<form id="ambassador" class="prose"><p>Başvuru önizlemesi. Bilgiler kaydedilmez veya gönderilmez.</p>
    <label>Adın<input required maxlength="70"></label><label>Sosyal medya hesabın<input required></label>
    <label>Takipçi sayın<input type="number" min="0" required></label><label>Neden prottie?<textarea required rows="3"></textarea></label>
    <button class="cta">Başvuruyu kontrol et</button><p role="status"></p></form>`)
}
function refreshPayment(){panel.classList.contains('checkout-mode')?checkout():showCart()}
document.addEventListener('submit',e=>{
  e.preventDefault()
  if(e.target.id==='ambassador')return $('#ambassador [role=status]').textContent='Tüm alanlar dolu. Demo modunda başvuru gönderilmedi.'
  const val=$('#code').value.toUpperCase().trim()
  if(!tastes.some(t=>t.code===val))return $('#discount [role=alert]').textContent='Kod geçerli değil. Demo için AYSE10 kodunu dene.'
  coupon=val;syncCart();refreshPayment()
})
document.addEventListener('change',e=>{
  if(e.target.matches('[data-plan]')){
    plans[Number(e.target.dataset.plan)].n=Number(e.target.value)
    account()
  }
})
