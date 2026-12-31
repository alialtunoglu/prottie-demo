/* Products travel as sealed six-packs or as individual chocolate tablets. */
;(()=>{
  let root, slots=[], closed=false, purchase=0, intro=false, draft=null, changed=0
  let exchange=null
  const within=s=>$(s,root)
  const type=n=>n<4?'6’lı kornet paketi':'tablet çikolata'
  const label=n=>titles[n%4]+' '+type(n)
  const picture=n=>pic(n<4?'pack':'bar',n%4)
  const mark='<img src="media/prottie.svg" alt="prottie" draggable="false">'
  const logo=label=>`<span>${mark}<small>${label}</small></span>`
  const short=['Antep Fıstığı','Chocolate Cookie','Fıstık & Karamel','Yaban Mersini']
  const orderNames=['Ayşe’nin','Can’ın','Duru’nun','Ece’nin']
  const shareIcon='<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 14V2m-5 5 5-5 5 5M6 10H4v11h16V10h-2"/></svg>'
  const resetIcon='<svg viewBox="0 0 24 24" class="ico" aria-hidden="true"><path d="M3 3v6h6M3.6 8.4a9 9 0 1 1-.35 6.3"/></svg>'
  const plate=()=>`
    <div class="tk-stage">
      <div class="tk-figure">
        <div class="tk-lens">
          <div class="tk-case">
            <div class="tk-base">
              <div class="tk-shadow"></div>
              <div class="tk-front">PROTTIE</div>
              <div class="tk-side"></div>
              <div class="tk-insert" role="group" aria-label="Kolindeki ürünler"></div>
              <button type="button" class="tk-lid">
                <span class="tk-outside">${logo('Proteinli atıştırmalıklar')}</span>
                <span class="tk-inside" lang="en">${logo('Cheat but not cheating')}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
      <button class="tk-seal" type="button"></button>
      <span class="tk-tip"></span>
    </div>`
  const row=n=>`<button type="button" class="tk-flavour" data-n="${n}">
    <span class="tk-food">${picture(n)}</span>
    <span class="tk-name">${short[n%4]}</span>
    <output hidden aria-hidden="true"></output>
  </button>`
  const group=form=>`<div class="tk-group" role="group" aria-labelledby="tk-type-${form}">
    <h2 id="tk-type-${form}"><span>${form?'Tablet çikolata':'Kornet'} <small>${form?'Tekli':'6’lı paket'}</small></span>
    <span class="tk-rate">${money(packs[form][0].price)} / ${form?'adet':'paket'}</span></h2>
    <div class="tk-list">${tastes.map((_,n)=>row(form*4+n)).join('')}</div>
  </div>`
  function seal(flag){
    closed=flag
    if(flag)root.classList.remove('tk-intro')
    root.classList.toggle('tk-closed',flag)
    const text=flag?'Kapağı aç':'Kapağı kapat'
    within('.tk-seal').innerHTML=icon(flag?'up':'down')+text
    within('.tk-lid').setAttribute('aria-label',text)
    within('.tk-insert').inert=flag
  }
  function countsAt(page,arg){
    if(/^\d{1,2}(-\d{1,2}){3}((-\d{1,2}){4})?$/.test(arg)){
      const c=arg.split('-').map(Number)
      // Four-number links are the original creator presets.
      if(c.length===4&&sum(c)===6)c.push(0,0,0,0)
      if(koli.status(c).valid)return c
    }
    return page==='karma'?koli.preset(arg):koli.empty()
  }

  builder=function(page,arg){
    const custom=page==='kutum'&&!arg
    box=custom&&draft?draft.box.slice():countsAt(page,arg)
    slots=custom&&draft?draft.slots.slice():[]
    const named=tastes.findIndex((t,n)=>coupon===t.code&&mixes[n]===arg)
    const title=named>=0?orderNames[named]+' kutusu':'Kutunu oluştur'
    main.innerHTML=`<section class="tk" aria-label="Kendi kolini oluştur">
      ${plate()}
      <div class="tk-config">
        <div>
          <h1>${title}</h1>
          <p class="tk-lead">Ürüne dokun ya da koline sürükle.</p>
          ${group(0)}${group(1)}
          <p class="tk-offer" hidden></p>
        </div>
        <div class="tk-bottom">
          <div class="tk-tools">
            <span class="tk-count"></span>
            <button data-do="fill" id="fill">Karışık doldur</button>
            <button data-do="reset" aria-label="Sıfırla" title="Sıfırla">${resetIcon}</button>
            <button id="share" data-do="share" aria-label="Paylaş" title="Paylaş">${shareIcon}</button>
          </div>
          <p class="tk-room" role="status" aria-atomic="true"></p>
          <button class="cta" id="add-box" data-do="box-add"></button>
          <button class="cta" id="tk-cancel" type="button">Değişiklikten vazgeç</button>
        </div>
      </div>
    </section>`
    root=$('.tk')
    purchase=0;intro=true;exchange=null
    within('#tk-cancel').onclick=()=>abortEdit(true)
    within('.tk-lid').onclick=within('.tk-seal').onclick=()=>{if(!purchase)seal(!closed)}
    const stage=within('.tk-stage')
    if(!reduce.matches){
      stage.onpointermove=e=>{
        if(e.pointerType!=='mouse'||root.classList.contains('tk-dragging'))return
        const r=stage.getBoundingClientRect()
        const dx=(e.clientX-r.left)/r.width-.5
        stage.style.setProperty('--tilt',dx*13+'deg')
        stage.style.setProperty('--glint',50+dx*61+'%')
        stage.style.setProperty('--pitch',((e.clientY-r.top)/r.height-.5)*7+'deg')
      }
      stage.onpointerleave=()=>['--tilt','--pitch','--glint'].forEach(v=>stage.style.removeProperty(v))
    }
    updateBox()
    const disposeDrag=enableDrag(stage)
    panel.addEventListener('close',paintTotal)
    stopPage=()=>{
      disposeDrag()
      if(custom)draft={box:box.slice(),slots:slots.slice()}
      exchange=null
      panel.removeEventListener('close',paintTotal)
      clearTimeout(purchase)
      clearTimeout(changed)
      purchase=0;root=null
    }
  }

  const flavour=n=>within(`.tk-flavour[data-n="${n}"]`)
  function message(copy){
    clearTimeout(changed)
    within('.tk-room').textContent=copy
    changed=setTimeout(paintTotal,2400)
  }
  function abortEdit(focus){
    const target=flavour(exchange)
    exchange=null
    updateBox()
    if(focus)target?.focus({preventScroll:true})
  }
  function fits(n,i){
    const proposed=box.slice(),old=slots[i]
    if(old!=null)proposed[old]--
    proposed[n]++
    return koli.status(proposed).valid
  }
  function select(n,keyboard){
    if(purchase)return
    if(exchange!==null){
      if(n===exchange)return abortEdit(keyboard)
      return takeOut(slots.lastIndexOf(n),keyboard)
    }
    const free=slots.indexOf(null)
    if(free>=0&&fits(n,free))return place(n,free,flavour(n))
    // No item is silently discarded at capacity. Ask which item to swap.
    const target=slots.findIndex((k,i)=>k!=null&&k!==n&&fits(n,i))
    if(target<0)return message(box[n]===sum(box)?'Kolinde yalnızca bu ürün var.':'Bu paket için önce kolinden ürün çıkar.')
    exchange=n
    updateBox()
    if(keyboard)within('.tk-insert').children[target].focus({preventScroll:true})
  }
  function takeOut(i,keyboard){
    if(i<0||purchase)return
    const n=slots[i]
    if(n==null)return
    if(exchange!==null){
      const chosen=exchange
      place(chosen,i,flavour(chosen))
      if(keyboard)flavour(chosen).focus({preventScroll:true})
      return
    }
    slots[i]=null;box[n]--
    updateBox()
    if(keyboard)(within('.tk-insert button')||flavour(n)).focus({preventScroll:true})
  }
  function place(n,i,source){
    if(purchase||i<0||!fits(n,i))return
    const old=slots[i]
    if(old===n)return
    const fly=source&&!closed&&!reduce.matches
    exchange=null
    if(old!=null)box[old]--
    box[n]++
    slots[i]=n
    updateBox()
    if(fly)sendWrapper($('img',source),within('.tk-insert').children[slots[i]===n?i:slots.lastIndexOf(n)])
  }
  function sendWrapper(from,to){
    // Fly a copy along an arc. The real wrapper takes over at the bottom.
    const a=from.getBoundingClientRect(), b=to.getBoundingClientRect()
    if(b.top<$('#header').offsetHeight||b.bottom>innerHeight||a.top>innerHeight)return
    const x=a.left+a.width*.5,y=a.top+a.height*.5
    const dx=b.left+b.width*.5-x,dy=b.top+b.height*.5-y
    const height=Math.min(122,Math.hypot(dx,dy)*.22,Math.min(y,y+dy)*.4)
    const flight=from.cloneNode()
    flight.className='tk-floating'
    flight.style.width=a.width+'px'
    flight.setAttribute('aria-hidden','true')
    root.append(flight)
    const path=Array.from({length:19},(_,k)=>{
      const t=k/18,arc=4*t*(1-t)
      const scale=1+(Math.min(b.width/a.width,b.height/a.height)-1)*t+.16*arc
      return {transform:`translate3d(${x+dx*t}px,${y+dy*t-height*arc}px,0) translate(-50%,-50%) rotate(${-7*t+11*arc}deg) scale(${scale})`}
    })
    to.classList.add('tk-landing')
    const animation=flight.animate(path,{duration:425,easing:'cubic-bezier(.26,.03,.3,1)'})
    animation.onfinish=()=>flight.remove()
  }
  function enableDrag(stage){
    let drag, skip=false
    const tray=within('.tk-insert')
    function cancel(){
      if(!drag)return
      const {ghost,source,target,id}=drag
      drag=null
      ghost?.remove()
      target?.removeAttribute('data-drop')
      root.classList.remove('tk-dragging')
      source.classList.remove('tk-lifted')
      if(source.hasPointerCapture(id))source.releasePointerCapture(id)
    }
    function escape(e){
      if(e.key!=='Escape'||panel.open)return
      if(drag)cancel()
      else if(exchange!==null)abortEdit(true)
    }
    function move(e){
      if(!drag||drag.id!==e.pointerId)return
      const {clientX:x,clientY:y}=e
      if(!drag.ghost){
        if(Math.hypot(x-drag.x,y-drag.y)<7)return
        skip=true
        if(closed)seal(false)
        const ghost=$('img',drag.source).cloneNode()
        ghost.className='tk-floating'
        ghost.setAttribute('aria-hidden','true')
        drag.ghost=ghost
        drag.source.classList.add('tk-lifted')
        root.classList.add('tk-dragging')
        root.append(ghost)
        // If the list was scrolled on a short phone, bring the tray back into reach.
        const top=stage.getBoundingClientRect().top
        const nav=$('#header').offsetHeight
        if(top< -stage.offsetHeight*.14)scrollBy({top:top-nav,behavior:'instant'})
      }
      const shift=e.pointerType==='touch'?37:8
      drag.ghost.style.transform=`translate3d(${x}px,${y-shift}px,0) translate(-50%,-50%) rotate(-9deg)`
      const hit=document.elementFromPoint(x,y)
      const exact=hit?.closest('[data-slot]')
      const inBox=hit?.closest('.tk-stage')&&!hit.closest('.tk-seal')
      const free=slots.indexOf(null)
      const overSlot=exact&&(slots[+exact.dataset.slot]==null||free<0)
      drag.index=inBox?(overSlot?+exact.dataset.slot:free):-1
      if(drag.index>=0&&!fits(drag.n,drag.index))drag.index=-1
      drag.inBox=inBox
      const target=tray.children[drag.index]
      if(target===drag.target)return
      drag.target?.removeAttribute('data-drop')
      target?.setAttribute('data-drop','')
      drag.target=target
    }
    all('.tk-flavour',root).forEach((source,n)=>{
      source.oncontextmenu=e=>{if(e.target.closest('.tk-food'))e.preventDefault()}
      source.onpointerdown=e=>{
        if(drag||purchase||!e.isPrimary||e.button!==0)return
        skip=false
        // Only the wrapper captures touch gestures. Labels and actions allow page scroll.
        if(exchange!==null||e.pointerType==='touch'&&!e.target.closest('.tk-food'))return
        drag={source,n,id:e.pointerId,x:e.clientX,y:e.clientY}
        source.setPointerCapture(e.pointerId)
      }
      source.onpointermove=move
      source.onpointercancel=source.onlostpointercapture=cancel
      source.onpointerup=e=>{
        if(!drag||e.pointerId!==drag.id)return
        if(drag.ghost)move(e)
        const {index,inBox}=drag
        cancel()
        if(index>=0)place(n,index)
        else if(inBox)select(n,false)
      }
      source.onclick=e=>{if(!skip||!e.detail)select(n,!e.detail)}
    })
    window.addEventListener('keydown',escape)
    window.addEventListener('blur',cancel)
    return ()=>{
      cancel()
      window.removeEventListener('keydown',escape)
      window.removeEventListener('blur',cancel)
    }
  }

  const oldAdd=actions['box-add']
  actions['box-add']=(...args)=>{
    if(purchase||!sum(box)||!koli.status(box).valid||exchange!==null)return
    if(!root||closed||reduce.matches)return oldAdd(...args)
    seal(true)
    const button=within('#add-box')
    button.setAttribute('aria-busy','true')
    button.innerHTML='<span>Kutun hazırlanıyor…</span>'
    purchase=setTimeout(()=>{
      purchase=0
      button.removeAttribute('aria-busy')
      paintTotal()
      oldAdd(...args)
    },720)
  }
  actions.fill=()=>{
    if(purchase||exchange!==null)return
    const focus=within('#fill')===document.activeElement
    box=koli.fill(box)
    updateBox()
    if(focus)within('#add-box').focus({preventScroll:true})
  }
  actions.reset=()=>{
    if(purchase)return
    box=koli.empty()
    exchange=null
    updateBox()
  }
  function paintTotal(){
    if(!root)return
    const {packs,tablets,freePacks,freeTablets,full}=koli.status(box)
    const amount=koli.price(box), editing=exchange!==null, empty=!sum(box)
    const available=[freePacks&&freePacks+' paket',freeTablets&&freeTablets+' tablet'].filter(Boolean).join(' veya ')
    const room=within('.tk-room')
    room.textContent=editing?'Kolinden değiştirmek istediğin ürünü seç.':
      full?'Kolin tamamlandı.':empty?available+' sığar. İkisini karıştırabilirsin.':
      available+' daha sığar.'
    within('.tk-count').textContent=packs+' paket + '+tablets+' tablet'
    const offer=within('.tk-offer')
    offer.hidden=!coupon
    offer.textContent=coupon?coupon+' ile %10 indirim.':''
    const total=`<span>${coupon&&amount?'<del>'+money(amount)+'</del> '+money(amount*.9):money(amount)}</span>`
    const fill=within('#fill'), add=within('#add-box')
    fill.hidden=editing||full
    fill.textContent=empty?'Karışık doldur':'Kalanı doldur'
    add.hidden=editing
    add.disabled=empty
    if(!purchase)add.innerHTML='<span>Sepete ekle</span>'+total
    within('#tk-cancel').hidden=!editing
    within('#share').hidden=empty||editing
    within('[data-do="reset"]').hidden=empty||editing
    root.classList.toggle('tk-full',full&&!editing)
  }
  function layOut(){
    const tray=within('.tk-insert'), prev=slots
    const {packs,tablets,freePacks,freeTablets}=koli.status(box)
    // Fold out the dividers for the slimmer tablet boxes when a mix is selected.
    const size=sum(box)+(packs&&!tablets?freePacks:Math.max(freeTablets,freePacks))
    const pending=box.slice()
    slots=Array.from({length:size},(_,i)=>{
      const n=prev[i]
      if(n!=null&&pending[n]>0){pending[n]--;return n}
      return null
    })
    while(sum(pending)>0){
      const n=pending.indexOf(Math.max(...pending))
      slots[slots.indexOf(null)]=n
      pending[n]--
    }
    tray.style.setProperty('--columns',Math.ceil(size/2))
    tray.classList.toggle('tk-odd',size%2!==0)
    while(tray.children.length>size)tray.lastElementChild.remove()
    slots.forEach((n,i)=>{
      const current=tray.children[i]
      if(current&&current.dataset.n===String(n))return
      const slot=document.createElement(n==null?'span':'button')
      slot.dataset.slot=i
      slot.dataset.n=n
      if(n!=null){
        slot.onclick=e=>takeOut(i,!e.detail)
        slot.innerHTML=picture(n)
        slot.style.setProperty('--enter',intro?280+58*i+'ms':'0ms')
      }else slot.setAttribute('aria-hidden','true')
      if(current)current.replaceWith(slot)
      else tray.append(slot)
    })
  }
  updateBox=function(){
    if(!root)return
    clearTimeout(changed)
    const editing=exchange!==null, full=koli.status(box).full
    within('.tk-tip').textContent=editing?'Değişecek ürünü seç.':sum(box)?'Çıkarmak için ürüne dokun.':''
    root.classList.toggle('tk-intro',intro)
    root.classList.toggle('tk-edit',editing)
    seal(false)
    layOut()
    all('.tk-insert button',root).forEach(el=>{
      const n=+el.dataset.n
      el.disabled=editing&&(n===exchange||!fits(exchange,+el.dataset.slot))
      el.setAttribute('aria-label',(+el.dataset.slot+1)+'. bölme, '+label(n)+(editing?' yerine '+label(exchange)+' koy':' çıkar'))
    })
    all('.tk-flavour',root).forEach((row,i)=>{
      const output=$('output',row), chosen=i===exchange
      const action=chosen?'Vazgeç':editing?'Çıkar':full||!fits(i,-1)?'Değiştir':'Ekle'
      row.disabled=editing&&!chosen&&(!box[i]||!fits(exchange,slots.indexOf(i)))
      row.classList.toggle('tk-chosen',chosen)
      row.setAttribute('aria-label',label(i)+', kolide '+box[i]+' adet, '+action.toLocaleLowerCase('tr'))
      if(+output.dataset.amount!==box[i])fade(output,[{opacity:.15},{opacity:1}],300)
      output.dataset.amount=box[i]
      output.value=box[i]
      output.hidden=!box[i]
    })
    paintTotal()
    intro=false
  }
})()
