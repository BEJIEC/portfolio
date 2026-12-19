const pricing = {
  rate: 32,
  minimum: 1200,
  discount: 0.12,
  extras: {
    oven: { label: 'Духовка', price: 350 },
    fridge: { label: 'Холодильник', price: 380 },
    windows: { label: 'Вікна до 3 шт.', price: 550 },
    bath: { label: 'Додатковий санвузол', price: 450 },
  },
};

const form = document.querySelector('#quote-form');
const slider = document.querySelector('#area-slider');
const areaValue = document.querySelector('#area-value');
const totalValue = document.querySelector('#total-value');
const discountLabel = document.querySelector('#discount-label');
const costRows = document.querySelector('#cost-rows');
const copyButton = document.querySelector('#copy-quote');
const copyNote = document.querySelector('#copy-note');
const manualCopy = document.querySelector('#manual-copy');
const number = new Intl.NumberFormat('uk-UA', { maximumFractionDigits: 0 });
const money = (amount) => `${number.format(amount)} ₴`;

function getQuote() {
  const selection = new FormData(form);
  const area = slider.valueAsNumber;
  const regular = selection.get('frequency') === 'regular';
  const extras = selection.getAll('extra').map((key) => pricing.extras[key]);
  const base = Math.max(pricing.minimum, area * pricing.rate);
  const discount = regular ? Math.round(base * pricing.discount) : 0;
  const total = base - discount + extras.reduce((sum, item) => sum + item.price, 0);
  return { area, regular, extras, base, discount, total };
}

function showQuote() {
  const quote = getQuote();
  const progress = (quote.area - Number(slider.min)) / (Number(slider.max) - Number(slider.min));
  slider.style.setProperty('--fill', `${progress * 100}%`);
  slider.setAttribute('aria-valuetext', `${quote.area} м²`);
  areaValue.value = `${quote.area} м²`;
  totalValue.value = money(quote.total);
  discountLabel.hidden = !quote.regular;
  discountLabel.textContent = quote.regular ? `Економія ${money(quote.discount)} на базі` : '';
  const costs = [['Базове прибирання', money(quote.base)]];
  if (quote.regular) {
    costs.push(['Знижка на базу', `−${money(quote.discount)}`]);
  }
  costs.push(...quote.extras.map((item) => [item.label, money(item.price)]));

  costRows.replaceChildren(...costs.map(([label, price]) => {
    const row = document.createElement('div');
    const term = document.createElement('dt');
    const amount = document.createElement('dd');
    term.textContent = label;
    amount.textContent = price;
    row.append(term, amount);
    return row;
  }));
  copyNote.textContent = '';
  manualCopy.hidden = true;
}

function quoteText(quote) {
  return [
    'Ясно · кошторис прибирання (демо)',
    `Площа: ${quote.area} м²`,
    `Частота: ${quote.regular ? 'раз на два тижні' : 'разово'}`,
    `Базове прибирання: ${money(quote.base)}`,
    ...(quote.regular ? [`Знижка на базу: −${money(quote.discount)}`] : []),
    ...quote.extras.map((item) => `${item.label}: ${money(item.price)}`),
    `Разом за один візит: ${money(quote.total)}`,
  ].join('\n');
}

async function copyQuote() {
  const text = quoteText(getQuote());
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    manualCopy.value = text;
    manualCopy.hidden = false;
    manualCopy.select();
    if (!document.execCommand('copy')) {
      copyNote.textContent = 'Виділений кошторис можна скопіювати вручну.';
      return;
    }
    manualCopy.hidden = true;
    copyButton.focus();
  }
  copyNote.textContent = 'Кошторис скопійовано.';
}

for (const price of form.querySelectorAll('[data-price]')) {
  price.textContent = `+${money(pricing.extras[price.dataset.price].price)}`;
}
form.addEventListener('input', showQuote);
form.addEventListener('submit', (event) => event.preventDefault());
copyButton.addEventListener('click', copyQuote);
showQuote();
