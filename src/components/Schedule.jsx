import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { events, dayInfo, hh, pad, startOf } from '../lib/util';
import Reveal from './Reveal';
import PhotoColumns from './PhotoColumns';

// Lịch trình: các cột ảnh tự trôi (kéo được) bên trái + dòng thời gian từng buổi bên phải.
export default function Schedule() {
  const firstUpcoming = Math.max(0, events.findIndex(ev => startOf(ev) > Date.now() - 6 * 3600e3));
  const [tab, setTab] = useState(firstUpcoming);
  const ev = events[tab];
  const d = dayInfo(ev.day);

  return (
    <section className="block" id="lichtrinh">
      <Reveal as="h2" className="section-title">Lịch trình</Reveal>

      <div className="schedule">
        <Reveal className="sched-photos" y={40}>
          <PhotoColumns columns={2} />
          <p className="sched-hint">Kéo hoặc vuốt để xem ảnh</p>
        </Reveal>

        <div className="sched-right">
          {events.length > 1 && (
            <div className="tabs" role="tablist" aria-label="Chọn buổi">
              {events.map((e, i) => {
                const di = dayInfo(e.day);
                return (
                  <button key={e.id} role="tab" aria-selected={i === tab} className={i === tab ? 'on' : ''} onClick={() => setTab(i)}>
                    {i === tab && <motion.span layoutId="tab-pill" className="tab-pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                    <b>{e.name}</b>
                    <small>{pad(di.d)}/{pad(di.m)}</small>
                  </button>
                );
              })}
            </div>
          )}
          <AnimatePresence mode="wait">
            <motion.div
              key={ev.id}
              className="timeline-card"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="timeline-day">{d.weekday}, {pad(d.d)}.{pad(d.m)}.{d.y}</p>
              <p className="timeline-venue">{ev.venue}</p>
              <ol className="timeline">
                {(ev.schedule || []).map((s, i) => (
                  <motion.li
                    key={s.time + s.title}
                    className={s.stage ? 'is-stage' : ''}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * i + 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <time>{hh(s.time)}</time>
                    <span className="dot" aria-hidden="true" />
                    <div>
                      <h4>{s.title}</h4>
                      {s.desc && <p>{s.desc}</p>}
                    </div>
                  </motion.li>
                ))}
              </ol>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
