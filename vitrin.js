'use strict'

// Pair each cone with its matching tablet. Product links and the quick buy
// use catalogue indices, shared with the shop and the packing screen.
const pairs = [0,2,1,3].map(n=>[n,n+4])
const rotationIcon = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M13 17C6 17 2 15 2 12S6 7 12 7s10 2 10 5q0 2-4 3.5M9.5 13.5 13 17l-3.5 3.5"/></svg>'
const proteinIcon = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 13.5C11 10 14 11 15.5 13c1.4-1.1 3.7-1.7 5.5-.9l.4 7.1c-1.8-.1-3.4.4-5.4 1.2-3.2 1.2-9.5 1.4-13.2-1.3-.8-.6-.9-1.2-.7-2.2L4 6.3c.2-1.1.8-1.9 2-2.3l3.3-1.2c.8-.3 1.5.1 1.9.8l1.2 2.5c.3.8 0 1.4-.6 1.7l-1.7.9c-.6.3-1.2.2-1.7-.3l-.9-1.1M8 8.2l.5 5.3-.8 1.6"/></svg>'
function sceneMarkup(){
 return `<section class="duo" aria-labelledby="duo-heading" aria-roledescription="ürün vitrini">
 <div class="backdrop" aria-hidden="true">${pairs.map(()=>'<i></i>').join('')}</div>
 <div class="wrap duo-inner">
  <div class="duo-copy">
   <div class="duo-symbols"><span>${icon('sugar')} Şeker ilavesiz</span><span>${proteinIcon} <b data-protein></b></span></div>
   <h1 id="duo-heading">Proteini <em>tatlıya</em> <span>bağladık.</span></h1>
   <div class="duo-actions"><a class="cta pale" href="#magaza">Mağazayı keşfet ${icon('out')}</a>
   <a class="duo-open" href="#deneyim">${rotationIcon} Korneti aç</a></div>
  </div>
  <div class="duo-art">
   ${pairs.map(([a,b],i)=>`<div class="duo-pair" aria-hidden="true">
     ${pic('cone',a,'',i?'fetchpriority="low"':'fetchpriority="high"')}
     ${pic('tablet',b-4,'',i?'fetchpriority="low"':'fetchpriority="high"')}
    </div>`).join('')}
   <div class="duo-tags" role="group" aria-label="Hızlı alışveriş için ürün seç">
   ${formNames.map((name,i)=>`<button type="button" data-format="${i}"><i></i><span>${name}<strong></strong></span></button>`).join('')}
   </div>
  </div>
  <div class="duo-controls" role="group" aria-label="Tat eşleşmeleri">
    ${pairs.map(([a,b],i)=>`<button type="button" data-pair="${i}"
      aria-label="0${i+1} · ${catalogue[a].title} kornet ve ${catalogue[b].title} tablet çikolata">0${i+1}</button>`).join('')}
  </div>
  <div class="purchase"></div>
 </div></section>`
}
function bindScene(){
 const stage=$('.duo'), photos=all('.duo-pair',stage), tags=all('[data-format]',stage)
 const choices=all('[data-pair]',stage), order=$('.purchase',stage)
 let index=0, format=0, timer, paused=false, visible=true
 const cancel=()=>clearTimeout(timer)
 function schedule(){
  cancel()
  if(!paused && !reduce.matches && visible && !document.hidden)timer=setTimeout(()=>{
    const reading=stage.contains(document.activeElement)||$('.duo-controls:hover,.duo-tags button:hover',stage)
    if(!panel.open&&!reading&&!order.matches(':hover'))advance(1,false)
    else schedule()
  },3750)
 }
 function select(i){
   format=i
   tags.forEach((btn,j)=>btn.setAttribute('aria-pressed',String(format===j)))
   const sku=pairs[index][format]
   const {n,form}=catalogue[sku]
   // Protein grams per 100 g are the percentage by weight.
   const value=nutritionPer100g[(form?'tablet/':'kornet/')+tastes[n].id]?.[1]
   const percent=Number.isFinite(value)?value:20 // Geçici sunum değeri
   $('[data-protein]',stage).textContent='%'+percent.toLocaleString('tr-TR')+' Protein'
   order.innerHTML=renderOrder(sku)
   fade($('.offer-photo img',order),[{opacity:.35,transform:'translateY(5px)'},{opacity:1,transform:'none'}],185)
 }
 function advance(delta,manual=true){
   if(manual)paused=true
   index=(index+delta+pairs.length)%pairs.length
   stage.dataset.chapter=index
   photos.forEach((pair,i)=>pair.classList.toggle('shown',i===index))
   tags.forEach((btn,j)=>$('strong',btn).textContent=catalogue[pairs[index][j]].title)
   choices.forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===index)))
   select(format)
   schedule()
 }
 heroJump=advance
 tags.forEach((btn,i)=>btn.onclick=()=>{paused=true;select(i);schedule()})
 photos.forEach(pair=>all('img',pair).forEach((image,i)=>{
  image.onclick=()=>tags[i].click()
 }))
 choices.forEach((btn,i)=>btn.onclick=()=>advance(i-index))
 swipe($('.duo-art'),d=>advance(d))
 const watch=new IntersectionObserver(([e])=>{visible=e.isIntersecting && e.intersectionRatio>=.25;schedule()},{threshold:.25})
 watch.observe(stage)
 const sync=()=>document.body.classList.toggle('at-stage',stage.getBoundingClientRect().bottom>$('#header').offsetHeight)
 reduce.addEventListener('change',schedule)
 document.addEventListener('visibilitychange',schedule)
 window.addEventListener('scroll',sync,{passive:true})
 window.addEventListener('resize',sync)
 syncScreen=sync
 advance(0,false)
 return ()=>{
  watch.disconnect();cancel()
  window.removeEventListener('scroll',sync);window.removeEventListener('resize',sync)
  reduce.removeEventListener('change',schedule)
  document.removeEventListener('visibilitychange',schedule)
  syncScreen=heroJump=null
 }
}

