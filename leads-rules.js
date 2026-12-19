var LeadRules = (function () {
  const active = ['Новий', 'В роботі', 'Очікує'];
  const statuses = [...active, 'Виграно', 'Закрито'];
  const clean = (value) => String(value == null ? '' : value).trim();

  function day(value) {
    const raw = value instanceof Date && Number.isFinite(value.getTime())
      ? [value.getFullYear(), value.getMonth() + 1, value.getDate()].map((n) => String(n).padStart(2, '0')).join('-')
      : clean(value);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(raw)) return '';
    const instant = new Date(`${raw}T00:00:00Z`);
    return Number.isFinite(instant.getTime()) && instant.toISOString().slice(0, 10) === raw ? raw : '';
  }

  function inspect(rows, cutoff) {
    const today = day(cutoff);
    if (!today) throw new Error('Укажіть коректну дату перевірки у форматі РРРР-ММ-ДД.');
    const emailCounts = new Map();
    const entries = rows.map((row) => {
      const [id, name, email, source, status, due, note] = row;
      const key = clean(email).toLowerCase();
      const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(key);
      if (validEmail) emailCounts.set(key, (emailCounts.get(key) || 0) + 1);
      return { id: clean(id), name: clean(name), email: clean(email), key, validEmail, source: clean(source),
        status: clean(status), due: day(due), dueEntered: !!clean(due), note: clean(note), populated: row.some((value) => clean(value) !== '') };
    });
    return entries.map((entry) => {
      const isOpen = active.includes(entry.status);
      const overdue = isOpen && !!entry.due && entry.due < today;
      const duplicate = entry.validEmail && emailCounts.get(entry.key) > 1;
      const followUp = !entry.populated ? '' : !statuses.includes(entry.status) ? 'Перевірити статус'
        : !isOpen ? 'Завершено' : !entry.due ? (entry.dueEntered ? 'Перевірити дату' : 'Призначити дату')
        : overdue ? 'Прострочено' : entry.due === today ? 'Сьогодні' : 'Заплановано';
      return { ...entry, isOpen, overdue, duplicate, followUp };
    });
  }

  function stats(entries) {
    return {
      total: entries.filter((e) => e.populated).length,
      open: entries.filter((e) => e.isOpen).length,
      overdue: entries.filter((e) => e.overdue).length,
      duplicates: entries.filter((e) => e.duplicate).length,
    };
  }

  return { day, inspect, stats, statuses };
})();
