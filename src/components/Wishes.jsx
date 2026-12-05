import { AnimatePresence, motion } from 'framer-motion';
import { fmtTime, PERF_TYPES } from '../lib/util';
import Reveal from './Reveal';

// Sổ lời chúc cập nhật thời gian thực từ Firestore.
export default function Wishes({ wishes, status }) {
  const list = wishes.filter(w => w.wish || w.performance);
  return (
    <Reveal className="wishes">
      <div className="wishes-head">
        <h3>Sổ lời chúc</h3>
        {list.length > 0 && <span className="wishes-count">{list.length} lời chúc</span>}
      </div>
      <div className="wishes-scroll" data-lenis-prevent>
        {status === 'loading' ? (
          <div className="wish-list">{[0, 1, 2].map(i => <div key={i} className="wish-skel" />)}</div>
        ) : status === 'error' ? (
          <p className="wish-empty">Chưa tải được sổ lời chúc. Bạn thử tải lại trang nhé.</p>
        ) : list.length === 0 ? (
          <p className="wish-empty">Chưa có lời chúc nào. Hãy là người đầu tiên gửi lời chúc nhé!</p>
        ) : (
          <ol className="wish-list" aria-live="polite">
            <AnimatePresence initial={false}>
              {list.map((w, i) => (
                <motion.li
                  key={w.id}
                  layout
                  className="wish"
                  initial={{ opacity: 0, y: -14, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.5, delay: Math.min(i, 8) * 0.04 }}
                >
                  <div className="wish-top">
                    <span className="wish-avatar" aria-hidden="true">{(w.name || '?').trim().split(/\s+/).pop()[0]?.toUpperCase()}</span>
                    <div className="wish-who">
                      <span className="wish-name">{w.name}</span>
                      <span className="wish-meta">{[w.side, fmtTime(w.time)].filter(Boolean).join(' · ')}</span>
                    </div>
                  </div>
                  {w.wish && <p className="wish-text">{w.wish}</p>}
                  {w.performance && (
                    <p className="wish-perf">
                      {PERF_TYPES[w.performance.type]?.emoji} {PERF_TYPES[w.performance.type]?.verb}: <b>{w.performance.title}</b>
                    </p>
                  )}
                </motion.li>
              ))}
            </AnimatePresence>
          </ol>
        )}
      </div>
    </Reveal>
  );
}