function shelfMarkup(){
 const skus=[0,6,1,7,2,4,3,5]
 return `<section class="shelf" aria-labelledby="shelf-name">
 <div class="wrap heading"><h2 id="shelf-name">Kornetler <em>ve</em> tabletler</h2>
 <div class="shelf-controls">${frame('#magaza','Tüm ürünler')}
 <button class="circle" data-slide="-1" aria-label="Önceki paketler">${icon('back')}</button>
 <button class="circle" data-slide="1" aria-label="Sonraki paketler">${icon('arrow')}</button></div></div>
 <div class="shelf-rail" tabindex="0" aria-label="Paketleri kaydır">
 ${skus.map(sku=>card(catalogue[sku],true)).join('')}
 </div></section>`
}
function bindShelf(){
 const rail=$('.shelf-rail'), [prev,next]=all('[data-slide]')
 const sync=()=>{
  prev.disabled=rail.scrollLeft<2
  next.disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-2
 }
 const move=dir=>{
  const w=rail.children[1].offsetLeft-rail.children[0].offsetLeft
  rail.scrollBy({left:dir*w*Math.max(1,Math.floor(rail.clientWidth/w)-1),behavior:reduce.matches?'instant':'smooth'})
 }
 prev.onclick=()=>move(-1)
 next.onclick=()=>move(1)
 rail.onkeydown=e=>{
  if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}
 }
 rail.addEventListener('scroll',sync,{passive:true})
 // Native scrolling for touch and trackpads. Capture mouse drag only after
 // the pointer has moved far enough to distinguish it from a product click.
 let start=null, dragged=false
 rail.onpointerdown=e=>{
  if(e.pointerType!=='mouse'||e.button!==0||e.target.closest('button'))return
  start={x:e.clientX,left:rail.scrollLeft}
  dragged=false
 }
 rail.ondragstart=e=>e.preventDefault()
 rail.onpointermove=e=>{
  if(!start||e.pointerType!=='mouse')return
  const dx=e.clientX-start.x
  if(!dragged&&Math.abs(dx)>6){
   dragged=true
   rail.setPointerCapture(e.pointerId)
   rail.classList.add('dragging')
  }
  if(dragged)rail.scrollLeft=start.left-dx
 }
 const release=()=>{
  start=null
  rail.classList.remove('dragging')
 }
 rail.onpointerleave=()=>{if(!dragged)release()}
 rail.onpointerup=rail.onpointercancel=rail.onlostpointercapture=release
 rail.addEventListener('click',e=>{
  if(dragged&&e.detail){e.preventDefault();e.stopPropagation()}
  dragged=false
 },true)
 const reveal=new IntersectionObserver(([entry])=>{
   if(!entry.isIntersecting)return
   reveal.disconnect()
   all('.packshot img',rail).forEach((img,i)=>fade(img,[{transform:'translateX(40%) rotate(7deg)'},{transform:'none'}],680,Math.min(i,4)*70))
 })
 reveal.observe(rail)
 const resize=new ResizeObserver(sync)
 resize.observe(rail);sync()
 return ()=>{resize.disconnect();reveal.disconnect()}
}
