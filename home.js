(()=>{
const $=s=>document.querySelector(s),{works,href}=window.gallery;
const copy=[
  [
    "Владислав",
    "Роботи",
    "Про мене",
    "Портфоліо",
    "Я фронтенд-розробник із 8 роками досвіду. Працюю з React і TypeScript. Відкритий до разових задач і тривалої співпраці.",
    "Нагору ↑",
    "На фрилансі веду проєкти від уточнення вимог до релізу. Використовую ШІ для повсякденних задач.",
    "Беру відповідальність за результат і доводжу погоджене до кінця. Свої помилки виправляю за власний рахунок.",
    "Сітка",
    "Список",
    "Закрити",
    "Обговорити проєкт",
    "Запустити 3D-анімацію",
    "Призупинити 3D-анімацію",
    "3D-анімація недоступна"
  ],
  [
    "Vladyslav",
    "Work",
    "About me",
    "Portfolio",
    "I’m a frontend developer with 8 years of experience. I work with React and TypeScript, from one-off fixes to ongoing projects.",
    "Back to top ↑",
    "I manage freelance projects from the first brief through release and use AI in my daily work.",
    "I take responsibility for delivering what we agree on and fix any mistakes I make at my own expense.",
    "Grid",
    "List",
    "Close",
    "Discuss a project",
    "Play 3D animation",
    "Pause 3D animation",
    "3D animation unavailable"
  ]
];
const filters={all:['Усі','All'],web:['Сайти','Websites'],bots:['Боти','Bots'],data:['Таблиці й CRM','Sheets & CRM']};
const params=new URLSearchParams(location.search);
let lang=params.get('lang')==='en'?'en':'uk',layout=params.get('layout')==='list'?'list':'grid';
let group=Object.hasOwn(filters,params.get('group'))?params.get('group'):'all';
const old={'#excel':'sales','#interactive':'catalog'};
let target=old[location.hash]||location.hash.slice(6);
if(old[location.hash])group=location.hash==='#interactive'?'all':works.find(w=>w.id===target)?.group||'all';
const arrow='<svg class="arrow" viewBox="0 0 24 24"><path d="M5 19 19 5M5 5h14v14"/></svg>';
function cover(w){
 if(w.id==='catalog')return '<img src="catalog-colombia.svg" alt=""><img src="catalog-brazil.svg" alt="">';
 if(w.id==='misto')return '<i><img src="misto.png" alt=""></i>';
 return '<img loading="lazy" src="'+w.cover+'" alt="">';
}
const motion=$('#motion'),art=motion?.parentElement,motionStatus=$('#motion-status');
let worker,requested=false,inView=false,revision=0;
function syncMotionLabel(){
 if(!motion)return;
 const labels=copy[+(lang==='en')];
 motion.ariaLabel=labels[requested?13:12];
 motionStatus.textContent=motion.hidden?labels[14]:'';
}
if(motion){
 const canvas=$('#knot');
 const preference=matchMedia('(prefers-reduced-motion: reduce)');
 const active=()=>requested&&inView&&!document.hidden;
 function unavailable(){
   worker?.terminate();worker=null;requested=false;
   art.removeAttribute('data-playing');
   art.removeAttribute('data-requested');
   motion.hidden=true;syncMotionLabel();
 }
 const syncPlayback = (surface) => {
   if(!worker)return;
   if(!active())art.removeAttribute('data-playing');
   worker.postMessage({canvas:surface,active:active(),revision:++revision,
     width:Math.max(1,Math.min(720,Math.round(art.clientWidth*Math.min(devicePixelRatio,1.25))))},surface?[surface]:[]);
 };
 function playback(next){
   requested=next;
   art.toggleAttribute('data-requested',next);
   syncMotionLabel();
   try{
     if(!worker&&next){
       worker=new Worker('./knot-worker.js?v=1',{type:'module'});
       worker.onerror=unavailable;
       worker.onmessage=({data})=>{
         if(data.failed){unavailable();return}
         if(data.revision===revision&&active())art.setAttribute('data-playing','');
       };
       syncPlayback(canvas.transferControlToOffscreen());
     }else syncPlayback();
   }catch{unavailable()}
 }
 motion.hidden=!(window.Worker&&canvas.transferControlToOffscreen);
 motion.onclick=()=>playback(!requested);
 new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;syncPlayback()}).observe(art);
 new ResizeObserver(()=>syncPlayback()).observe(art);
 document.addEventListener('visibilitychange',()=>syncPlayback());
 preference.addEventListener('change',()=>{if(preference.matches)playback(false)});
 window.addEventListener('pagehide',()=>playback(false));
}
function draw(){
 const i=+(lang==='en'),t=copy[i];
 document.documentElement.lang=lang;
 document.title=t[0]+' — '+t[3];
 $('meta[name="description"]').content=t[4];
 $('meta[property="og:description"]').content=t[4];
 $('meta[property="og:title"]').content=document.title;
 $('meta[property="og:site_name"]').content=t[0];
 document.querySelectorAll('[data-i]').forEach(n=>n.textContent=t[n.dataset.i==='13'?11:n.dataset.i]);
 $('#lang span').textContent=i?'UA':'EN';
 $('#lang').ariaLabel=i?'Українською':'English';
 $('.brand').href='index.html'+(i?'?lang=en':'');
 $('dialog button').ariaLabel=t[10];
 syncMotionLabel();
 for(const [j,mode] of ['grid','list'].entries()){
   const button=$('#layout-'+mode);
   button.setAttribute('aria-pressed',mode===layout);button.ariaLabel=t[8+j];
   button.onclick=()=>{layout=mode;update()};
 }
 $('.filters').innerHTML=Object.entries(filters).map(([g,name])=>'<button data-group="'+g+'" aria-pressed="'+(g===group)+'">'+name[i]+'<sup>'+works.filter(w=>g==='all'||g===w.group).length+'</sup></button>').join('');
 $('#cards').className=layout;
 $('#cards').innerHTML=works.filter(w=>group==='all'||w.group===group).map(w=>`
 <a class="card" id="work-${w.id}" href="${href(w,group,lang,layout)}">
 <div class="cover ${w.id}">${cover(w)}</div>
 <div class="caption"><h2>${w.title[i]}</h2><span>${w.label[i]}</span></div>${arrow}</a>`).join('');
}
function update(){
 const q=new URLSearchParams({group,lang,layout});
 history.replaceState(null,'','?'+q);
 draw();
}
$('.filters').onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 group=b.dataset.group;update();$('[data-group="'+group+'"]').focus({preventScroll:true})
};
$('#lang').onclick=()=>{lang=lang==='uk'?'en':'uk';update()};
$('#bio').onclick=()=>$('dialog').showModal();
draw();
if(target)requestAnimationFrame(()=>document.getElementById('work-'+target)?.scrollIntoView({block:'center'}));
})();
