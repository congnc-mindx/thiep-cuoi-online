import { useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useDragControls } from 'framer-motion';
import { Copy, Check, Download, X } from 'lucide-react';
import { wedding } from '../config';
import { asset } from '../lib/util';
import { Use } from './Ornaments';

const slug = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').replace(/\s+/g, '-');

function QrCard({ g }) {
  const [ok, setOk] = useState(null); // null đang tải, true có ảnh, false không có
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(g.account); setCopied(true); setTimeout(() => setCopied(false), 1800); }
    catch { window.prompt('Số tài khoản', g.account); }
  };
  return (
    <div className="qr-card">
      <h3>{g.role} · <b>{g.name}</b></h3>
      <div className="qr-frame">
        {ok === false
          ? <span className="qr-empty">Mã QR sẽ được cập nhật</span>
          : <img src={asset(g.qr)} alt={'Mã QR mừng cưới của ' + g.name} onLoad={() => setOk(true)} onError={() => setOk(false)} />}
      </div>
      {g.bank && <p className="qr-bank">{g.bank}</p>}
      {g.account && <p className="qr-acc">{g.account}</p>}
      {g.holder && <p className="qr-holder">{g.holder}</p>}
      <div className="qr-actions">
        {ok && <a className="mini" href={asset(g.qr)} download={'QR-mung-cuoi-' + slug(g.name) + '.jpg'}><Download size={13} /> Lưu QR</a>}
        {g.account && <button type="button" className="mini" onClick={copy}>{copied ? <><Check size={13} /> Đã sao chép</> : <><Copy size={13} /> Sao chép STK</>}</button>}
      </div>
    </div>
  );
}

// Hộp quà mừng: phong bì rung rinh, nhấn vào mới hiện mã QR cho tế nhị.
//  - Điện thoại/tablet: bảng QR trượt từ dưới lên (kéo xuống để đóng).
//  - Máy tính: hộp thoại giữa màn hình.
export default function GiftBox() {
  const [open, setOpen] = useState(false);
  const drag = useDragControls();
  const list = wedding.gifts || [];
  if (!list.length) return null;

  return (
    <div className="gift">
      <h2 className="section-title">Hộp quà mừng</h2>
      <p className="gift-lead">Gửi lời chúc phúc đến cô dâu chú rể</p>

      <div className="gift-env">
        <button type="button" className="envelopes" onClick={() => setOpen(true)} aria-haspopup="dialog" aria-label="Mở hộp quà mừng">
          <span className="envelope envelope--back"><span className="flap" /></span>
          <span className="envelope envelope--front"><span className="flap" /><Use id="branch" className="env-sprig" /></span>
          <span className="sparkle s1">✦</span><span className="sparkle s2">✦</span><span className="sparkle s3">✦</span>
        </button>
        <p className="gift-hint">Nhấn để mở</p>
      </div>

      <p className="gift-thanks">Sự hiện diện của quý khách là niềm vinh hạnh của gia đình chúng tôi!</p>

      {createPortal(<AnimatePresence>
        {open && (
          <motion.div className="sheet-backdrop" onClick={() => setOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div
              className="sheet"
              role="dialog"
              aria-modal="true"
              aria-labelledby="giftTitle"
              data-lenis-prevent
              onClick={e => e.stopPropagation()}
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 34 }}
              drag="y"
              dragControls={drag}
              dragListener={false}
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0, bottom: 0.6 }}
              onDragEnd={(_, info) => { if (info.offset.y > 120 || info.velocity.y > 600) setOpen(false); }}
            >
              <div className="sheet-drag" onPointerDown={e => drag.start(e)}>
                <span className="sheet-grip" aria-hidden="true" />
                <div className="sheet-head">
                  <h2 id="giftTitle">Hộp quà mừng</h2>
                  <button type="button" className="close" onClick={() => setOpen(false)} onPointerDown={e => e.stopPropagation()} aria-label="Đóng"><X size={20} /></button>
                </div>
              </div>
              <div className="qr-list">{list.map(g => <QrCard key={g.name} g={g} />)}</div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>, document.body)}
    </div>
  );
}
