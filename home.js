(()=>{
const $=s=>document.querySelector(s),{works,href}=window.gallery;
const copy=[
['Кадролад','Роботи','Про нас','Портфоліо','Створюємо сайти й Telegram-ботів, автоматизуємо звіти в Excel і Google Sheets. Монтуємо короткі відео для соцмереж.','Нагору ↑','Ми в Кадроладі поєднуємо розробку, автоматизацію й монтаж. Наприклад, для запуску курсу можемо змонтувати коротке відео, зробити сторінку запису й зібрати заявки в одній таблиці.','Беремося й за окремі завдання. Якщо звіт забирає пів ранку, допоможемо автоматизувати його в Excel або Google Sheets.','Сітка','Список','Зупинити рух','Закрити','Відновити рух'],
['Kadrolad','Work','About us','Portfolio','We build websites and Telegram bots, automate reports in Excel and Google Sheets, and edit short videos for social media.','Back to top ↑','At Kadrolad, we bring development, automation and video editing together. For a course launch, we can edit a short trailer, build a sign-up page and collect registrations in one spreadsheet.','We also take on individual tasks. If a report takes up half your morning, we can help automate it in Excel or Google Sheets.','Grid','List','Pause motion','Close','Resume motion']];
const filters={all:['Усі','All'],web:['Сайти','Websites'],bots:['Боти','Bots'],data:['Таблиці й CRM','Sheets & CRM'],video:['Відео','Video']};
const params=new URLSearchParams(location.search);
let lang=params.get('lang')==='en'?'en':'uk',layout=params.get('layout')==='list'?'list':'grid';
let group=Object.hasOwn(filters,params.get('group'))?params.get('group'):'all';
const old={'#coast':'coast','#excel':'sales','#interactive':'catalog','#reels':'coast'};
let target=old[location.hash]||location.hash.slice(6);
if(old[location.hash])group=location.hash==='#interactive'?'all':works.find(w=>w.id===target)?.group||'all';
const arrow='<svg class="arrow" viewBox="0 0 24 24"><path d="M5 19 19 5M5 5h14v14"/></svg>';
function cover(w){
 if(w.id==='catalog')return '<img src="catalog-colombia.svg" alt=""><img src="catalog-brazil.svg" alt="">';
 if(w.id==='misto')return '<i><img src="misto.png" alt=""></i>';
 return '<img '+(w.id==='coast'?'':'loading="lazy" ')+'src="'+w.cover+'" alt="">'+(w.duration?'<b class="play"></b><small>'+w.duration+'</small>':'');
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
