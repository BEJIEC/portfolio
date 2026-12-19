const $ = (id) => document.getElementById(id);
const rows = initialLeads.map((row) => [...row]);
let filter = 'all';
let editing = -1;

function create(tag, text, classes) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (classes) node.className = classes;
  return node;
}

function chip(text, key = '') { return create('span', text, `chip ${key}`); }
function prettyDate(date) { return date ? date.split('-').reverse().join('.') : '—'; }
function severity(entry) {
  return { 'Прострочено': 'overdue', 'Призначити дату': 'missing', 'Перевірити дату': 'missing', 'Сьогодні': 'today' }[entry.followUp];
}

function openRow(index) {
  editing = index;
  const [id, name, email, source, status, due, note] = rows[index];
  $('edit-title').textContent = name;
  $('edit-meta').textContent = `${id} · ${email} · ${source}`;
  $('edit-note').textContent = note;
  $('edit-status').value = status;
  $('edit-date').value = due;
  $('edit').showModal();
}

function render() {
  const cutoff = LeadRules.day($('report-date').value) || initialDate;
  const entries = LeadRules.inspect(rows, cutoff).map((entry, index) => ({ ...entry, index }));
  const totals = LeadRules.stats(entries);
  $('stats').replaceChildren(...[
    ['Усі заявки', totals.total, ''], ['Активні', totals.open, ''],
    ['Прострочені контакти', totals.overdue, 'alert'], ['Рядки з дублікатом', totals.duplicates, 'repeat'],
  ].map(([title, value, tone]) => {
    const node = create('article', '', `metric ${tone}`);
    node.append(create('span', title), create('strong', String(value)));
    return node;
  }));

  const query = $('search').value.trim().toLowerCase();
  const visible = entries.filter((entry) => (filter === 'all' || entry[filter]) &&
    `${entry.name} ${entry.email} ${entry.id}`.toLowerCase().includes(query));
  $('rows').replaceChildren(...visible.map((entry) => {
    const row = create('tr');
    const name = create('button', entry.name, 'name');
    name.type = 'button';
    name.addEventListener('click', () => openRow(entry.index));
    const lead = create('td');
    lead.append(name, create('span', entry.email, 'email'));
    const state = create('td');
    state.append(chip(entry.status, entry.isOpen ? '' : 'done'));
    const checks = create('td');
    if (severity(entry)) checks.append(chip(entry.followUp, severity(entry)));
    if (entry.duplicate) checks.append(chip('Дублікат', 'repeat'));
    if (!checks.childElementCount) checks.append(create('span', '—', 'muted'));
    row.append(lead, state, create('td', prettyDate(entry.due)), checks);
    return row;
  }));
  $('result-count').textContent = visible.length ? `Показано ${visible.length} із ${totals.total}` : 'За вибраними умовами заявок немає.';

  const attention = entries.filter((entry) => severity(entry)).sort((a, b) =>
    ['overdue', 'today', 'missing'].indexOf(severity(a)) - ['overdue', 'today', 'missing'].indexOf(severity(b)) || a.due.localeCompare(b.due));
  const actions = attention.map((entry) => {
    const button = create('button', '', 'action');
    button.type = 'button';
    button.append(create('strong', entry.name), create('span', entry.due ? prettyDate(entry.due) : 'Дата не призначена'), chip(entry.followUp, severity(entry)));
    button.addEventListener('click', () => openRow(entry.index));
    return button;
  });
  $('attention').replaceChildren(...(actions.length ? actions : [create('p', 'Немає відкритих дій на цю дату.', 'queue-note')]));
}

for (const state of LeadRules.statuses) $('edit-status').append(create('option', state));
$('filters').addEventListener('click', (event) => {
  const button = event.target.closest('button[data-filter]');
  if (!button) return;
  filter = button.dataset.filter;
  for (const candidate of $('filters').querySelectorAll('button')) candidate.setAttribute('aria-pressed', String(candidate === button));
  render();
});
$('search').addEventListener('input', render);
$('report-date').addEventListener('change', (event) => {
  if (!LeadRules.day(event.target.value)) event.target.value = initialDate;
  render();
});
$('close').addEventListener('click', () => $('edit').close());
$('edit-form').addEventListener('submit', (event) => {
  event.preventDefault();
  rows[editing][4] = $('edit-status').value;
  rows[editing][5] = $('edit-date').value;
  $('edit').close();
  render();
});
render();
