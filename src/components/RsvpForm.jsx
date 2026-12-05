import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Minus, Plus, Music, Mic, Sparkles, X } from 'lucide-react';
import { events, photoAt, readJSON, writeJSON, recipient, PERF_TYPES } from '../lib/util';
import { submitRsvp, hasFirebase } from '../lib/db';
import Reveal from './Reveal';

const SAVED = 'thiep-cuoi-v2-rsvp';
const SIDES = ['Nhà trai', 'Nhà gái', 'Cả hai'];
const PERF_ICONS = { none: X, music: Music, speech: Mic, other: Sparkles };
const DURATIONS = [3, 5, 10, 15];

const blank = {
  name: recipient,
  side: '',
  attendance: '',
  guests: 1,
  wish: '',
  performance: { type: 'none', title: '', performers: '', duration: 5, eventId: events[0].id, note: '' },
};

const open = { initial: { opacity: 0, height: 0 }, animate: { opacity: 1, height: 'auto' }, exit: { opacity: 0, height: 0 }, transition: { duration: 0.35 } };

export default function RsvpForm() {
  const saved = readJSON(SAVED, null);
  const [f, setF] = useState(() => (saved ? { ...blank, ...saved, performance: { ...blank.performance, ...saved.performance } } : blank));
  const [state, setState] = useState(saved ? 'saved' : 'idle'); // idle | sending | done | saved | error
  const [err, setErr] = useState('');

  const set = (k, v) => setF(p => ({ ...p, [k]: v }));
  const setPerf = (k, v) => setF(p => ({ ...p, performance: { ...p.performance, [k]: v } }));
  const coming = f.attendance === 'yes';
  const perf = f.performance;
  const performing = coming && perf.type !== 'none';

  async function onSubmit(e) {
    e.preventDefault();
    if (!f.name.trim()) return setErr('Bạn nhập tên giúp chúng mình nhé.');
    if (!f.side) return setErr('Bạn chọn mình là khách của nhà trai hay nhà gái nhé.');
    if (!f.attendance) return setErr('Bạn cho chúng mình biết có tham dự được không nhé.');
    if (performing && !perf.title.trim()) return setErr(perf.type === 'speech' ? 'Bạn ghi chủ đề phát biểu nhé.' : 'Bạn ghi tên tiết mục / bài hát nhé.');
    setErr('');
    const data = {
      name: f.name.trim().slice(0, 100),
      side: f.side,
      attendance: f.attendance,
      guests: coming ? Math.min(10, Math.max(1, f.guests | 0)) : 0,
      wish: f.wish.trim().slice(0, 1500),
      invitee: recipient,
      performance: performing
        ? {
            type: perf.type,
            title: perf.title.trim().slice(0, 120),
            performers: perf.performers.trim().slice(0, 120),
            duration: perf.duration | 0,
            eventId: perf.eventId,
            note: perf.note.trim().slice(0, 300),
          }
        : { type: 'none', title: '', performers: '', duration: 0, eventId: '', note: '' },
    };
    setState('sending');
    try {
      await submitRsvp(data);
      writeJSON(SAVED, { ...f, ...data, performance: performing ? data.performance : { ...blank.performance } });
      setState('done');
    } catch (e2) {
      console.error(e2);
      setState('error');
      setErr('Gửi chưa thành công, bạn kiểm tra mạng rồi thử lại nhé.');
    }
  }

  return (
    <Reveal as="article" className="paper-card form-card">
      <div className="form-photo">
        <img src={photoAt(3)} alt="" loading="lazy" decoding="async" />
      </div>
      <h2 className="card-title">Xác nhận tham dự</h2>
      <p className="card-sub">Sự hiện diện của bạn là niềm vui của chúng mình.</p>

      <form onSubmit={onSubmit} noValidate>
        <label className="field">
          <span>Tên của bạn</span>
          <input value={f.name} onChange={e => set('name', e.target.value)} autoComplete="name" maxLength={100} placeholder="Ví dụ: Anh Công" enterKeyHint="next" />
        </label>

        <div className="field">
          <span>Bạn là khách của</span>
          <div className="segmented">
            {SIDES.map(s => (
              <button type="button" key={s} className={f.side === s ? 'on' : ''} aria-pressed={f.side === s} onClick={() => set('side', s)}>{s}</button>
            ))}
          </div>
        </div>

        <div className="field">
          <span>Bạn có thể tham dự không?</span>
          <div className="choices">
            {[['yes', 'Có, mình sẽ đến', '🥂'], ['no', 'Rất tiếc, mình vắng mặt', '💌']].map(([v, label, em]) => (
              <button type="button" key={v} className={'choice' + (f.attendance === v ? ' on' : '')} aria-pressed={f.attendance === v} onClick={() => set('attendance', v)}>
                <span className="choice-em" aria-hidden="true">{em}</span>{label}
                <span className="choice-check" aria-hidden="true"><Check size={14} strokeWidth={3} /></span>
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence initial={false}>
          {coming && (
            <motion.div key="coming" className="reveal-box" {...open}>
              <div className="field">
                <span>Số người tham dự (kể cả bạn)</span>
                <div className="stepper">
                  <button type="button" aria-label="Bớt một người" onClick={() => set('guests', Math.max(1, f.guests - 1))} disabled={f.guests <= 1}><Minus size={18} /></button>
                  <output aria-live="polite"><b>{f.guests}</b> người</output>
                  <button type="button" aria-label="Thêm một người" onClick={() => set('guests', Math.min(10, f.guests + 1))} disabled={f.guests >= 10}><Plus size={18} /></button>
                </div>
              </div>

              <div className="perf-box">
                <p className="perf-head">🎶 Góp vui cùng cô dâu chú rể</p>
                <p className="perf-sub">Bạn muốn đăng ký một tiết mục âm nhạc hay phát biểu? MC sẽ sắp xếp vào chương trình.</p>
                <div className="perf-types">
                  {Object.entries(PERF_TYPES).map(([k, t]) => {
                    const Icon = PERF_ICONS[k];
                    return (
                      <button type="button" key={k} className={perf.type === k ? 'on' : ''} aria-pressed={perf.type === k} onClick={() => setPerf('type', k)}>
                        <Icon size={18} strokeWidth={1.7} />
                        <span>{t.label}</span>
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence initial={false}>
                  {performing && (
                    <motion.div key="perf" className="reveal-box" {...open}>
                      <label className="field">
                        <span>{perf.type === 'music' ? 'Tên bài hát / bản nhạc' : perf.type === 'speech' ? 'Chủ đề phát biểu' : 'Tên tiết mục'}</span>
                        <input value={perf.title} onChange={e => setPerf('title', e.target.value)} maxLength={120}
                          placeholder={perf.type === 'music' ? 'Ví dụ: Ngày đầu tiên' : perf.type === 'speech' ? 'Ví dụ: Đôi lời của bạn thân chú rể' : 'Ví dụ: Ảo thuật, nhảy, đọc thơ…'} />
                      </label>
                      <label className="field">
                        <span>Người biểu diễn</span>
                        <input value={perf.performers} onChange={e => setPerf('performers', e.target.value)} maxLength={120} placeholder="Bạn và ai nữa? (không bắt buộc)" />
                      </label>
                      {events.length > 1 && (
                        <div className="field">
                          <span>Biểu diễn ở buổi</span>
                          <div className="segmented">
                            {events.map(ev => (
                              <button type="button" key={ev.id} className={perf.eventId === ev.id ? 'on' : ''} aria-pressed={perf.eventId === ev.id} onClick={() => setPerf('eventId', ev.id)}>{ev.name}</button>
                            ))}
                          </div>
                        </div>
                      )}
                      <div className="field">
                        <span>Thời lượng dự kiến</span>
                        <div className="segmented">
                          {DURATIONS.map(m => (
                            <button type="button" key={m} className={perf.duration === m ? 'on' : ''} aria-pressed={perf.duration === m} onClick={() => setPerf('duration', m)}>{m} phút</button>
                          ))}
                        </div>
                      </div>
                      <label className="field">
                        <span>Ghi chú cho MC</span>
                        <textarea rows={2} value={perf.note} onChange={e => setPerf('note', e.target.value)} maxLength={300} placeholder="Cần beat, đàn, micro không dây…" />
                      </label>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <label className="field">
          <span>Lời nhắn cho cô dâu, chú rể</span>
          <textarea rows={3} value={f.wish} onChange={e => set('wish', e.target.value)} maxLength={1500} placeholder="Gửi đôi lời chúc phúc…" />
          <small className="counter">{f.wish.length}/1500</small>
        </label>

        {err && <p className="form-error" role="alert">{err}</p>}

        <button className="btn btn--solid btn--block" disabled={state === 'sending'}>
          {state === 'sending' ? 'Đang gửi…' : state === 'saved' || state === 'done' ? 'Cập nhật phản hồi' : 'Gửi phản hồi'}
        </button>

        <AnimatePresence>
          {(state === 'done' || state === 'saved') && (
            <motion.p className="form-ok" role="status" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              {state === 'done'
                ? f.attendance === 'yes' ? 'Cảm ơn bạn! Hẹn gặp bạn trong ngày vui nhé ♥' : 'Cảm ơn lời chúc của bạn ♥'
                : 'Bạn đã gửi phản hồi. Có thể sửa lại và gửi cập nhật nếu cần.'}
            </motion.p>
          )}
        </AnimatePresence>
        <p className="note">{hasFirebase ? 'Lời chúc và tiết mục của bạn sẽ hiện trong sổ lời chúc bên dưới.' : 'Phản hồi đang được lưu trên trình duyệt của bạn.'}</p>
      </form>
    </Reveal>
  );
}
