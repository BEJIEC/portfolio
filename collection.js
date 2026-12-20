(() => {
  const root = new URL('.', document.currentScript.src);
  const works = [];
  function add(id,group,title,label,description,cover,file,duration) {
    works.push({id,group,title,label,description,cover,file,duration});
  }
  add('catalog','web',['ЖАР','ZHAR'],['Крамниця кави','Coffee shop'],
    ['Якщо забули назву кави, спробуйте знайти її за смаком. Наприклад, введіть «фундук».','Forgot the name of a coffee? Try searching by tasting note, like “фундук” for hazelnut.'],
    'catalog-cover.png','catalog.html');
  add('coast','video',['Гори чи море?','Mountains or sea?'],['Монтаж аерозйомки','Aerial edit'],
    ['Спершу летимо вздовж гірського хребта, а за мить під нами вже розбиваються хвилі. Ми змонтували цей політ із трьох зйомок.','One moment we’re flying over a mountain ridge, the next we’re above the surf. We cut three aerial shots into a single flight.'],
    'art-coast.jpg','coast.mp4','0:15');
  add('misto','web',['Місто','Misto'],['Афіша Києва','Kyiv event guide'],
    ['Куди піти в Києві? Зібрали події в афішу, яку зручно гортати з телефона.','Looking for a night out in Kyiv? We built an event guide you can browse on your phone.'],
    'misto.png','misto.html');
  add('barber','bots',['ЗРІЗ','ZRIZ'],['Запис у барбершоп','Barbershop booking'],
    ['Запишіться до Марка в чаті. Якщо скасувати візит, це вікно знову з’явиться в розкладі.','Book a haircut with Mark in the chat. Cancel the appointment and the slot opens up again.'],
    'barber-cover.png','barber.html');
  add('sales','data',['Продажі магазину','Store sales'],['Дашборд в Excel','Excel dashboard'],
    ['Чому зріс виторг? Щоб відрізнити більшу кількість замовлень від більшого середнього чека, ми поставили ці показники поруч.','Did sales grow because more orders came in or because people spent more per order? We put both numbers side by side.'],
    'sales-cover.png','sales-Sales_Dashboard.xlsx');
  add('cleaning','web',['Ясно','Yasno'],['Калькулятор прибирання','Cleaning calculator'],
    ['Скільки коштує прибрати 65 м²? Додайте миття вікон, щоб побачити різницю в ціні.','How much does it cost to clean a 65 m² flat? Add window cleaning to see the difference.'],
    'cleaning-cover.png','cleaning.html');
  add('find-me','video',['Знайди мене за 3 секунди','Find me in 3 seconds'],['Відеозагадка','Spot the difference'],
    ['Лише одне зі ста каченят в окулярах. Даємо три секунди на пошук і ще одну спробу після перемотки.','Only one of a hundred ducks wears sunglasses. You get three seconds to find it and another chance after the rewind.'],
    'find-me.jpg','find-me.mp4','0:15');
  add('leads','data',['Вхідні заявки','Incoming leads'],['Міні-CRM','Mini CRM'],
    ['Ми позначили повторні звернення й залишили обидва записи в журналі. У другій заявці може бути уточнення.','We flagged repeat requests and kept both entries. The second one might include a correction.'],
    'leads-cover.png','leads.html');
  add('finder','bots',['Техніка в оренду','Gear rental'],['Бот для пошуку техніки','Rental search bot'],
    ['Потрібна камера у Львові? Виберіть місто й суму, яку готові витратити за добу.','Need a camera in Lviv? Choose a city and set your daily budget.'],
    'finder.png','finder.html');
  add('algarve','web',['Casa Sol','Casa Sol'],['Сайт клінінгу в Алгарве','Algarve cleaning service'],
    ['Виберіть дату й тип прибирання. З цих деталей складається повідомлення для WhatsApp.','Pick a date and a cleaning service. The page turns your choices into a message for WhatsApp.'],
    'cleaning-living-room.jpg','algarve.html');
  add('stock','data',['Запаси кав’ярень','Coffee shop inventory'],['План закупівель в Excel','Excel purchasing plan'],
    ['Десяти літрів молока в одній кав’ярні вистачить на кілька днів, в іншій — до вечора. Тому ми розділили закупівлі за точками.','Ten litres of milk can last days in one café and barely a day in another. We split the reorder plan by location.'],
    'stock-cover.png','stock-inventory-reorder.xlsx');
  add('espresso-lesson','video',['Еспресо','Espresso'],['Відеоурок','Video lesson'],
    ['Короткий урок про еспресо. Його можна дивитися без звуку.','A short espresso lesson you can follow with the sound off.'],
    'art-espresso-lesson.jpg','espresso-lesson.mp4','0:16');
  add('match','data',['Звірка каталогів','Catalog comparison'],['Порівняння CSV і JSON','Compare CSV and JSON'],
    ['Зіставте два прайси за моделлю й обсягом. Збіги та спірні позиції можна зберегти окремо.','Match two price lists by model and capacity. Save matched items and rows that need review separately.'],
    'match-cover.png','match.html');
  function href(item, group='all', lang='uk', layout='grid') {
    const viewer = /\.(mp4|xlsx)$/.test(item.file);
    const url = new URL(viewer ? 'view.html' : item.file, root);
    if (viewer) url.searchParams.set('id',item.id);
    url.searchParams.set('group',group);
    url.searchParams.set('lang',lang);
    url.searchParams.set('layout',layout);
    return url.href;
  }
  window.gallery = {works, href};
  const host = document.getElementById('portfolio-nav');
  if (!host) return;
  const params = new URLSearchParams(location.search);
  const lang = params.get('lang')==='en' ? 'en' : 'uk';
  const i = +(lang==='en');
  const layout = params.get('layout')==='list' ? 'list' : 'grid';
  const viewer = !host.dataset.work;
  const current = works.find(w=>w.id===(host.dataset.work || params.get('id')));
  if (!current || (viewer && !/\.(mp4|xlsx)$/.test(current.file))) {
    location.replace(new URL('index.html?lang='+lang,root));
    return;
  }
  const group = params.get('group')===current.group ? current.group : 'all';
  const list = works.filter(w=>group==='all' || group===w.group);
  const index = list.indexOf(current);
  const next = list[(index+1)%list.length], prev = list[(index+list.length-1)%list.length];
  const home = new URL('index.html',root);
  home.search = new URLSearchParams({group,lang,layout});
  home.hash = 'work-'+current.id;
  const brand = i ? 'Kadrolad' : 'Кадролад';
  const icon = new URL('kadrolad.svg',root).href;
  if (!viewer) {
    // The rental finder disallows all image requests, including favicons.
    if (current.id !== 'finder') {
      const favicon = document.createElement('link');
      favicon.rel = 'icon';
      favicon.href = icon;
      document.head.append(favicon);
    }
    if (current.id !== 'match') document.title += ' · ' + brand;
  }
  const shadow = host.attachShadow({mode:'open'});
  shadow.innerHTML = `<style>
    :host{display:block;position:relative;z-index:2;isolation:isolate}
    *{box-sizing:border-box}
    nav{display:flex;align-items:center;justify-content:space-between;gap:6px;background:#11182C;color:#f6f8ff;font:600 14px/1.3 system-ui,sans-serif;letter-spacing:normal;padding:6px clamp(10px,3.6vw,68px);border-bottom:1px solid #35405a}
    a{color:inherit;text-decoration:none;display:flex;align-items:center;justify-content:center;gap:9px;min-height:42px;padding:0 10px;border-radius:9px}
    a:hover,a:focus-visible{background:#27344e;color:#66F4CF}
    a[data-home]{color:#f6f8ff;font-weight:750;gap:2px;padding-left:0} a[data-home]:hover{color:#66F4CF} svg.mark{width:36px;height:36px}
    div{display:flex;align-items:center;gap:6px}
    small{font:500 13px system-ui;color:#c6cfe3;padding-inline:10px;font-variant-numeric:tabular-nums}
    svg{width:19px;height:19px}
    @media(max-width:620px){span{display:none}a{min-width:42px}div{gap:2px}small{padding:0 4px}}
  </style>
  <nav lang="${lang}" aria-label="${i?'Portfolio':'Портфоліо'}">
    <a data-home href="${home}" aria-label="${brand} · ${i?'Portfolio':'Портфоліо'}"><svg class="mark" viewBox="0 0 400 400" aria-hidden="true"><rect width="400" height="400" fill="#11182C"/>
<path fill="#66F4CF" d="M85 98Q85 88 95 88H137Q147 88 147 98V175L222 93Q227 88 235 88H295Q304 88 298 96L203 197L300 304Q307 312 297 312H232Q225 312 221 307L155 231H85Z"/>
<rect fill="#66F4CF" x="85" y="250" width="62" height="62" rx="10"/>
<path fill="#FF855D" d="M259 165Q259 156 267 161L326 194Q334 199 326 204L267 237Q259 242 259 233Z"/>
</svg>${brand}</a>
    <div>
    <a data-prev href="${href(prev,group,lang,layout)}" aria-label="${i?'Previous':'Попередня'} · ${prev.title[i]}" title="${prev.title[i]}"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M9 3l-7 7 7 7M2 10h16"/></svg><span>${i?'Previous':'Попередня'}</span></a>
    <small>${index+1} / ${list.length}</small>
    <a data-next href="${href(next,group,lang,layout)}" aria-label="${i?'Next':'Наступна'} · ${next.title[i]}" title="${next.title[i]}"><span>${i?'Next':'Наступна'}</span><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M11 3l7 7-7 7M18 10H2"/></svg></a>
    </div>
  </nav>`;
  if (current.id === 'match') {
    function switchNav(code) {
      const en=code==='en', ru=code==='ru', language=en?'en':'uk';
      const nav=shadow.querySelector('nav');
      nav.lang=code;
      nav.ariaLabel=en?'Portfolio':ru?'Портфолио':'Портфоліо';
      const back=nav.querySelector('[data-home]');
      const name=en?'Kadrolad':'Кадролад';
      back.lastChild.textContent=name;
      back.ariaLabel=name+' · '+nav.ariaLabel;
      home.searchParams.set('lang',language);
      back.href=home.href;
      for(const [key,item,label] of [['prev',prev,en?'Previous':ru?'Назад':'Попередня'],['next',next,en?'Next':ru?'Далее':'Наступна']]){
        const a=nav.querySelector('[data-'+key+']');
        a.href=href(item,group,language,layout);
        a.title=item.title[+en];a.ariaLabel=label+' · '+a.title;
        a.querySelector('span').textContent=label;
      }
    }
    switchNav(document.documentElement.lang);
    document.addEventListener('match-language',e=>switchNav(e.detail));
  }
  if (!viewer) return;
  document.documentElement.lang = lang;
  document.title = current.title[i] + ' · ' + brand;
  document.querySelector('meta[name="description"]').content = current.description[i];
  document.querySelector('meta[property="og:description"]').content = current.description[i];
  document.querySelector('meta[property="og:title"]').content = document.title;
  document.querySelector('meta[property="og:site_name"]').content = brand;
  const el = selector => document.querySelector(selector);
  el('h1').textContent = current.title[i];
  el('p').textContent = current.description[i];
  el('strong').textContent = current.label[i] + (current.duration?'  ·  '+current.duration:'');
  const link = el('main a');
  link.href = current.file;
  if (current.duration) {
    const video = el('video');
    video.hidden = false;
    video.poster = current.cover;
    video.src = current.file;
    video.setAttribute('aria-label',current.title[i]);
    link.textContent = i?'Open video ↗':'Відкрити відео ↗';
  } else {
    el('button').hidden = false;
    el('button').ariaLabel = i?'Enlarge preview':'Збільшити зображення';
    el('img').src = current.cover;
    el('img').alt = current.title[i];
    el('button').onclick = () => {
      const big = el('button').classList.toggle('large');
      el('button').setAttribute('aria-pressed',big);
      el('button').ariaLabel = big ? (i?'Zoom out':'Зменшити зображення') : (i?'Enlarge preview':'Збільшити зображення');
    };
    link.download = '';
    link.textContent = i?'Download Excel ↓':'Завантажити Excel ↓';
  }
})();
