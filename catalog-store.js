const products = [
  { id:'brazil', name:'Бразилія Серрадо', type:'espresso', notes:'Шоколад · фундук · карамель', price:390, color:'#eed6b4' },
  { id:'ethiopia', name:'Ефіопія Сідама', type:'filter', notes:'Чорниця · бергамот · жасмин', price:495, color:'#e0d9eb' },
  { id:'colombia', name:'Колумбія Уїла', type:'espresso', notes:'Ірис · червоне яблуко · какао', price:460, color:'#e0e4cc' },
  { id:'peru', name:'Перу Кахамарка', type:'decaf', notes:'Мигдаль · тростинний цукор', price:520, color:'#dce4e7' },
  { id:'guatemala', name:'Гватемала Атітлан', type:'filter', notes:'Слива · апельсин · мед', price:475, color:'#efdad9' },
  { id:'kenya', name:'Кенія Ньєрі', type:'filter', notes:'Смородина · шипшина · грейпфрут', price:540, color:'#f2e0c4' },
];
const types = { espresso:'Еспресо', filter:'Фільтр', decaf:'Без кофеїну' };
const store = new Map(products.map((product) => [product.id, product]));
const storageKey = 'zhar-demo-cart-v1';
const currency = new Intl.NumberFormat('uk-UA', { maximumFractionDigits: 0 });
const plural = new Intl.PluralRules('uk');
const money = (amount) => `${currency.format(amount)} ₴`;
const icon = (name) => `<svg class="icon" aria-hidden="true"><use href="#${name}"/></svg>`;
const get = (selector) => document.querySelector(selector);
const catalog = get('#products');
const resultCount = get('#result-count');
const search = get('#search');
const cartDialog = get('#cart');
const cartRows = get('#cart-rows');
const copyOrder = get('#copy-order');
const downloadOrder = get('#download-order');
const cartFeedback = get('#cart-feedback');
const manualOrder = get('#manual-order');
let filter = 'all';
let cart = restoreCart();

function restoreCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
    return Object.fromEntries(products.flatMap(({ id }) => {
      const quantity = saved?.[id];
      return Number.isInteger(quantity) && quantity > 0 && quantity <= 99 ? [[id, quantity]] : [];
    }));
  } catch {
    return {};
  }
}

function saveCart() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(cart));
  } catch {
    // The cart remains available until the page is closed if browser storage is disabled.
  }
}

function normalise(text) {
  return text.toLocaleLowerCase('uk').normalize('NFKC').replace(/[’ʼ]/g, "'");
}

function showCatalog() {
  const keywords = normalise(search.value.trim()).split(/\s+/).filter(Boolean);
  const matching = products.filter((product) => {
    const description = normalise(`${product.name} ${product.notes} ${types[product.type]}`);
    return (filter === 'all' || product.type === filter) && keywords.every((word) => description.includes(word));
  });
  const noun = { one:'сорт', few:'сорти', many:'сортів', other:'сортів' }[plural.select(matching.length)];
  resultCount.textContent = `${matching.length} ${noun}`;
  get('#no-results').hidden = matching.length > 0;
  catalog.innerHTML = matching.map((product) => `
    <article class="product">
      <div class="packshot" style="--back:${product.color}"><img src="catalog-${product.id}.svg" alt="Паковання кави ${product.name}" width="280" height="330"></div>
      <div class="product-body">
        <p class="product-kind">${types[product.type]} · 250 г</p>
        <h3>${product.name}</h3><p class="notes">${product.notes}</p>
        <div class="purchase"><strong>${money(product.price)}</strong><button class="add" type="button" data-add="${product.id}" aria-label="Додати в кошик: ${product.name}">${icon('plus')} Додати</button></div>
      </div>
    </article>`).join('');
}

function cartContents() {
  return products.filter(({ id }) => cart[id]).map((product) => ({
    ...product, quantity:cart[product.id], subtotal:product.price * cart[product.id],
  }));
}

function totalOf(items) {
  return items.reduce((sum, item) => sum + item.subtotal, 0);
}

