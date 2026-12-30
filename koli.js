// Koliye sığan tablet adedi, 6'lı kornet paketi sayısına göre değişir.
// Geçici kapasite tablosu. Örn. 3 paketle en çok 5 tablet taşınır.
const koli=(()=>{
  const tabletLimits=[8,7,6,5,4,2,0]

  // counts[0..3] = 6'lı paketler, counts[4..7] = tekli tabletler (aynı tat sırası).
  const empty=()=>Array(8).fill(0)
  const total=values=>values.reduce((sum,n)=>sum+n,0)
  function status(counts){
    const invalid={valid:false,full:false,packs:0,tablets:0,freePacks:0,freeTablets:0}
    if(!Array.isArray(counts)||counts.length!==8||!counts.every(n=>Number.isSafeInteger(n)&&n>=0))return invalid
    const packs=total(counts.slice(0,4)),tablets=total(counts.slice(4))
    if(packs>=tabletLimits.length||tablets>tabletLimits[packs])return invalid
    const freePacks=tabletLimits.findLastIndex(limit=>limit>=tablets)-packs
    const freeTablets=tabletLimits[packs]-tablets
    return {valid:true,full:freePacks===0&&freeTablets===0,packs,tablets,freePacks,freeTablets}
  }
  function price(counts){
    const state=status(counts)
    return state.packs*packs[0][0].price+state.tablets*packs[1][0].price
  }
  function fill(counts,goal=3){
    const state=status(counts)
    if(!state.valid)return empty()
    const next=counts.slice()
    const target=Math.max(state.packs,Math.min(goal,state.packs+state.freePacks))
    // Complete the carton without changing products already chosen.
    for(const [offset,left] of [[0,target-state.packs],[4,tabletLimits[target]-state.tablets]]){
      for(let n=0;n<left;n++){
        const group=next.slice(offset,offset+4)
        next[offset+group.indexOf(Math.min(...group))]++
      }
    }
    return next
  }
  const preset=arg=>fill(empty(),String(arg)==='6'?tabletLimits.length-1:String(arg)==='8'?0:3)
  return {empty,status,price,preset,fill}
})()
