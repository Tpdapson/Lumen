const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function addDays(date, days) {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

export function startOfWeek(date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  const day = d.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  return addDays(d, diff);
}

export function pad2(n) {
  return String(n).padStart(2, '0');
}

export function isSameDay(a, b) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

export function formatEventDate(date) {
  return `${WEEKDAYS[date.getDay()]}, ${MONTHS[date.getMonth()]} ${pad2(date.getDate())}`;
}

export function relativeEventDate(offsetDays, anchor = new Date()) {
  return formatEventDate(addDays(anchor, offsetDays));
}

export function getThisWeekDays() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const monday = startOfWeek(today);
  return Array.from({ length: 7 }, (_, i) => {
    const d = addDays(monday, i);
    return {
      label: WEEKDAYS[d.getDay()],
      num: pad2(d.getDate()),
      month: MONTHS[d.getMonth()],
      tag: isSameDay(d, today) ? 'Today' : null,
      date: d,
    };
  });
}

export function parseEventDate(dateStr) {
  const now = new Date();
  let d = new Date(`${dateStr}, ${now.getFullYear()}`);
  if (d < addDays(now, -3)) d = new Date(`${dateStr}, ${now.getFullYear() + 1}`);
  return d;
}

export function formatWeekRangeHeader(days) {
  const first = days[0].date;
  const last = days[days.length - 1].date;
  const year = first.getFullYear();
  if (first.getMonth() === last.getMonth()) {
    return `${MONTHS[first.getMonth()].toUpperCase()} ${pad2(first.getDate())} – ${pad2(last.getDate())}, ${year}`;
  }
  return `${MONTHS[first.getMonth()].toUpperCase()} ${pad2(first.getDate())} – ${MONTHS[last.getMonth()].toUpperCase()} ${pad2(last.getDate())}, ${year}`;
}