function showCart() {
  const items = cartContents();
  get('#basket-count').textContent = items.reduce((sum, item) => sum + item.quantity, 0);
  get('#empty-cart').hidden = items.length > 0;
  get('#cart-total').value = money(totalOf(items));
  copyOrder.disabled = !items.length;
  downloadOrder.disabled = !items.length;
  cartFeedback.textContent = '';
  manualOrder.hidden = true;
  cartRows.innerHTML = items.map((item) => `
    <article class="cart-item">
      <img src="catalog-${item.id}.svg" width="280" height="330" alt="">
      <div><h3>${item.name}</h3><p>250 г · ${money(item.subtotal)}</p></div>
      <div class="quantity">
        <button data-change="-1" data-item="${item.id}" type="button" aria-label="Зменшити кількість: ${item.name}">${icon('minus')}</button>
        <span>${item.quantity}</span>
        <button data-change="1" data-item="${item.id}" type="button" aria-label="Збільшити кількість: ${item.name}">${icon('plus')}</button>
      </div>
    </article>`).join('');
}

function changeCart(id, change) {
  const quantity = Math.min(99, (cart[id] || 0) + change);
  if (quantity > 0) {
    cart[id] = quantity;
  } else {
    delete cart[id];
  }
  saveCart();
  showCart();
  get('#basket-message').textContent = `${store.get(id).name}. У кошику ${Math.max(0, quantity)}.`;
}

function orderText() {
  const items = cartContents();
  return [
    'ЖАР · замовлення (демо)',
    ...items.map((item) => `${item.name}, 250 г × ${item.quantity} — ${money(item.subtotal)}`),
    `Разом: ${money(totalOf(items))}`,
  ].join('\n');
}

async function copyText() {
  const text = orderText();
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    manualOrder.value = text;
    manualOrder.hidden = false;
    manualOrder.select();
    try {
      if (!document.execCommand('copy')) throw new Error('Clipboard unavailable');
    } catch {
      cartFeedback.textContent = 'Виділений текст можна скопіювати вручну.';
      return;
    }
    manualOrder.hidden = true;
    copyOrder.focus();
  }
  cartFeedback.textContent = 'Замовлення скопійовано.';
}

function exportText() {
  const url = URL.createObjectURL(new Blob([orderText()], { type:'text/plain;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'zhar-order.txt';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  cartFeedback.textContent = 'Файл замовлення підготовлено.';
}

function chooseFilter(value) {
  filter = value;
  for (const button of document.querySelectorAll('[data-filter]')) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
  }
  showCatalog();
}

get('.filters').addEventListener('click', (event) => {
  const button = event.target.closest('[data-filter]');
  if (button) chooseFilter(button.dataset.filter);
});
search.addEventListener('input', showCatalog);
get('#clear-filters').addEventListener('click', () => { search.value = ''; chooseFilter('all'); search.focus(); });
catalog.addEventListener('click', (event) => {
  const button = event.target.closest('[data-add]');
  if (button) {
    changeCart(button.dataset.add, 1);
    button.lastChild.textContent = ' Додано';
    setTimeout(() => { button.lastChild.textContent = ' Додати'; }, 1200);
  }
});
cartRows.addEventListener('click', (event) => {
  const button = event.target.closest('[data-change]');
  if (!button) return;
  const { item, change } = button.dataset;
  changeCart(item, Number(change));
  (cartRows.querySelector(`[data-item="${item}"][data-change="${change}"]`) || get('#close-cart')).focus();
});
get('#open-cart').addEventListener('click', () => cartDialog.showModal());
get('#close-cart').addEventListener('click', () => cartDialog.close());
cartDialog.addEventListener('click', (event) => {
  if (event.target !== cartDialog) return;
  const bounds = cartDialog.getBoundingClientRect();
  if (event.clientX < bounds.left) cartDialog.close();
});
copyOrder.addEventListener('click', copyText);
downloadOrder.addEventListener('click', exportText);
showCatalog();
showCart();
