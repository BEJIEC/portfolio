(() => {
  const root = new URL('.', document.currentScript.src);
  const works = [];
  function add(id,group,title,label,description,cover,file) {
    works.push({id,group,title,label,description,cover,file});
  }
  add("three-leads", "web", ["Кабінет заявок", "Lead workspace"], ["3D-воронка", "3D pipeline"], ["Виберіть заявку у воронці та змініть дату контакту. Дані змодельовані локально.", "Select a lead in the pipeline and change its follow-up date. Uses local simulated data."], "3d/leads/cover.png", "3d/leads/");
  add("three-match", "web", ["Звірка прайсів", "Price list matching"], ["3D-термінал", "3D terminal"], ["Погодьте спірну пару й експортуйте результат. Дані змодельовані локально.", "Review a disputed match and export the results. Uses local simulated data."], "3d/match/cover.png", "3d/match/");
  add("three-equipment", "web", ["Підбір обладнання", "Equipment selection"], ["Каталог насосів", "Pump catalog"], ["Огляньте вузли насоса в 3D й додайте модель до запиту. Дані змодельовані локально.", "Inspect pump components in 3D and add a model to an enquiry. Uses local simulated data."], "3d/equipment/cover.png", "3d/equipment/");
  add("three-booking", "web", ["Запис у студію", "Studio booking"], ["3D-план", "3D floor plan"], ["Виберіть майстра на плані та забронюйте вільний час. Дані змодельовані локально.", "Choose a barber on the floor plan and book an available slot. Uses local simulated data."], "3d/booking/cover.png", "3d/booking/");
  add('catalog','web',['ЖАР','ZHAR'],['Крамниця кави','Coffee shop'],
    ['Якщо забули назву кави, спробуйте знайти її за смаком. Наприклад, введіть «фундук».','Forgot the name of a coffee? Try searching by tasting note, like “фундук” for hazelnut.'],
    'catalog-cover.png','catalog.html');
  add('misto','web',['Місто','Misto'],['Афіша Києва','Kyiv event guide'],
    ['Куди піти в Києві? Зібрав події в афішу, яку зручно гортати з телефона.','Looking for a night out in Kyiv? I built an event guide you can browse on your phone.'],
    'misto.png','misto.html');
  add('cleaning','web',['Ясно','Yasno'],['Калькулятор прибирання','Cleaning calculator'],
    ['Скільки коштує прибрати 65 м²? Додайте миття вікон, щоб побачити різницю в ціні.','How much does it cost to clean a 65 m² flat? Add window cleaning to see the difference.'],
    'cleaning-cover.png','cleaning.html');
  add('algarve','web',['Casa Sol','Casa Sol'],['Сайт клінінгу в Алгарве','Algarve cleaning service'],
    ['Виберіть дату й тип прибирання. З цих деталей складається повідомлення для WhatsApp.','Pick a date and a cleaning service. The page turns your choices into a message for WhatsApp.'],
    'cleaning-living-room.jpg','algarve.html');
  add('barber','bots',['ЗРІЗ','ZRIZ'],['Запис у барбершоп','Barbershop booking'],
    ['Запишіться до Марка в чаті. Якщо скасувати візит, це вікно знову з’явиться в розкладі.','Book a haircut with Mark in the chat. Cancel the appointment and the slot opens up again.'],
    'barber-cover.png','barber.html');
  add('sales','data',['Продажі магазину','Store sales'],['Дашборд в Excel','Excel dashboard'],
    ['Чому зріс виторг? Щоб відрізнити більшу кількість замовлень від більшого середнього чека, я поставив ці показники поруч.','Did sales grow because more orders came in or because people spent more per order? I put both numbers side by side.'],
    'sales-cover.png','sales-Sales_Dashboard.xlsx');
  add('leads','data',['Вхідні заявки','Incoming leads'],['Міні-CRM','Mini CRM'],
    ['Я позначив повторні звернення й залишив обидва записи в журналі. У другій заявці може бути уточнення.','I flagged repeat requests and kept both entries. The second one might include a correction.'],
    'leads-cover.png','leads.html');
  add('finder','bots',['Техніка в оренду','Gear rental'],['Бот для пошуку техніки','Rental search bot'],
    ['Потрібна камера у Львові? Виберіть місто й суму, яку готові витратити за добу.','Need a camera in Lviv? Choose a city and set your daily budget.'],
    'finder.png','finder.html');
  add('stock','data',['Запаси кав’ярень','Coffee shop inventory'],['План закупівель в Excel','Excel purchasing plan'],
    ['Десяти літрів молока в одній кав’ярні вистачить на кілька днів, в іншій — до вечора. Тому я розділив закупівлі за точками.','Ten litres of milk can last days in one café and barely a day in another. I split the reorder plan by location.'],
    'stock-cover.png','stock-inventory-reorder.xlsx');
  add('match','data',['Звірка каталогів','Catalog comparison'],['Порівняння CSV і JSON','Compare CSV and JSON'],
    ['Зіставте два прайси за моделлю й обсягом. Збіги та спірні позиції можна зберегти окремо.','Match two price lists by model and capacity. Save matched items and rows that need review separately.'],
    'match-cover.png','match.html');
  function href(item, group='all', lang='uk', layout='grid') {
    const viewer = /\.xlsx$/.test(item.file);
    const url = new URL(viewer ? 'view.html' : item.file, root);
    if (viewer) url.searchParams.set('id',item.id);
    url.searchParams.set('group',group);
    url.searchParams.set('lang',lang);
    url.searchParams.set('layout',layout);
    return url.href;
  }
  window.gallery = {works, href};
  const host = document.getElementById('portfolio-nav');
  // Old bookmarks resolve directly to their files, outside the work list.
  const legacy = new Set(['coast','find-me','espresso-lesson']);
  function openLegacy() {
    const hash = location.hash.slice(1).replace(/^work-/, '');
    const id = host ? new URLSearchParams(location.search).get('id') : hash==='reels' ? 'coast' : hash;
    if ((!host || !host.dataset.work) && legacy.has(id)) {
      location.replace(new URL(id+'.mp4',root));
      return true;
    }
    return false;
  }
  if (!host) window.addEventListener('hashchange',openLegacy);
  if (openLegacy() || !host) return;
  const params = new URLSearchParams(location.search);
  const lang = params.get('lang')==='en' ? 'en' : 'uk';
  const i = +(lang==='en');
  const layout = params.get('layout')==='list' ? 'list' : 'grid';
  const viewer = !host.dataset.work;
  const current = works.find(w=>w.id===(host.dataset.work || params.get('id')));
  if (!current || (viewer && !/\.xlsx$/.test(current.file))) {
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
  const brand = i ? 'Vladyslav' : 'Владислав';
  const icon = new URL('vladyslav.svg',root).href;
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
    <a data-home href="${home}" aria-label="${brand} · ${i?'Portfolio':'Портфоліо'}"><svg class="mark" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#11182c"/><path fill="#9be5d2" d="M8 14h11l13 33 13-33h11L38 54H26z"/></svg>${brand}</a>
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
      const name=en?'Vladyslav':'Владислав';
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
  el('strong').textContent = current.label[i];
  const link = el('main a');
  link.href = current.file;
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
})();
