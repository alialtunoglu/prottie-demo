/* The store tracks counts, while the box also remembers each physical compartment. */
;(()=>{
  let root, slots=[], closed=false, purchase=0, intro=false, draft=null, changed=0
  let exchange=null, trim=null
  const within=s=>$(s,root)
  const price=()=>packs[0][capacity===6?0:1].price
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
              <div class="tk-front">PROTEİNLİ &nbsp; KORNET</div>
              <div class="tk-side"></div>
              <div class="tk-insert" role="group" aria-label="Kutudaki kornetler"></div>
              <button type="button" class="tk-lid">
                <span class="tk-outside">${logo('Kornet seçkisi')}</span>
                <span class="tk-inside">${logo('Proteinli kornet')}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
      <button class="tk-seal" type="button"></button>
      <span class="tk-tip"></span>
    </div>`
  const row=(t,n)=>`<button type="button" class="tk-flavour" data-n="${n}">
    <span class="tk-food">${pic('single',n)}</span>
    <span class="tk-name">${t.name}<output hidden aria-hidden="true"></output></span>
    <span class="tk-action"></span>
  </button>`
  const size=(n,i)=>{
    const perPiece=money(packs[0][i].price/n)
    return `<button type="button" data-do="size" data-n="${n}">
      <span>${i?'10’lu':'6’lı'} kutu</span>
      <small>${perPiece} / adet</small>
    </button>`
  }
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
    if(/^\d{1,2}(-\d{1,2}){3}$/.test(arg)){
      const c=arg.split('-').map(Number)
      if([6,10].includes(sum(c)))return c
    }
    const ten=arg==='10'
    if(page==='karma')return ten?[4,3,3,0]:[2,2,2,0]
    return ten?[3,3,2,2]:[2,2,1,1]
  }

  builder=function(page,arg){
    const custom=page==='kutum'&&!arg
    if(custom&&draft){
      box=draft.box.slice()
      capacity=draft.capacity
      slots=draft.slots.slice()
    }else{
      const blank=page==='kutum'&&(custom||arg==='6'||arg==='10')
      box=blank?[0,0,0,0]:countsAt(page,arg)
      capacity=blank?(arg==='10'?10:6):sum(box)
      slots=[]
    }
    const named=tastes.findIndex((t,n)=>coupon===t.code&&mixes[n]===arg)
    const title=named>=0?orderNames[named]+' kutusu':page==='karma'?'Karma kutu':'Kutunu oluştur'
    main.innerHTML=`<section class="tk" aria-label="Kornet kutun">
      ${plate()}
      <div class="tk-config">
        <div>
          <h1>${title}</h1>
          <p class="tk-lead" role="status" aria-atomic="true"></p>
          <div class="tk-sizes" role="group" aria-label="Kutu boyu">${[6,10].map(size).join('')}</div>
          <div class="tk-list" role="group" aria-label="Tat seçimi">${tastes.map(row).join('')}</div>
          <p class="tk-offer" hidden></p>
        </div>
        <div class="tk-bottom">
          <div class="tk-tools"><span class="tk-count" role="status" aria-atomic="true"></span>
            <button data-do="reset">${resetIcon}Sıfırla</button>
            <button id="share" data-do="share">${shareIcon}Paylaş</button>
          </div>
          <button class="cta" id="fill" data-do="fill"></button>
          <button class="cta" id="add-box" data-do="box-add"></button>
          <button class="cta" id="tk-cancel" type="button"></button>
        </div>
    </section>`
    root=$('.tk')
    purchase=0;intro=true;exchange=trim=null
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
      if(custom)draft=trim||snapshot()
      exchange=trim=null
      panel.removeEventListener('close',paintTotal)
      clearTimeout(purchase)
      clearTimeout(changed)
      purchase=0;root=null
    }
  }

  const snapshot=()=>({box:box.slice(),capacity,slots:slots.slice()})
  const flavour=n=>within(`.tk-flavour[data-n="${n}"]`)
  function hint(){
    if(trim)return '6’lı kutu için '+(sum(box)-6)+' kornet çıkar.'
    if(exchange!==null)return short[exchange]+' için hangi tadı çıkaralım?'
    return sum(box)===capacity?'Kutun hazır. Tatları değiştirebilirsin.':'Bir tat seç ya da paketi kutuya sürükle.'
  }
  function message(copy){
    clearTimeout(changed)
    within('.tk-lead').textContent=copy
    changed=setTimeout(()=>{within('.tk-lead').textContent=hint()},2200)
  }
  function abortEdit(focus){
    const target=trim?within('[data-do="size"][data-n="10"]'):flavour(exchange)
    if(trim)({box,slots,capacity}=trim)
    trim=exchange=null
    updateBox()
    if(focus)target?.focus({preventScroll:true})
  }
  function select(n,keyboard){
    if(purchase)return
    if(trim)return takeOut(slots.lastIndexOf(n),keyboard)
    if(exchange!==null){
      if(n===exchange)return abortEdit(keyboard)
      const chosen=exchange
      place(chosen,slots.lastIndexOf(n),flavour(chosen))
      if(keyboard)flavour(chosen).focus({preventScroll:true})
      return
    }
    const free=slots.indexOf(null)
    if(free>=0)return place(n,free,flavour(n))
    if(box[n]===capacity)return message('Kutuda yalnızca '+short[n]+' var.')
    // A full box requires an explicit choice of which flavour to replace.
    exchange=n
    updateBox()
    if(keyboard)flavour(box.findIndex((count,i)=>i!==n&&count>0)).focus({preventScroll:true})
  }
  function takeOut(i,keyboard,fromTray=false){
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
    if(trim&&sum(box)===6){capacity=6;trim=null}
    updateBox()
    if(!trim)message(short[n]+' çıkarıldı.')
    if(keyboard){
      const next=fromTray?within('.tk-insert button'):flavour(n)
      ;(next&&!next.disabled?next:within('.tk-flavour:not(:disabled)'))?.focus({preventScroll:true})
    }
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
      const scale=1+(b.width/a.width-1)*t+.16*arc
      return {transform:`translate3d(${x+dx*t}px,${y+dy*t-height*arc}px,0) translate(-50%,-50%) rotate(${-11*t+11*arc}deg) scale(${scale})`}
    })
    to.classList.add('tk-landing')
    const animation=flight.animate(path,{duration:425,easing:'cubic-bezier(.26,.03,.3,1)'})
    animation.onfinish=()=>flight.remove()
  }
  function place(n,i,source){
    if(purchase)return
    const fly=source&&!closed&&!reduce.matches
    seal(false)
    if(i<0)return
    const old=slots[i]
    if(old===n){message('Bu bölmede zaten '+short[n]+' var.');return}
    exchange=null
    if(old!=null)box[old]--
    box[n]++
    slots[i]=n
    updateBox()
    if(fly)sendWrapper($('img',source),within('.tk-insert').children[i])
    message(old!=null?short[old]+' yerine '+short[n]+'.':short[n]+' eklendi.')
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
      else if(trim||exchange!==null)abortEdit(true)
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
      drag.index=exact?+exact.dataset.slot:inBox?slots.indexOf(null):-1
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
        if(trim||exchange!==null||e.pointerType==='touch'&&!e.target.closest('.tk-food'))return
        drag={source,n,id:e.pointerId,x:e.clientX,y:e.clientY}
        source.setPointerCapture(e.pointerId)
      }
      source.onpointermove=move
      source.onpointercancel=source.onlostpointercapture=cancel
      source.onpointerup=e=>{
        if(!drag||e.pointerId!==drag.id)return
        if(drag.ghost)move(e)
        const {index}=drag
        cancel()
        if(index>=0)place(n,index)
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
  actions['box-add']=()=>{
    if(purchase||sum(box)!==capacity)return
    if(!root||closed||reduce.matches)return oldAdd()
    seal(true)
    const button=within('#add-box')
    button.setAttribute('aria-busy','true')
    button.innerHTML='<span>Kutun hazırlanıyor…</span>'
    purchase=setTimeout(()=>{
      purchase=0
      button.removeAttribute('aria-busy')
      paintTotal()
      oldAdd()
    },720)
  }
  const oldFill=actions.fill
  actions.fill=()=>{
    if(purchase||trim||exchange!==null)return
    const focus=within('#fill')===document.activeElement
    oldFill()
    if(focus)within('#add-box').focus({preventScroll:true})
  }
  actions.size=n=>{
    if(purchase)return
    if(trim||exchange!==null)abortEdit(false)
    if(n===capacity)return
    if(location.hash.startsWith('#karma/')&&box.join()===countsAt('karma',String(capacity)).join()){
      box=countsAt('karma',String(n))
      capacity=n
    }else if(n<sum(box)){
      // Do not discard a choice when the customer switches to a smaller tin.
      trim=snapshot()
    }else capacity=n
    updateBox()
  }

  function paintTotal(){
    const filled=sum(box), left=capacity-filled, amount=price(), editing=trim||exchange!==null
    within('.tk-count').textContent=filled+' / '+capacity+' kornet'
    const offer=within('.tk-offer')
    offer.hidden=!coupon
    offer.textContent=coupon?coupon+' ile %10 indirim.':''
    all('.tk-sizes button',root).forEach((item,i)=>{
      $('small',item).textContent=money(packs[0][i].price*(coupon?.9:1)/+item.dataset.n)+' / adet'
    })
    const total=`<span>${coupon?'<del>'+money(amount)+'</del> '+money(amount*.9):money(amount)}</span>`
    const fill=within('#fill'), add=within('#add-box'), cancel=within('#tk-cancel')
    fill.hidden=!!editing||!left
    add.hidden=!!editing||!!left
    cancel.hidden=!editing
    fill.innerHTML=`<span>${filled?'Kalan '+left+' yeri doldur':'Karışık doldur'}</span>${total}`
    add.innerHTML='<span>Sepete ekle</span>'+total
    cancel.textContent=trim?'Vazgeç ve 10’lu kutuya dön':'Değişiklikten vazgeç'
    within('#share').hidden=!!left||!!editing
    within('[data-do="reset"]').hidden=!filled||!!editing
  }
  function layOut(){
    const tray=within('.tk-insert'), prev=slots
    const pending=box.slice()
    slots=Array.from({length:capacity},(_,i)=>{
      const n=prev[i]
      if(n!=null&&pending[n]>0){pending[n]--;return n}
      return null
    })
    while(sum(pending)>0){
      const n=pending.indexOf(Math.max(...pending))
      slots[slots.indexOf(null)]=n
      pending[n]--
    }
    while(tray.children.length>capacity)tray.lastElementChild.remove()
    slots.forEach((n,i)=>{
      const current=tray.children[i]
      if(current&&current.dataset.n===String(n))return
      const slot=document.createElement(n==null?'span':'button')
      slot.dataset.slot=i
      slot.dataset.n=n
      if(n!=null){
        slot.onclick=e=>takeOut(i,!e.detail,true)
        slot.innerHTML=pic('single',n)
        slot.style.setProperty('--enter',intro?280+58*i+'ms':'0ms')
      }else slot.setAttribute("aria-hidden","true")
      if(current)current.replaceWith(slot)
      else tray.append(slot)
    })
  }
  updateBox=function(){
    if(!root)return
    if(purchase){clearTimeout(purchase);purchase=0;within('#add-box').removeAttribute('aria-busy')}
    clearTimeout(changed)
    within('.tk-lead').textContent=hint()
    const editing=trim||exchange!==null, full=sum(box)===capacity
    within('.tk-tip').textContent=exchange!==null?'Değişecek paketi seç.':sum(box)?'Çıkarmak için pakete dokun.':''
    root.classList.toggle('tk-intro',intro)
    root.classList.toggle('tk-deep',capacity===10)
    root.classList.toggle('tk-edit',!!editing)
    seal(false)
    layOut()
    all('.tk-sizes button',root).forEach(el=>el.setAttribute('aria-pressed',+el.dataset.n===(trim?6:capacity)))
    all('.tk-insert button',root).forEach(el=>{
      const n=+el.dataset.n
      el.disabled=n===exchange
      el.setAttribute('aria-label',(+el.dataset.slot+1)+'. bölme, '+titles[n]+(exchange===null?' çıkar':' yerine '+titles[exchange]+' koy'))
    })
    all('.tk-flavour',root).forEach((row,i)=>{
      const output=$('output',row), chosen=i===exchange
      const action=chosen?'Vazgeç':editing?'Çıkar':full?'Değiştir':'Ekle'
      const available=chosen||(!editing||box[i]>0)
      row.disabled=!available
      $('.tk-action',row).textContent=available?action:''
      row.classList.toggle('tk-chosen',chosen)
      row.setAttribute('aria-label',titles[i]+', kutuda '+box[i]+' adet, '+action.toLocaleLowerCase('tr'))
      if(+output.dataset.amount!==box[i])fade(output,[{opacity:.15},{opacity:1}],300)
      output.dataset.amount=box[i]
      output.value=box[i]+' adet'
      output.hidden=!box[i]
    })
    paintTotal()
    intro=false
  }
})()
