'use strict'

// Alternate formats around the dial. Reuse the SKU and ingredient copy from the product page.
const icProducts = [[0,0],[1,1],[2,0],[3,1],[1,0],[0,1],[3,0],[2,1]]
const icStep = 360 / icProducts.length
const icCount = i => String(i).padStart(2,'0')

function icerikMarkup(){
 return `<section id="icindekiler" class="ic" aria-labelledby="ic-title">
 <div class="ic-layout wrap">
  <div class="ic-wheel" role="group" aria-label="Ürün seçimi" aria-describedby="ic-help">
   <p id="ic-help" hidden>Rastgele bir ürün için Çevir'e bas. Kendin seçmek için çarkı sürükle, pakete dokun veya yön tuşlarını kullan.</p>
   <div class="ic-dial">
    <div class="ic-ring">
     ${icProducts.map(([n,form],i)=>`<button type="button" class="ic-pick" style="--angle:${i*icStep}deg"
      aria-label="${tastes[n].name} · ${formNames[form]}" aria-controls="ic-label"
      aria-pressed="${i===0}" tabindex="${i===0?0:-1}">
       ${media(form?'bar':'pack',n,'','draggable="false" loading="lazy"')}
      </button>`).join('')}
     <div class="ic-centre" aria-hidden="true">
      ${tastes.map((_,i)=>media('macro',i,'',`draggable="false" loading="lazy" class="${i?'':'ic-shown'}"`)).join('')}
     </div>
    </div>
    <button type="button" class="ic-spin" aria-label="Çevir, rastgele bir ürün seç" aria-controls="ic-label">
     <span class="ic-sign">
      Çevir
      <svg viewBox="0 0 184 96" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
       <path d="M154 13C193 21 182 48 137 69C90 91 20 99 7 75C-7 49 59 15 124 10M108 2Q116 7 124 10Q115 15 109 22"/>
      </svg>
     </span>
     <span class="ic-grip" aria-hidden="true">veya sürükle</span>
     <img class="ic-wordmark" src="media/prottie.svg" width="154" height="47" alt="" draggable="false">
    </button>
   </div>
  </div>
  <div class="ic-label">
   <div class="ic-heading">
    <h2 id="ic-title">İçindekiler</h2>
    <span class="ic-result" aria-hidden="true"></span>
   </div>
   <span class="ic-status" role="status" aria-atomic="true"></span>
   <div class="ic-index">
     <span class="ic-type">${formNames[0]} · ${packs[0][0].title}</span>
     <span aria-hidden="true"><span class="ic-number">01</span> / ${icCount(icProducts.length)}</span>
   </div>
   <div id="ic-label">
    ${icProducts.map(([n,form],i)=>`<article class="ic-copy" ${i?'inert':''}>
     <h3>${tastes[n].name}</h3>
     <div class="ic-description">${ingredients(n,form,true)}</div>
     ${nutritionTable(n,form)}
    </article>`).join('')}
   </div>
   <a class="ic-link textlink" href="${url(0,0)}">Ürünü incele</a>
  </div>
 </div>
 </section>`
}

