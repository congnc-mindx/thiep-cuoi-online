import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { events, parts, pad, startOf, hh, photoAt } from '../lib/util';
import Reveal from './Reveal';

function useNow() {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  return now;
}

const Digit = ({ value, label }) => (
  <div className="cd-cell">
    <span className="cd-num">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.b key={value} initial={{ y: -14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 14, opacity: 0 }} transition={{ duration: 0.35 }}>
          {value}
        </motion.b>
      </AnimatePresence>
    </span>
    <small>{label}</small>
  </div>
);

// Lịch tháng có tim ở ngày cưới + đếm ngược tới buổi gần nhất.
export default function Countdown() {
  const now = useNow();
  const next = events.find(ev => startOf(ev) > now);
  const s = next ? Math.floor((startOf(next) - now) / 1000) : 0;
  const vals = [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60].map(pad);

  const [y, m] = parts(events[events.length - 1].day);
  const chosen = events.map(ev => parts(ev.day)).filter(d => d[0] === y && d[1] === m).map(d => d[2]);
  const offset = (new Date(y, m - 1, 1).getDay() + 6) % 7;
  const last = new Date(y, m, 0).getDate();

  return (
    <section className="block" id="lich">
      <Reveal className="calendar-card">
        <img className="calendar-bg" src={photoAt(2)} alt="" loading="lazy" />
        <div className="calendar-inner">
          <h3>Tháng {m} · {y}</h3>
          <div className="days">
            {['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map(w => <span key={w} className="weekday">{w}</span>)}
            {Array.from({ length: offset }, (_, i) => <span key={'e' + i} />)}
            {Array.from({ length: last }, (_, i) => i + 1).map(n => (
              <span key={n} className={chosen.includes(n) ? 'chosen' : ''}>
                {chosen.includes(n) && <svg aria-hidden="true"><use href="#heart" /></svg>}
                {n}
              </span>
            ))}
          </div>
          <div className="countdown">
            <p>{next ? `Đến ${next.name.toLowerCase()} · ${hh(next.time)} ngày ${next.day.split('-').reverse().slice(0, 2).join('/')}` : 'Đã đến giờ chung vui'}</p>
            <div className="timer" role="timer">
              <Digit value={vals[0]} label="ngày" />
              <Digit value={vals[1]} label="giờ" />
              <Digit value={vals[2]} label="phút" />
              <Digit value={vals[3]} label="giây" />
            </div>
          </div>
          <a className="btn btn--light" href="#rsvp">Xác nhận tham dự</a>
        </div>
      </Reveal>
    </section>
  );
}
