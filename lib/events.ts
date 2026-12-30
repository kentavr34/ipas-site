import { useEffect, useState } from 'react';
import type { CalendarEvent } from '../data/events';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

/** Дата берётся из строки как есть — без сдвига по часовому поясу зрителя. */
export function dateParts(iso: string) {
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number);
  return { year: y, month: MONTHS[m - 1], day: d };
}

export function dateRange(start: string, end?: string) {
  const a = dateParts(start);
  if (!end || end.slice(0, 10) === start.slice(0, 10)) {
    return `${a.day} ${a.month} ${a.year}`;
  }
  const b = dateParts(end);
  if (a.month === b.month && a.year === b.year) {
    return `${a.day}–${b.day} ${a.month} ${a.year}`;
  }
  return `${a.day} ${a.month} – ${b.day} ${b.month} ${b.year}`;
}

/**
 * Только предстоящие события. При статической сборке отдаётся весь список,
 * в браузере прошедшие отсеиваются по сегодняшней дате.
 */
export function useUpcoming(events: CalendarEvent[]) {
  const [today, setToday] = useState('');
  useEffect(() => {
    const n = new Date();
    const p = (v: number) => String(v).padStart(2, '0');
    setToday(`${n.getFullYear()}-${p(n.getMonth() + 1)}-${p(n.getDate())}`);
  }, []);
  return events.filter(e => (e.ends_at || e.starts_at).slice(0, 10) >= today);
}
