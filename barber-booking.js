"use strict";

const services = [
  { name: "Чоловіча стрижка", minutes: 45, price: 650 },
  { name: "Оформлення бороди", minutes: 30, price: 400 },
  { name: "Стрижка + борода", minutes: 75, price: 950 },
];
const barbers = ["Марк", "Остап", "Ярема"];
const weekdays = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Нд"];
const dates = [
  ["21", "22", "23", "24", "25", "26", "27"],
  ["28", "29", "30", "31", "1", "2", "3"],
];
const times = ["10:00", "11:30", "12:30", "13:30", "14:30", "15:30", "17:00", "18:00"];
const el = (id) => document.getElementById(id);
const chat = el("messages");
const actions = el("chat-actions");

let service = 0;
let barber = 0;
let week = 0;
let day = 2;
let time = 1;
let step = "time";
let booking = null;
let messages = [
  ["note", "Початок запису"],
  ["bot", "Привіт! Я бот барбершопу ЗРІЗ. Що робимо сьогодні?"],
  ["user", "Чоловіча стрижка"],
  ["bot", "Стрижка — 45 хв · 650 ₴. До кого бажаєш записатися?"],
  ["user", "До Марка"],
  ["bot", "Марк працює в середу, 23 грудня. Обери зручний час у розкладі."],
];

function button(label, callback, className) {
  const control = document.createElement("button");
  control.type = "button";
  control.className = className;
  control.textContent = label;
  control.addEventListener("click", callback);
  return control;
}

function message(text, role = "bot") {
  messages.push([role, text]);
}

function dateLabel(w = week, d = day) {
  return dates[w][d] + (w === 1 && d >= 4 ? " січня" : " грудня");
}

function available(slot) {
  const prebooked = slot === (barber + day + week) % times.length ||
    slot === (barber + day + week + 4) % times.length;
  const used = booking && booking.week === week && booking.day === day &&
    booking.barber === barber && booking.time === slot;
  return !prebooked && !used && !(services[service].minutes > 60 && slot === 7);
}

function setWeek(value) {
  week = value;
  day = 0;
  time = null;
  render();
}

function selectService(value) {
  service = value;
  time = null;
  step = "barber";
  message(services[value].name, "user");
  message(services[value].minutes + " хв · " + services[value].price + " ₴. Обери майстра.");
  render();
}

function selectBarber(value) {
  barber = value;
  time = null;
  step = "time";
  message(barbers[value], "user");
  message("Обери день і зручний час у розкладі.");
  render();
}

function confirm() {
  if (time === null || !available(time) || booking) return;
  booking = { service, barber, week, day, time };
  message("Підтверджую " + dateLabel() + " о " + times[time], "user");
  message("Час вибрано ✓\n" + services[service].name + " · " + barbers[barber] +
    "\n" + dateLabel() + ", " + times[time] + " · " + services[service].price + " ₴\nЗапис залишиться в цьому вікні й не надійде до салону.");
  step = "booked";
  time = null;
  render();
}

function cancel() {
  if (!booking) return;
  message("Скасувати запис", "user");
  booking = null;
  time = null;
  message("Запис скасовано. Цей час знову вільний у розкладі.");
  step = "time";
  render();
}

function start() {
  if (booking) {
    message("У тебе вже є запис. Переглянь або скасуй його, щоб обрати новий.");
    step = "booked";
  } else {
    time = null;
    step = "service";
    message("Обери послугу, щоб розпочати запис.");
  }
  render();
}

function render() {
  const fragment = document.createDocumentFragment();
  for (const [role, text] of messages) {
    const item = document.createElement("li");
    item.className = "msg " + role;
    item.textContent = text;
    fragment.append(item);
  }
  chat.replaceChildren(fragment);
  chat.scrollTop = chat.scrollHeight;

  const serviceInfo = services[service];
  const canPick = step === "time";
  const options = [];
  if (step === "service") {
    services.forEach((item, index) => options.push(button(item.name, () => selectService(index), "action")));
  } else if (step === "barber") {
    barbers.forEach((name, index) => options.push(button(name, () => selectBarber(index), "action")));
  } else if (step === "booked") {
    options.push(button("Скасувати запис", cancel, "action"), button("Повернутися до розкладу", () => {
      step = "time";
      render();
    }, "action"));
  } else {
    const confirmButton = button("Підтвердити запис  →", confirm, "action primary");
    confirmButton.disabled = time === null || !available(time) || Boolean(booking);
    options.push(button("Змінити послугу", start, "action"), confirmButton);
  }
  actions.replaceChildren(...options);

  el("prev-week").disabled = week === 0 || !canPick;
  el("next-week").disabled = week === 1 || !canPick;
  el("calendar-range").textContent = week ? "Грудень 2026 — січень 2027" : "Грудень 2026";
  el("week").replaceChildren(...weekdays.map((label, index) => {
    const control = button("", () => { day = index; time = null; render(); }, "day");
    const name = document.createElement("small");
    const number = document.createElement("b");
    name.textContent = label;
    number.textContent = dates[week][index];
    control.append(name, number);
    control.setAttribute("aria-label", label + ", " + dateLabel(week, index));
    control.setAttribute("aria-pressed", String(index === day));
    control.disabled = !canPick || index === 6;
    return control;
  }));
  el("date-label").textContent = dateLabel() + " · " + barbers[barber];
  el("slots").replaceChildren(...times.map((label, index) => {
    const control = button(label, () => { time = index; render(); }, "time");
    const open = available(index);
    control.disabled = !open || !canPick || Boolean(booking);
    control.setAttribute("aria-pressed", String(index === time));
    control.setAttribute("aria-label", label + (open ? "" : ", недоступно"));
    return control;
  }));
  el("slot-hint").textContent = booking ? "Запис підтверджено. Деталі доступні в чаті." :
    canPick ? "Перекреслений час недоступний." : "Спочатку обери послугу й майстра в чаті.";
  el("summary-title").textContent = serviceInfo.name;
  el("summary-detail").textContent = barbers[barber] + " · " + serviceInfo.minutes + " хв" +
    (time !== null ? " · " + times[time] : "");
  el("summary-price").textContent = serviceInfo.price + " ₴";
}

el("prev-week").addEventListener("click", () => setWeek(0));
el("next-week").addEventListener("click", () => setWeek(1));
el("reset").addEventListener("click", () => {
  booking = null;
  week = 0;
  day = 2;
  messages = [["note", "Початок запису"]];
  start();
});
el("my-booking").addEventListener("click", () => {
  if (!booking) {
    message("Активних записів поки немає.");
  } else {
    const b = booking;
    step = "booked";
    message(services[b.service].name + " · " + barbers[b.barber] + "\n" +
      dateLabel(b.week, b.day) + " о " + times[b.time] + " · " + services[b.service].price + " ₴");
  }
  render();
});

render();
