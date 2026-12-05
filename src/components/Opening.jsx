import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { wedding } from '../config';
import { asset, shortDate, recipient } from '../lib/util';
import { Use } from './Ornaments';

// Màn mở thiệp: phong bì có dấu sáp. Chạm "Mở thiệp" thì nhạc nền bắt đầu
// (trình duyệt chỉ cho phát nhạc sau một lần chạm của khách).
export default function Opening({ open, onOpen }) {
  const [flap, setFlap] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('locked', !open);
    return () => document.documentElement.classList.remove('locked');
  }, [open]);

  const handle = () => {
    if (flap) return;
    setFlap(true);
    onOpen('start');
    setTimeout(() => onOpen('done'), 900);
  };

  return (
    <AnimatePresence>
      {!open && (
        <motion.div
          className="opening"
          role="dialog"
          aria-label="Thiệp mời"
          exit={{ opacity: 0, y: '-6%', transition: { duration: 0.7, ease: [0.6, 0, 0.3, 1] } }}
        >
          <img className="opening-bg" src={asset(wedding.hero)} alt="" style={{ objectPosition: wedding.heroFocus }} />
          <div className="opening-inner">
            <motion.p className="opening-eyebrow" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              Thiệp mời cưới
            </motion.p>
            <motion.h1 className="opening-names" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
              {wedding.groom} <i className="amp">&amp;</i> {wedding.bride}
            </motion.h1>

            <motion.button
              type="button"
              className={'envelope-big' + (flap ? ' is-open' : '')}
              onClick={handle}
              initial={{ opacity: 0, scale: 0.9, rotate: -4 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ delay: 0.5, type: 'spring', stiffness: 120, damping: 14 }}
              aria-label="Mở thiệp"
            >
              <span className="env-letter">
                <small>Kính gửi</small>
                <b>{recipient || 'Quý khách'}</b>
                <em>{shortDate()}</em>
              </span>
              <span className="env-body" />
              <span className="env-flap" />
              <Use id="seal" className="env-seal" />
            </motion.button>

            <motion.button
              type="button"
              className="btn btn--light opening-btn"
              onClick={handle}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
            >
              Mở thiệp
            </motion.button>
            <p className="opening-hint">Bật âm thanh để nghe nhạc nền ♪</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
