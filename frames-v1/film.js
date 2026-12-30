(()=>{
const v=document.querySelector('#scene video'),b=document.querySelector('#run'),t=document.querySelector('#tools input'),q=document.querySelector('#resolution select'),svg=document.querySelector('#scene svg'),section=document.querySelector('#screen')
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches,net=navigator.connection
const width=Math.max(innerWidth,v.clientHeight*16/9)*devicePixelRatio
const preferred=()=>net?.saveData||net?.downlink<5||['slow-2g','2g','3g'].includes(net?.effectiveType)?'720p':width>=2200&&!(net?.downlink<9)&&v.canPlayType('video/mp4; codecs="avc1.640033"')?'4K':'1080p'
let current,src,controller,frame,wants=!reduced&&!location.hash,position=0,ready=false
function update(){
 const p=ready?v.currentTime/((217/24)||9):position
 t.value=Math.round(p*1000)
 t.style.setProperty('--p',p*100+'%')
 b.textContent=v.ended?'↻':wants&&!ready?'…':v.paused?'▶':'Ⅱ'
 trace(p*9)
}
function loop(){update();if(!v.paused)frame=requestAnimationFrame(loop)}
function play(){wants=true;if(ready)v.play().catch(e=>{if(e.name==='NotAllowedError'){wants=false;update()}})}
function pause(){wants=false;v.pause();update()}
function seek(p){pause();position=Math.min(1,Math.max(0,p));if(ready)v.currentTime=(217/24)*position;update()}
b.onclick=()=>{if(wants)pause();else{if(v.ended)seek(0);play()}}
t.oninput=()=>seek(+t.value/1000)
v.onplaying=()=>{cancelAnimationFrame(frame);loop()}
v.onended=()=>{wants=false;update()}
v.onseeked=update
function fallback(){if(current!=='720p'){q.value='auto';load('720p')}else{wants=false;b.textContent='↻';b.onclick=()=>location.reload()}}
async function load(level){
 controller?.abort()
 const ctrl=controller=new AbortController()
 if(ready)position=v.currentTime/(217/24)
 ready=false;current=level;v.pause();update()
 if(src)URL.revokeObjectURL(src)
 v.onerror=null
 v.onloadedmetadata=()=>{ready=true;v.currentTime=position*(217/24);update();if(wants)play()}
 try{
 let url='frames-v1/lite.mp4'
 if(level!=='720p'){
 const big=level==='4K',name=big?'uhd':'full'
 const chunks=Array.from({length:big?7:5},async(_,i)=>{
 const r=await fetch('frames-v1/'+name+'.bin0'+i,{signal:ctrl.signal})
 if(!r.ok)throw Error('video')
 return r.arrayBuffer()
 })
 const all=Promise.all(chunks)
 all.catch(()=>{})
 const mime='video/mp4; codecs="avc1.6400'+(big?'33':'29')+'"'
 if(window.MediaSource?.isTypeSupported(mime)){
 const ms=new MediaSource()
 const opened=new Promise(resolve=>ms.addEventListener('sourceopen',resolve,{once:true}))
 v.onerror=fallback
 v.src=src=URL.createObjectURL(ms)
 await opened
 if(ctrl.signal.aborted)return
 ms.duration=217/24
 const buffer=ms.addSourceBuffer(mime)
 for(const chunk of chunks){
 const data=await chunk
 if(ctrl.signal.aborted)return
 await new Promise((ok,fail)=>{
 buffer.addEventListener('updateend',ok,{once:true})
 buffer.addEventListener('error',fail,{once:true})
 buffer.appendBuffer(data)
 })
 }
 if(ms.readyState==='open'&&!ctrl.signal.aborted)ms.endOfStream()
 return
 }
 const parts=await all
 if(ctrl.signal.aborted)return
 url=src=URL.createObjectURL(new Blob(parts,{type:'video/mp4'}))
 }
 v.onerror=fallback;v.src=url;v.load()
 }catch(e){if(!ctrl.signal.aborted)fallback()}
}
q.onchange=()=>{if(v.ended){position=0;ready=false;wants=true}load(q.value==='auto'?preferred():q.value)}
let prev=scrollY,origin=0,baseline=0,tracking=false
addEventListener('scroll',()=>{
 const y=scrollY,h=section.parentElement.offsetHeight-section.offsetHeight
 if(!reduced&&h>0&&y<=h&&y!==prev){
 const p=ready?v.currentTime/(217/24):position
 if(!tracking){origin=Math.min(h,prev);baseline=p;tracking=true}
 seek(y===0?0:y>origin?baseline+(1-baseline)*(y-origin)/(h-origin):baseline*y/(origin||1))
 }else if(y>h&&wants)pause()
 prev=y
},{passive:true})
for(let el of [b,t])el.addEventListener('click',()=>tracking=false)
addEventListener('resize',update)
load(preferred())
function trace(s){
 svg.style.display=s>1.55?'none':'block'
 if(s>1.55)return
 if(!svg.children.length){
   svg.innerHTML=Array.from({length:12},(_,i)=>'<path pathLength="1" stroke-width="'+(i%3?1.6:3)+'" stroke-dasharray="1 1"/>').join('')
 }
 const h=v.clientHeight,w=v.clientWidth,scale=Math.max(w/1920,h/1080)
 Object.assign(svg.style,{width:1920*scale+'px',height:1080*scale+'px',left:(w-1920*scale)/2+'px',top:(h-1080*scale)/2+'px',opacity:Math.min(1,(1.55-s)*2.5)})
 const x=535-180*Math.min(1,s/.8),y=690+24*s
 const pts=[[x,y],[x+330,y-59],[x+640,y+6],[x+990,y-55]]
 Array.from(svg.children).forEach((el,i)=>{
  const a=pts[i%4],b=pts[(i+1)%4],f=Math.min(1,Math.max(0,(s-i*.027)/.82))
  let start=i<4?[a[0],-25]:i<8?[a[0]-1000,1110]:[2100,a[1]+40]
  el.setAttribute('d','M'+start+' L'+a+' L'+b)
  el.style.strokeDashoffset=1-(1-(1-f)**2)-Math.min(1,Math.max(0,(s-.58-i*.023)/.65))
 })
}
})()
