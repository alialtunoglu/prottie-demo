'use strict'

let portraitPosition=null

function filmMarkup(){
 const owners=['Ayşe’nin','Can’ın','Duru’nun','Ece’nin']
 const price=money(packs[0][0].price*.9)
 return `<section id="elciler" class="anlar films" aria-labelledby="an-title">
  <div class="an-head wrap">
   <h2 id="an-title">İlk <i>ısırık</i></h2>
   <div class="an-browse">
    <div class="an-line" aria-hidden="true"><span></span></div>
    <button data-axis="fan" data-step="-1" aria-controls="an-rail" aria-label="Sola kaydır">${icon('back')}</button>
    <button data-axis="fan" data-step="1" aria-controls="an-rail" aria-label="Sağa kaydır">${icon('arrow')}</button>
   </div>
  </div>
  <span class="an-status" aria-live="polite" aria-atomic="true"></span>
  <div class="an-rail" id="an-rail" role="group" aria-roledescription="döngüsel galeri" aria-label="Prottie videoları">
   ${tastes.map((t,i)=>`<article class="an-story" aria-label="${t.person} · ${t.mood}">
    <div class="an-frame">
     <button class="an-open" data-do="reel" data-n="${i}" aria-label="${t.person} · ${t.mood} videosunu büyüt">
      <video src="media/${i}.mp4" poster="media/life${i}.webp" preload="none" muted playsinline loop aria-hidden="true"></video>
      <span class="an-caption"><span class="an-name">${t.person}</span><span class="an-place">${t.mood}</span></span>
      <span class="an-expand">${icon('out')}</span>
     </button>
     <button class="an-toggle" aria-label="${t.person} videosunu oynat">${icon('play')}</button>
     <button class="an-box" data-do="creatorbox" data-n="${i}" aria-label="${owners[i]} kutusunu aç">Kutusunu aç ${icon('out')}</button>
    </div>
    <div class="an-order">
     <a class="an-product" href="${url(i)}">
      ${pic('pack',i,'','loading="lazy"')}
      <span><strong>${t.name}</strong><span class="an-price">6’lı kornet <b>${price}</b></span>
      <span class="an-code">${t.code} ile %10 indirim</span></span>
     </a>
     <button class="an-add" data-do="creator-add" data-n="${i}" aria-label="${t.name} sepete ekle"><span>Sepete ekle</span>${icon('plus')}</button>
    </div>
   </article>`).join('')}
   <article class="an-story an-join">
    <button class="an-frame" data-do="ambassador">
     <span class="an-caption"><span class="an-name">Sıra sende</span><span class="an-place">Prottie elçisi ol ${icon('arrow')}</span></span>
    </button>
   </article>
  </div>
 </section>`
}