function bindIcerik(){
 const section=$('#icindekiler'), wheel=$('.ic-wheel',section), ring=$('.ic-ring',section)
 const picks=all('.ic-pick',ring), macros=all('.ic-centre img',section), labels=all('.ic-copy',section)
 const size=picks.length, wrap=i=>((i%size)+size)%size
 const dial=$('.ic-dial',wheel), spinButton=$('.ic-spin',wheel)
 const result=$('.ic-result',section), status=$('.ic-status',section), link=$('.ic-link',section)
 const shortest=degrees=>degrees-360*Math.round(degrees/360)
 let selected=0, angle=0, drag=null, ignoreClick=false, spin=null, previewTimer

 function rotate(degrees){
  angle=degrees
  ring.style.transform=`rotate(${angle}deg)`
 }
 function endSpin(){
  if(!spin)return
  spin.cancel()
  spin=null
  section.classList.remove('ic-spinning')
  spinButton.removeAttribute('aria-disabled')
  link.inert=false
 }
 // Hover previews the label without moving the target under the pointer.
 function select(i,turn,lucky=false){
  clearTimeout(previewTimer)
  if(spin){
   const visibleAngle=currentAngle()
   endSpin()
   rotate(visibleAngle)
  }
  result.textContent=lucky?'Şansına bu çıktı':''
  // A moving ring can bring a different button under an idle pointer.
  if(turn||lucky)ignoreClick=true
  if(turn)rotate(angle+shortest(-i*icStep-angle))
  if(i!==selected){
   const [n,form]=icProducts[i]
   picks[selected].tabIndex=-1
   picks[selected].setAttribute('aria-pressed','false')
   picks[i].tabIndex=0
   picks[i].setAttribute('aria-pressed','true')
   labels[selected].inert=true
   labels[i].inert=false
   macros.forEach((img,index)=>img.classList.toggle('ic-shown',index===n))
   $('.ic-type',section).textContent=formNames[form]+' · '+packs[form][0].title
   $('.ic-number',section).textContent=icCount(i+1)
   link.href=url(n,form)
   status.textContent=(lucky?'Şansına bu çıktı. ':'')+tastes[n].name+', '+formNames[form]+', '+packs[form][0].title
   selected=i
  }
 }

 spinButton.onclick=e=>{
  if(spin||drag||(ignoreClick&&e.detail))return
  clearTimeout(previewTimer)
  wheel.classList.add('ic-used')
  // Draw from the seven other packs. Keep one label readable through the turn.
  const next=wrap(selected+1+Math.floor(Math.random()*(size-1)))
  const start=currentAngle()
  const finish=start+720+shortest(-next*icStep-start)
  section.classList.add('ic-spinning')
  rotate(finish)
  if(reduce.matches||!ring.animate){
   section.classList.remove('ic-spinning')
   select(next,false,true)
   return
  }
  result.textContent='Çark dönüyor…'
  spinButton.setAttribute('aria-disabled','true')
  link.inert=true
  const turn=spin=ring.animate([
   {transform:`rotate(${start}deg)`},{transform:`rotate(${finish}deg)`}
  ],{duration:2050+(finish-start-720)*1.4,easing:'cubic-bezier(.23,.08,.16,1)'})
  turn.onfinish=()=>{
   if(spin!==turn)return
   endSpin()
   select(next,false,true)
  }
 }

 function preview(i){
  if(i===selected||spin||drag||ring.getAnimations().length)return
  // Crossing another pack on the way to the product link shouldn't erase a draw.
  clearTimeout(previewTimer)
  if(result.textContent)previewTimer=setTimeout(()=>select(i,false),240)
  else select(i,false)
 }
 picks.forEach((button,i)=>{
  button.onpointerenter=e=>{
   if(!ignoreClick&&e.pointerType==='mouse'&&!e.buttons)preview(i)
  }
  button.onpointerleave=()=>clearTimeout(previewTimer)
  button.onclick=e=>{
   if(e.detail&&ignoreClick)return
   select(i,true)
  }
 })
 wheel.onkeydown=e=>{
  if(e.altKey||e.ctrlKey||e.metaKey)return
  const next={ArrowRight:wrap(selected+1),ArrowLeft:wrap(selected-1),Home:0,End:size-1}[e.key]
  if(next==null)return
  e.stopPropagation()
  e.preventDefault()
  select(next,true)
  picks[next].focus({preventScroll:true})
 }
 // Read the visible angle if the user grabs the ring during a previous turn.
 function currentAngle(){
  const transform=getComputedStyle(ring).transform
  if(transform==='none')return 0
  const matrix=new DOMMatrixReadOnly(transform)
  const shown=Math.atan2(matrix.b,matrix.a)*180/Math.PI
  return angle+shortest(shown-angle)
 }
 wheel.onpointerdown=e=>{
  if(drag||!e.isPrimary||e.button!==0)return
  clearTimeout(previewTimer)
  const rect=dial.getBoundingClientRect()
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,cx:rect.left+rect.width/2,
   cy:rect.top+rect.height/2,width:rect.width,active:false}
  ignoreClick=false
  // Keep ordinary taps on their original button even when capturing the pointer.
  e.target.setPointerCapture(e.pointerId)
 }
 wheel.onpointermove=e=>{
  if(!drag){
   // A release can fire pointerenter under a stationary cursor. Only preview
   // again once the mouse moves, including a move straight onto another pack.
   if(ignoreClick&&e.pointerType==='mouse'){
    ignoreClick=false
    const i=picks.indexOf(e.target.closest('.ic-pick'))
    if(i!==-1)preview(i)
   }
   return
  }
  if(drag.id!==e.pointerId)return
  const dx=e.clientX-drag.x, dy=e.clientY-drag.y
  const x=drag.x-drag.cx, y=drag.y-drag.cy
  if(!drag.active){
   if(Math.hypot(dx,dy)<6)return
   drag.active=true
   drag.start=currentAngle()
   wheel.classList.add('ic-dragging','ic-used')
   endSpin()
   result.textContent=''
   rotate(drag.start)
   // Horizontal strokes also work on the centre photo and near the sides,
   // where the radius is too short or almost parallel to a swipe.
   drag.linear=Math.abs(y)<drag.width*.15&&Math.abs(dx)>=Math.abs(dy)
  }
  if(Math.hypot(x,y)<drag.width*.14||Math.hypot(x+dx,y+dy)<drag.width*.14)drag.linear=true
  const delta=drag.linear?dx*icStep/(drag.width*.24):
   shortest((Math.atan2(y+dy,x+dx)-Math.atan2(y,x))*180/Math.PI)
  rotate(angle+delta)
  drag.x=e.clientX;drag.y=e.clientY
  const i=wrap(Math.round(-angle/icStep))
  if(i!==selected)select(i,false)
 }
 function release(e){
  if(!drag||e.pointerId!==drag.id)return
  const gesture=drag
  drag=null
  if(!gesture.active)return
  const distance=angle-gesture.start
  let step=Math.round(angle/icStep)
  // Even a short, deliberate swipe can advance one position.
  if(e.type==='pointerup'&&step===Math.round(gesture.start/icStep)&&Math.abs(distance)>icStep*.26){
   step+=Math.sign(distance)
  }
  wheel.classList.remove('ic-dragging')
  select(wrap(-step),true)
  if(wheel.contains(document.activeElement))picks[selected].focus({preventScroll:true})
 }
 wheel.onpointerup=wheel.onpointercancel=wheel.onlostpointercapture=release
 wheel.onpointerleave=()=>{if(!drag)ignoreClick=false}
}
