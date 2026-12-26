(()=>{
const $=s=>document.querySelector(s),{works,href}=window.gallery;
const copy=[
  [
    "Владислав",
    "Роботи",
    "Про мене",
    "Портфоліо",
    "Я Владислав, фронтенд-розробник із 8 роками досвіду. Працюю з React і TypeScript. Розробляю вебзастосунки та інтерфейси, підключаю API й допомагаю розвивати наявні продукти.",
    "Нагору ↑",
    "На фрилансі брався за різні проєкти — від окремих доробок до запуску з нуля. Маю досвід менеджменту проєктів. Можу самостійно уточнити вимоги, розбити роботу на етапи й довести її до релізу. Активно користуюся ШІ й легко адаптую його до різних завдань.",
    "Відкритий до разових задач і довгострокової співпраці.",
    "Сітка",
    "Список",
    "Зупинити рух",
    "Закрити",
    "Відновити рух"
  ],
  [
    "Vladyslav",
    "Work",
    "About me",
    "Portfolio",
    "I'm a frontend developer with 8 years of experience. I build web applications, connect interfaces to APIs, and help improve existing products with React and TypeScript.",
    "Back to top ↑",
    "I've taken on a range of freelance projects, from targeted fixes to new builds. My project management experience helps me clarify requirements, scope milestones, and keep work moving through release. I use AI regularly and adapt it to the task at hand.",
    "I'm open to focused assignments and ongoing collaboration.",
    "Grid",
    "List",
    "Pause motion",
    "Close",
    "Resume motion"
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
const motion=$('#motion');
function motionLabel(){motion.ariaLabel=copy[+(lang==='en')][motion.getAttribute('aria-pressed')==='true'?12:10]}
new MutationObserver(motionLabel).observe(motion,{attributes:true,attributeFilter:['aria-pressed']});
function draw(){
 const i=+(lang==='en'),t=copy[i];
 document.documentElement.lang=lang;
 document.title=t[0]+' — '+t[3];
 $('meta[name="description"]').content=t[4];
 $('meta[property="og:description"]').content=t[4];
 $('meta[property="og:title"]').content=document.title;
 $('meta[property="og:site_name"]').content=t[0];
 document.querySelectorAll('[data-i]').forEach(n=>n.textContent=t[n.dataset.i]);
 $('#lang span').textContent=i?'UA':'EN';
 $('#lang').ariaLabel=i?'Українською':'English';
 $('.brand').href='index.html'+(i?'?lang=en':'');
 $('dialog button').ariaLabel=t[11];
 motionLabel();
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