function bindFilms(){
 const section=$('#elciler'),rail=$('.an-rail',section)
 const films=all('.an-story:not(.an-join)',rail)
 // Keep the invitation at the outer edge on first view.
 const items=films.slice()
 items.splice(items.length-1,0,$('.an-join',rail))
 const clips=films.map((el,i)=>({
  el,video:$('video',el),button:$('.an-toggle',el),paused:reduce.matches,visible:false,person:tastes[i].person
 }))
 const bar=$('.an-line span',section),status=$('.an-status',section)
 const size=items.length,wrap=n=>((n%size)+size)%size
 const start=films[Math.max(0,tastes.indexOf(linked))]
 let pos=portraitPosition??items.indexOf(start),goal=pos,active=-1
 let stopped=false,drag=null,preventClick=false,raf=0,last=0,wheelTime=-Infinity

 // A poster alone covers the opposite edge while an outer card wraps around.
 const edge=document.createElement('div')
 edge.className='an-story an-edge'
 edge.setAttribute('aria-hidden','true')
 edge.innerHTML='<div class="an-frame"></div>'
 rail.append(edge)
 bar.style.width=100/size+'%'
 // All dimensions are in card widths. Project both edges independently so the
 // gaps stay small and even when the angle changes as the user drags.
 const perspective=2.7, gap=.024
 function profile(d){
  const t=Math.min(1,d),u=Math.min(1,Math.max(0,d-1))
  const angle=36*t+10*u
  const z=.56*t+.42*u
  const r=angle*Math.PI/180
  const w=Math.cos(r)*perspective/2,s=Math.sin(r)/2
  return {angle,z,near:w/(perspective+z-s),far:w/(perspective+z+s)}
 }
 function place(el,offset){
  const side=Math.sign(offset),d=Math.abs(offset)
  const p=profile(d),f=d%1
  let x=f*(profile(f).near+profile(1-f).near+gap)
  for(let n=1;n<=d;n++)x+=profile(f+n-1).far+profile(f+n).near+gap
  el.style.transform='translateX('+side*x*100+'%) perspective(calc(var(--card) * '+perspective+')) translateZ(calc(var(--card) * '+(-p.z)+')) rotateY('+side*p.angle+'deg)'
  el.style.zIndex=String(Math.round(100-30*d))
  el.style.setProperty('--dim-film',Math.min(.37,d*.18))
 }
 function sync(){
  const current=wrap(Math.round(pos)),changed=current!==active
  active=current
  edge.hidden=Number.isInteger(pos)
  items.forEach((el,i)=>{
   const offset=wrap(i-pos+size/2)-size/2
   place(el,offset)
   if(!edge.hidden&&Math.abs(offset)>size/2-.5){
    const other=offset-Math.sign(offset)*size
    if(edge.dataset.index!==String(i)){
     const poster=$('video',el)?.poster
     edge.firstElementChild.style.backgroundImage='url("'+(poster||'media/macro2.webp')+'")'
     edge.dataset.index=i
    }
    edge.dataset.offset=other
    place(edge,other)
   }
   if(changed){
    el.classList.toggle('central',i===current)
    for(const child of el.children)child.inert=i!==current
   }
  })
  if(changed){
   bar.style.transform='translateX('+100*current+'%)'
   status.textContent=(current+1)+' / '+size+' · '+$('.an-name',items[current]).textContent
   refresh()
  }
 }
 function animate(now){
  raf=0
  const dt=Math.min(64,now-last)
  last=now
  pos+=(goal-pos)*(1-Math.exp(-dt/86))
  if(Math.abs(goal-pos)<.002||reduce.matches)pos=goal
  sync()
  if(pos!==goal)raf=requestAnimationFrame(animate)
 }
 function move(n){
  if(rail.contains(document.activeElement))$('.an-browse button[data-step="'+(n<pos?-1:1)+'"]',section).focus({preventScroll:true})
  goal=n
  if(!raf){
   last=performance.now()
   raf=requestAnimationFrame(animate)
  }
 }
 stories=dir=>move(goal+dir)
 rail.addEventListener('wheel',e=>{
  if(e.ctrlKey||Math.abs(e.deltaX)<=Math.abs(e.deltaY)||Math.abs(e.deltaX)<2)return
  e.preventDefault()
  if(e.timeStamp-wheelTime>210)stories(Math.sign(e.deltaX))
  wheelTime=e.timeStamp
 },{passive:false})
 rail.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return
  preventClick=false
  drag={x:e.clientX,y:e.clientY,start:pos,id:e.pointerId,step:items[0].offsetWidth*.82}
 }
 rail.onpointermove=e=>{
  if(!drag||drag.id!==e.pointerId)return
  const delta=drag.x-e.clientX
  if(!preventClick){
   if(Math.abs(delta)<7||Math.abs(delta)<Math.abs(e.clientY-drag.y))return
   cancelAnimationFrame(raf);raf=0
   preventClick=true
   rail.setPointerCapture(e.pointerId)
   rail.classList.add('an-drag')
  }
  pos=drag.start+delta/drag.step
  sync()
 }
 function release(e){
  if(!drag||drag.id!==e.pointerId)return
  if(preventClick){
   const dx=drag.x-e.clientX
   rail.classList.remove('an-drag')
   move(e.type==='pointerup'&&Math.abs(dx)>34&&Math.abs(dx)<drag.step?Math.round(drag.start)+Math.sign(dx):Math.round(pos))
  }
  drag=null
 }
 rail.onpointerup=rail.onpointercancel=release
 rail.ondragstart=()=>false
 rail.addEventListener('click',e=>{
  if(preventClick&&e.detail){e.preventDefault();e.stopPropagation();return}
  const el=e.target.closest('.an-story')
  if(!el||el===items[active])return
  e.preventDefault();e.stopPropagation()
  const delta=el===edge?Number(edge.dataset.offset):wrap(items.indexOf(el)-pos+size/2)-size/2
  move(Math.round(pos+delta))
 },true)
 function update(clip){
  const {video,button,person}=clip
  const playing=items[active]===clip.el&&clip.visible&&!clip.paused&&!panel.open&&!document.hidden&&!stopped
  if(playing!==clip.playing){
   clip.playing=playing
   button.innerHTML=icon(playing?'pause':'play')
   button.setAttribute('aria-label',person+' videosunu '+(playing?'duraklat':'oynat'))
  }
  if(!playing)return video.pause()
  video.muted=true
  if(video.paused)video.play().catch(error=>{
   if(stopped||error.name==='AbortError'||!clip.playing)return
   clip.paused=true
   update(clip)
  })
 }
 const refresh=()=>clips.forEach(update)
 const view=new IntersectionObserver(entries=>{
  for(const entry of entries){
   const clip=clips.find(c=>c.video===entry.target)
   clip.visible=entry.intersectionRatio>=.5
  }
  refresh()
 },{threshold:[0,.5]})
 const dialog=new MutationObserver(refresh)
 const resetMotion=()=>{clips.forEach(c=>c.paused=reduce.matches);refresh()}
 clips.forEach(clip=>{
  clip.button.onclick=()=>{
   clip.paused=!clip.paused
   update(clip)
  }
  view.observe(clip.video)
 })
 sync()
 dialog.observe(panel,{attributes:true,attributeFilter:['open']})
 reduce.addEventListener('change',resetMotion)
 document.addEventListener('visibilitychange',refresh)
 return ()=>{
  portraitPosition=active
  stopped=true
  cancelAnimationFrame(raf)
  view.disconnect()
  dialog.disconnect()
  reduce.removeEventListener('change',resetMotion)
  document.removeEventListener('visibilitychange',refresh)
  clips.forEach(({video})=>video.pause())
  stories=null
 }
}
