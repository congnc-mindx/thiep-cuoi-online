import { wedding } from '../config';
import { fromSolar, yearName } from './lunar';

export const asset = p => (/^(https?:|data:|blob:)/.test(p) ? p : import.meta.env.BASE_URL + p.replace(/^\.?\//, ''));

export const pad = n => String(n).padStart(2, '0');
export const parts = day => day.split('-').map(Number);
export const startOf = ev => Date.parse(`${ev.day}T${ev.time}:00+07:00`);
export const hh = t => t.replace(':', 'h');
export const WEEKDAYS = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'];

export const events = [...wedding.events].sort((x, y) => startOf(x) - startOf(y));
export const photos = wedding.photos.length ? wedding.photos.map(asset) : [asset(wedding.hero)];
export const photoAt = i => photos[((i % photos.length) + photos.length) % photos.length];

export function dayInfo(day) {
  const [y, m, d] = parts(day);
  const lunar = fromSolar(d, m, y);
  return {
    y, m, d,
    weekday: WEEKDAYS[new Date(y, m - 1, d).getDay()],
    lunarText: `${lunar.day} tháng ${lunar.month}${lunar.leap ? ' nhuận' : ''} năm ${yearName(lunar.year)}`,
  };
}

export function shortDate() {
  const days = [...new Set(events.map(ev => ev.day))].map(parts);
  const sameMonth = days.every(d => d[0] === days[0][0] && d[1] === days[0][1]);
  if (days.length > 1 && sameMonth) return days.map(d => pad(d[2])).join(' & ') + ' . ' + pad(days[0][1]) + ' . ' + days[0][0];
  return days.map(d => `${pad(d[2])} . ${pad(d[1])} . ${d[0]}`).join(' & ');
}

export const mapLink = ev =>
  'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent([ev.venue, ev.addr].filter(Boolean).join(', '));

export const readJSON = (k, fallback) => { try { return JSON.parse(localStorage.getItem(k)) ?? fallback; } catch { return fallback; } };
export const writeJSON = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* chế độ ẩn danh */ } };

export function fmtTime(date) {
  if (!date || isNaN(date)) return '';
  const o = Object.fromEntries(new Intl.DateTimeFormat('vi-VN', {
    timeZone: 'Asia/Ho_Chi_Minh', hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', hourCycle: 'h23',
  }).formatToParts(date).map(p => [p.type, p.value]));
  return `${o.hour}:${o.minute} · ${o.day}/${o.month}`;
}

export const PERF_TYPES = {
  none: { label: 'Không', emoji: '' },
  music: { label: 'Âm nhạc', emoji: '🎵', verb: 'Hát / biểu diễn' },
  speech: { label: 'Phát biểu', emoji: '🎤', verb: 'Phát biểu' },
  other: { label: 'Tiết mục khác', emoji: '✨', verb: 'Góp vui' },
};

export const recipient = (() => {
  try { return new URLSearchParams(location.search).get('name')?.trim().slice(0, 100) || ''; } catch { return ''; }
})();

// Ảnh thu nhỏ (WebP 720px) trong photos/thumbs/, tạo bởi scripts/make-thumbs.mjs.
export const thumb = src =>
  /\/photos\/(?!thumbs\/)[^/]+\.(jpe?g|png|webp)$/i.test(src)
    ? src.replace(/\/photos\/([^/]+)\.\w+$/, '/photos/thumbs/$1.webp')
    : src;
