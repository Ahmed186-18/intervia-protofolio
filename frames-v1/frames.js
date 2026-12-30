const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],projects=[
['Al Thumama Villa|فيلا الثمامة','Private residence · Doha|فيلا خاصة · الدوحة','lights dusk day night','At dusk, narrow bands of light pick out the depth of the stonework. Compare the garden elevation in daylight and after dark.|تبرز الإضاءة المسائية عمق الحجر بين النوافذ. قارن واجهة الحديقة في ضوء النهار وبعد الغروب.'],
['Private Villa|فيلا خاصة','Residential interiors · Majlis & bedroom|تصميم داخلي سكني · المجلس وغرفة النوم','suite3 suite0 suite2 suite4','Curved seating gathers around a low table in the majlis. Warm timber and concealed light carry through to the bedroom.|تلتف مقاعد المجلس المنحنية حول طاولة منخفضة، وتتكرر درجات الخشب الدافئة والإضاءة المخفية في غرفة النوم.'],
['UKM|يو كي إم','Architecture & landscape|العمارة وتنسيق الموقع','garden garden2 ukm-alt','A screen of vertical fins faces the arrival court. Seen from above, paths and planting draw a second pattern around the buildings.|تطل الواجهة ذات الزعانف الرأسية على ساحة الوصول، وتظهر من الأعلى مسارات المشاة والمساحات المزروعة بين المباني.'],
['Greek Villa|الفيلا اليونانية','Residential design|تصميم سكني','greek greek2','Arched openings repeat across white walls. Blue frames and trailing plants give each level its own character.|تتكرر الفتحات المقوّسة على الجدران البيضاء، وتمنح الإطارات الزرقاء والنباتات المتدلية كل طابق طابعه الخاص.'],
['Huzoom Villa|فيلا حزوم','Private residence|فيلا خاصة','villa2 villa huzoom','A recessed entrance draws a deep line of shade between two pale stone volumes.|يرسم المدخل الغائر شريطًا من الظل بين كتلتين من الحجر الفاتح.'],
['Al Shaeb Roastery|محمصة الشعب','Retail interiors|تصميم داخلي تجاري','@project-al-shaeb','A retail interior concept for the roastery, with a focus on materials, display and the customer experience.|تصميم داخلي لمحمصة يركز على الخامات وعرض المنتجات وتجربة الزوار.'],
['InterVia Office|مكتب إنترفيا','Workplace interiors|تصميم داخلي للمكاتب','@project-intervia-office','The reception interior of our studio in Doha.|التصميم الداخلي لاستقبال مكتبنا في الدوحة.'],
['ITECH Store|متجر آي تك','Retail · Interior concept|تصميم داخلي لمتجر','@project-itech-store','A minimal retail concept for a technology store.|تصميم داخلي بأسلوب بسيط لمتجر تقنيات.']];
let ar=0,n=0,split=false;const t=s=>s.split('|')[ar],img=f=>f.startsWith('@')?'assets/'+f.slice(1)+'.webp':'frames-v1/'+f+'.webp',num=i=>String(i+1).padStart(2,'0'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function show(i,change=true){n=(i+projects.length)%projects.length;let p=projects[n];if(change){let photo=new Image();photo.src=img(p[2].split(' ')[0]);photo.className='in';photo.alt=t(p[0]);$('#scene').append(photo);setTimeout(()=>{while(photo.previousElementSibling)photo.previousElementSibling.remove()},1050);if(!reduce)$('.info').animate([{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],700)}
$('h1').textContent=t(p[0]);$('#category').textContent=t(p[1]);$('#current').textContent=num(n);$('#total').textContent=String(projects.length).padStart(2,'0');all('#steps button').forEach((b,j)=>b.classList.toggle('on',j===n))}
function openProject(i){let p=projects[i];$('#title').textContent=t(p[0]);$('#kind').textContent=t(p[1]);$('#note').textContent=t(p[3]);$('#angles').replaceChildren();p[2].split(' ').forEach((f,j)=>{let b=document.createElement('button');b.innerHTML='<img src="'+img(f)+'" alt="'+t('View |لقطة ')+(j+1)+'">';b.onclick=()=>{$('#photo img').src=img(f);$('#photo img').alt=t(p[0]);all('#angles button').forEach(x=>x.classList.toggle('on',x===b))};$('#angles').append(b);if(!j)b.click()});$('#viewer').showModal();$('#viewer').scrollTop=0}
function translate(){document.documentElement.lang=ar?'ar':'en';document.documentElement.dir=ar?'rtl':'ltr';$('#lang').textContent=ar?'EN':'عربي';all('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));$('#steps').replaceChildren();projects.forEach((p,i)=>{let b=document.createElement('button');b.ariaLabel=t(p[0]);b.onclick=()=>show(i);$('#steps').append(b);});paint();show(n,false);
$('#services').innerHTML=[['Architecture|التصميم المعماري','We develop building concepts, floor plans and façades around the way people use a site.|نطوّر فكرة المبنى ومساقطه وواجهاته وفق حركة المستخدمين واحتياجاتهم.'],['Interiors & fit-out|التصميم الداخلي والتشطيب','We coordinate room layouts, finishes, lighting and joinery details.|ننسق توزيع الفراغات والتشطيبات والإضاءة وتفاصيل النجارة.'],['Engineering & BIM|الهندسة ونمذجة معلومات البناء','We coordinate structural and building services drawings with architectural models.|ننسق المخططات الإنشائية والكهروميكانيكية مع النماذج المعمارية.']].map(p=>'<details><summary>'+t(p[0])+'</summary><p>'+t(p[1])+'</p></details>').join('')}
$('#lang').onclick=()=>{ar=1-ar;translate()};$('#next').onclick=()=>show(n+1);$('#prev').onclick=()=>show(n-1);$('#enter').onclick=()=>openProject(n);$('#menu').onclick=()=>$('#drawer').showModal();all('dialog .close,#drawer a').forEach(b=>b.onclick=()=>b.closest('dialog').close());
let selected=1,kind=0,listing=false,visible=[],timer,scrollTimer
const rail=$('#folio'),mobile=matchMedia('(max-width:760px)')
function highlight(i,move=true){
 selected=i
 for(const b of rail.children)b.classList.toggle('chosen',Number(b.dataset.project)===i)
 $('#position').textContent=num(visible.indexOf(i))+' / '+String(visible.length).padStart(2,'0')
 if(move&&mobile.matches&&!listing){
 const x=rail.children[visible.indexOf(i)]
 rail.scrollTo({left:x.offsetLeft-(rail.clientWidth-x.offsetWidth)/2,behavior:reduce?'instant':'smooth'})
 }
}
function paint(){
 clearTimeout(timer);clearTimeout(scrollTimer)
 visible=[1,0,2,5,3,6,4,7].filter(i=>!kind||([1,5,6,7].includes(i)?2:1)===kind)
 if(!visible.includes(selected))selected=visible[0]
 rail.replaceChildren();rail.classList.toggle('catalog',listing)
 $('#browse').hidden=listing
 all('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.filter)===kind))
 $('#rows').setAttribute('aria-pressed',listing);$('#strip').setAttribute('aria-pressed',!listing)
 visible.forEach(i=>{
 const b=document.createElement('button'),p=projects[i]
 b.dataset.project=i;b.ariaLabel=t(p[0])+' · '+t(p[1])
 b.innerHTML='<img loading="lazy" alt="" src="'+img(p[2].split(' ')[0])+'"><span><strong>'+t(p[0])+'</strong><small>'+t(p[1])+'</small></span><i>↗︎</i>'
 b.onpointerenter=e=>{if(e.pointerType==='mouse'&&!listing&&!mobile.matches){clearTimeout(timer);timer=setTimeout(()=>highlight(i),135)}}
 b.onpointerleave=()=>clearTimeout(timer)
 b.onfocus=()=>{if(b.matches(':focus-visible')&&!listing)highlight(i)}
 b.onclick=()=>{clearTimeout(timer);if(!listing&&!mobile.matches&&selected!==i)highlight(i);else openProject(i)}
 rail.append(b)
 })
 highlight(selected)
 if(!reduce)rail.animate([{opacity:.38,transform:'translateY(9px)'},{opacity:1,transform:'none'}],350)
}
function step(k){highlight(visible[(visible.indexOf(selected)+k+visible.length)%visible.length])}
$('#backWork').onclick=()=>step(-1);$('#forwardWork').onclick=()=>step(1)
rail.onscroll=()=>{clearTimeout(scrollTimer);if(mobile.matches&&!listing)scrollTimer=setTimeout(()=>{let d=Infinity,index=selected;for(let b of rail.children){const delta=Math.abs(b.offsetLeft+b.clientWidth/2-rail.scrollLeft-rail.clientWidth/2);if(delta<d){d=delta;index=+b.dataset.project}}highlight(index,false)},100)}
all('[data-filter]').forEach(b=>b.onclick=()=>{kind=+b.dataset.filter;paint()})
$('#rows').onclick=()=>{listing=true;paint()};$('#strip').onclick=()=>{listing=false;paint()}
mobile.onchange=()=>paint()
let touch
$('#photo').ontouchstart=e=>touch=e.touches[0].clientX
function angle(d){const a=all('#angles button');a[(a.indexOf($('#angles .on'))+d+a.length)%a.length].click()}
$('#photo').ontouchend=e=>{let dx=e.changedTouches[0].clientX-touch;if(Math.abs(dx)>50)angle((dx<0?1:-1)*(ar?-1:1))}
$('#viewer').onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft')angle((e.key==='ArrowRight'?1:-1)*(ar?-1:1))}
addEventListener('keydown',e=>{if(!document.querySelector('dialog[open]')&&scrollY<innerHeight*.65&&['ArrowRight','ArrowLeft'].includes(e.key))show(n+(e.key==='ArrowRight'?1:-1))});let start;$('#screen').ontouchstart=e=>start=e.touches[0];$('#screen').ontouchend=e=>{let q=e.changedTouches[0],dx=q.clientX-start.clientX;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(q.clientY-start.clientY))show(n+(dx<0?1:-1))};

translate();
addEventListener('scroll',()=>{if(!reduce&&scrollY<=innerHeight)$('#scene').style.setProperty('--y',scrollY*.18+'px')},{passive:true});
const observeVilla=new IntersectionObserver(entries=>{if(entries[0].isIntersecting){observeVilla.disconnect();import('./villa.js').catch(()=>$('#study').classList.add('unavailable'))}},{rootMargin:'650px'});
observeVilla.observe($('#study'));
