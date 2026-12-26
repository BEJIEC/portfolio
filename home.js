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
let togglePlayback;
function syncMotionLabel(){
 if(!motion)return;
 const labels=copy[+(lang==='en')];
 motion.ariaLabel=labels[art.hasAttribute('data-playing')?13:12];
 motionStatus.textContent=motion.hidden?labels[14]:'';
}
function motionUnavailable(){
 art.removeAttribute('data-playing');
 motion.hidden=true;
 syncMotionLabel();
}
motion?.addEventListener('click',async ()=>{
 if(!togglePlayback){
   motion.disabled=true;
   try{
     const {prepareSculpture}=await import('./sculpture.js?v=motion-opt-in');
     togglePlayback=prepareSculpture($('#knot'),art,motionUnavailable);
   }catch{
     motionUnavailable();
     return;
   }finally{
     motion.disabled=false;
   }
   if(!togglePlayback){motionUnavailable();return}
 }
 togglePlayback();
});
if(motion){
 motion.hidden=false;
 new MutationObserver(syncMotionLabel).observe(art,{attributeFilter:['data-playing']});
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
