export const pad = (n) => String(n).padStart(2, '0');

/** 3725 -> "01:02:05" */
export const formatClock = (secs) => {
  const s = Math.max(0, Math.floor(secs));
  return `${pad(Math.floor(s / 3600))}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`;
};

/** 3725 -> "1h 2m" */
export const formatShort = (secs) => {
  const m = Math.round(secs / 60);
  const h = Math.floor(m / 60);
  if (h === 0) return `${m}m`;
  return `${h}h ${pad(m % 60)}m`;
};

export const durationOf = (e) => (e.end - e.start) / 1000;

export const dayKey = (ts) => {
  const d = new Date(ts);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

export const dayLabel = (key) => {
  const today = dayKey(Date.now());
  const yesterday = dayKey(Date.now() - 864e5);
  if (key === today) return 'Today';
  if (key === yesterday) return 'Yesterday';
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' });
};

export const timeOfDay = (ts) =>
  new Date(ts).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });

/** Monday 00:00 of the week containing ts */
export const startOfWeek = (ts = Date.now()) => {
  const d = new Date(ts);
  d.setHours(0, 0, 0, 0);
  const diff = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - diff);
  return d.getTime();
};

/** "1:30" or "1.5" or "90m" -> seconds */
export const parseDuration = (str) => {
  const v = String(str).trim().toLowerCase();
  if (!v) return 0;
  if (v.includes(':')) {
    const [h, m = '0'] = v.split(':');
    return (Number(h) || 0) * 3600 + (Number(m) || 0) * 60;
  }
  if (v.endsWith('m')) return (parseFloat(v) || 0) * 60;
  return (parseFloat(v) || 0) * 3600;
};

export const uid = () => Math.random().toString(36).slice(2, 10);
