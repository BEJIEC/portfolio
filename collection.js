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
    ['Спершу летимо вздовж гірського хребта, а за мить під нами вже розбиваються хвилі. Я склеїв цей політ із трьох зйомок.','One moment we’re flying over a mountain ridge, the next we’re above the surf. I cut three aerial shots into a single flight.'],
    'art-coast.jpg','coast.mp4','0:15');
  add('misto','web',['Місто','Misto'],['Афіша Києва','Kyiv event guide'],
    ['Куди піти в Києві? Зібрав події в афішу, яку зручно гортати з телефона.','Looking for a night out in Kyiv? I made an event guide you can browse on your phone.'],
    'misto.png','misto.html');
  add('barber','bots',['ЗРІЗ','ZRIZ'],['Запис у барбершоп','Barbershop booking'],
    ['Запишіться до Марка в чаті. Якщо скасувати візит, це вікно знову з’явиться в розкладі.','Book a haircut with Mark in the chat. Cancel the appointment and the slot opens up again.'],
    'barber-cover.png','barber.html');
  add('sales','data',['Продажі магазину','Store sales'],['Дашборд в Excel','Excel dashboard'],
    ['Чому зріс виторг? Щоб відрізнити більшу кількість замовлень від більшого середнього чека, я поставив ці показники поруч.','Did sales grow because more orders came in or because people spent more per order? I put both numbers side by side.'],
    'sales-cover.png','sales-Sales_Dashboard.xlsx');
  add('cleaning','web',['Ясно','Yasno'],['Калькулятор прибирання','Cleaning calculator'],
    ['Скільки коштує прибрати 65 м²? Додайте миття вікон, щоб побачити різницю в ціні.','How much does it cost to clean a 65 m² flat? Add window cleaning to see the difference.'],
    'cleaning-cover.png','cleaning.html');
  add('find-me','video',['Знайди мене за 3 секунди','Find me in 3 seconds'],['Відеозагадка','Spot the difference'],
    ['Лише одне зі ста каченят в окулярах. Даю три секунди на пошук і ще одну спробу після перемотки.','Only one of a hundred ducks wears sunglasses. You get three seconds to find it and another chance after the rewind.'],
    'find-me.jpg','find-me.mp4','0:15');
  add('leads','data',['Вхідні заявки','Incoming leads'],['Міні-CRM','Mini CRM'],
    ['Повторні звернення я позначив і залишив у журналі. У другій заявці може бути уточнення.','I flagged repeat requests and kept both entries. The second one might include a correction.'],
    'leads-cover.png','leads.html');
  add('finder','bots',['Техніка в оренду','Gear rental'],['Бот для пошуку техніки','Rental search bot'],
    ['Потрібна камера у Львові? Виберіть місто й суму, яку готові витратити за добу.','Need a camera in Lviv? Choose a city and set your daily budget.'],
    'finder.png','finder.html');
  add('algarve','web',['Casa Sol','Casa Sol'],['Сайт клінінгу в Алгарве','Algarve cleaning service'],
    ['Виберіть дату й тип прибирання. З цих деталей складається повідомлення для WhatsApp.','Pick a date and a cleaning service. The page turns your choices into a message for WhatsApp.'],
    'cleaning-living-room.jpg','algarve.html');
  add('stock','data',['Запаси кав’ярень','Coffee shop inventory'],['План закупівель в Excel','Excel purchasing plan'],
    ['Десяти літрів молока в одній кав’ярні вистачить на кілька днів, в іншій — до вечора. Тому я розділив закупівлі за точками.','Ten litres of milk can last days in one café and barely a day in another. I split the reorder plan by location.'],
    'stock-cover.png','stock-inventory-reorder.xlsx');
  add('espresso-lesson','video',['Еспресо','Espresso'],['Відеоурок','Video lesson'],
    ['Короткий урок про еспресо. Його можна дивитися без звуку.','A short espresso lesson you can follow with the sound off.'],
    'art-espresso-lesson.jpg','espresso-lesson.mp4','0:16');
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
  const shadow = host.attachShadow({mode:'open'});
  shadow.innerHTML = `<style>
    :host{display:block;position:relative;z-index:2;isolation:isolate}
    *{box-sizing:border-box}
    nav{display:flex;align-items:center;justify-content:space-between;gap:6px;background:#fafaf8;color:#15161b;font:600 14px/1.3 system-ui,sans-serif;letter-spacing:normal;padding:6px clamp(10px,3.6vw,68px);border-bottom:1px solid #15161b1a}
    a{color:inherit;text-decoration:none;display:flex;align-items:center;justify-content:center;gap:9px;min-height:42px;padding:0 10px;border-radius:9px}
    a:hover,a:focus-visible{background:#e8ecff;color:#2145e7}
    a[data-home]{color:#2145e7}
    div{display:flex;align-items:center;gap:6px}
    small{font:500 13px system-ui;color:#545765;padding-inline:10px;font-variant-numeric:tabular-nums}
    svg{width:19px;height:19px}
    @media(max-width:620px){span{display:none}a{min-width:42px}div{gap:2px}small{padding:0 4px}}
  </style>
  <nav lang="${lang}" aria-label="${i?'Portfolio':'Портфоліо'}">
    <a data-home href="${home}"><svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M2 2h7v7H2zm9 0h7v7h-7zM2 11h7v7H2zm9 0h7v7h-7z"/></svg>${i?'Portfolio':'Портфоліо'}</a>
    <div>
    <a data-prev href="${href(prev,group,lang,layout)}" aria-label="${i?'Previous':'Попередня'} · ${prev.title[i]}" title="${prev.title[i]}"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M9 3l-7 7 7 7M2 10h16"/></svg><span>${i?'Previous':'Попередня'}</span></a>
    <small>${index+1} / ${list.length}</small>
    <a data-next href="${href(next,group,lang,layout)}" aria-label="${i?'Next':'Наступна'} · ${next.title[i]}" title="${next.title[i]}"><span>${i?'Next':'Наступна'}</span><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M11 3l7 7-7 7M18 10H2"/></svg></a>
    </div>
  </nav>`;
  if (!viewer) return;
  document.documentElement.lang = lang;
  document.title = current.title[i] + ' · ' + (i?'Portfolio':'Портфоліо');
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
