import { useEffect, useMemo, useState } from 'react';
import { LogOut, FileDown, Trash2, Users, Mic, MessageCircleHeart, UserX } from 'lucide-react';
import { wedding } from '../config';
import { events, fmtTime, PERF_TYPES } from '../lib/util';
import { hasFirebase, adminSignIn, adminSignOut, watchAdminUser, watchRsvps, watchWishes, deleteWish } from '../lib/db';

const csvCell = v => {
  let s = String(v ?? '');
  if (/^[=+\-@]/.test(s)) s = "'" + s; // chặn công thức khi mở bằng Excel
  return '"' + s.replace(/"/g, '""') + '"';
};
const evName = id => events.find(e => e.id === id)?.name || '';

function exportCsv(rows) {
  const head = ['Thời gian', 'Tên', 'Khách của', 'Tham dự', 'Số người', 'Tiết mục', 'Tên tiết mục', 'Người biểu diễn', 'Buổi', 'Phút', 'Ghi chú MC', 'Lời chúc', 'Link mời'];
  const body = rows.map(r => {
    const p = r.performance || {};
    const on = p.type && p.type !== 'none';
    return [fmtTime(r.time), r.name, r.side, r.attendance === 'yes' ? 'Có' : 'Không', r.guests,
      on ? PERF_TYPES[p.type]?.label : '', on ? p.title : '', on ? p.performers : '', on ? evName(p.eventId) : '', on ? p.duration : '', on ? p.note : '',
      r.wish, r.invitee].map(csvCell).join(',');
  });
  const blob = new Blob(['﻿' + [head.map(csvCell).join(','), ...body].join('\r\n')], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'phan-hoi-thiep-cuoi.csv';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

export default function Admin() {
  const [user, setUser] = useState(undefined);
  const [rows, setRows] = useState([]);
  const [wishes, setWishes] = useState([]);
  const [err, setErr] = useState('');
  const [tab, setTab] = useState('rsvp');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    if (!hasFirebase) return;
    let off = () => {};
    watchAdminUser(u => setUser(u && !u.isAnonymous ? u : null)).then(f => { off = f; });
    return () => off();
  }, []);

  useEffect(() => {
    if (!user) return;
    setErr('');
    const a = watchRsvps(setRows, e => setErr(e?.code === 'permission-denied' ? `Tài khoản ${user.email} chưa có quyền xem. Thêm email này vào firestore.rules.` : String(e?.message || e)));
    const b = watchWishes(setWishes, () => {});
    return () => { a(); b(); };
  }, [user]);

  const stats = useMemo(() => {
    const yes = rows.filter(r => r.attendance === 'yes');
    return {
      total: rows.length,
      yes: yes.length,
      guests: yes.reduce((s, r) => s + (r.guests || 1), 0),
      no: rows.length - yes.length,
      acts: rows.filter(r => r.attendance === 'yes' && r.performance?.type && r.performance.type !== 'none'),
      bySide: ['Nhà trai', 'Nhà gái', 'Cả hai'].map(s => [s, yes.filter(r => r.side === s).reduce((n, r) => n + (r.guests || 1), 0)]),
    };
  }, [rows]);

  if (!hasFirebase) {
    return <div className="admin"><div className="admin-box"><h1>Quản trị thiệp</h1><p>Chưa cấu hình Firebase trong <code>src/config.js</code>.</p></div></div>;
  }
  if (user === undefined) return <p className="admin-loading">Đang tải…</p>;
  if (!user) {
    return (
      <div className="admin">
        <div className="admin-box">
          <h1>Quản trị thiệp</h1>
          <p>{wedding.groom} &amp; {wedding.bride}</p>
          <button className="btn btn--solid" onClick={() => adminSignIn().catch(e => setErr(e.message))}>Đăng nhập bằng Google</button>
          {err && <p className="form-error">{err}</p>}
          <a className="admin-back" href="#">← Về thiệp</a>
        </div>
      </div>
    );
  }

  const shown = rows.filter(r => filter === 'all' || r.attendance === filter);

  return (
    <div className="admin">
      <header className="admin-top">
        <div><h1>Quản trị thiệp</h1><small>{user.email}</small></div>
        <button className="icon-btn" onClick={adminSignOut} aria-label="Đăng xuất"><LogOut size={18} /></button>
      </header>
      {err && <p className="form-error">{err}</p>}

      <div className="admin-stats">
        <div><Users size={18} /><b>{stats.guests}</b><span>khách sẽ đến</span></div>
        <div><MessageCircleHeart size={18} /><b>{stats.total}</b><span>phản hồi</span></div>
        <div><UserX size={18} /><b>{stats.no}</b><span>vắng mặt</span></div>
        <div><Mic size={18} /><b>{stats.acts.length}</b><span>tiết mục</span></div>
      </div>
      <p className="admin-side">{stats.bySide.map(([s, n]) => `${s}: ${n}`).join(' · ')}</p>

      <div className="admin-tabs">
        {[['rsvp', 'Phản hồi'], ['acts', 'Tiết mục'], ['wishes', 'Lời chúc']].map(([k, l]) => (
          <button key={k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{l}</button>
        ))}
        <button className="admin-csv" onClick={() => exportCsv(rows)}><FileDown size={15} /> CSV</button>
      </div>

      {tab === 'rsvp' && (
        <>
          <div className="admin-filter">
            {[['all', 'Tất cả'], ['yes', 'Sẽ đến'], ['no', 'Vắng']].map(([k, l]) => (
              <button key={k} className={filter === k ? 'on' : ''} onClick={() => setFilter(k)}>{l}</button>
            ))}
          </div>
          <ul className="admin-list">
            {shown.map(r => (
              <li key={r.id}>
                <div className="row1"><b>{r.name}</b><span className={'tag ' + r.attendance}>{r.attendance === 'yes' ? `Đến · ${r.guests} người` : 'Vắng'}</span></div>
                <small>{r.side} · {fmtTime(r.time)}{r.invitee && r.invitee !== r.name ? ` · link: ${r.invitee}` : ''}</small>
                {r.performance?.type && r.performance.type !== 'none' && (
                  <p className="perf">{PERF_TYPES[r.performance.type]?.emoji} {r.performance.title} · {evName(r.performance.eventId)} · {r.performance.duration} phút</p>
                )}
                {r.wish && <p>{r.wish}</p>}
              </li>
            ))}
            {!shown.length && <li className="empty">Chưa có phản hồi.</li>}
          </ul>
        </>
      )}

      {tab === 'acts' && events.map(ev => {
        const list = stats.acts.filter(r => (r.performance.eventId || events[0].id) === ev.id);
        const mins = list.reduce((s, r) => s + (r.performance.duration || 0), 0);
        return (
          <section key={ev.id} className="admin-acts">
            <h2>{ev.name} <small>{list.length} tiết mục · khoảng {mins} phút</small></h2>
            <ol>
              {list.map(r => (
                <li key={r.id}>
                  <b>{PERF_TYPES[r.performance.type]?.emoji} {r.performance.title}</b>
                  <span>{r.performance.performers || r.name} · {r.performance.duration} phút</span>
                  {r.performance.note && <em>MC lưu ý: {r.performance.note}</em>}
                </li>
              ))}
              {!list.length && <li className="empty">Chưa có tiết mục.</li>}
            </ol>
          </section>
        );
      })}

      {tab === 'wishes' && (
        <ul className="admin-list">
          {wishes.map(w => (
            <li key={w.id}>
              <div className="row1"><b>{w.name}</b>
                <button className="icon-btn" aria-label="Ẩn lời chúc" onClick={() => confirm(`Xoá lời chúc của ${w.name} khỏi sổ lời chúc?`) && deleteWish(w.id).catch(e => setErr(e.message))}><Trash2 size={16} /></button>
              </div>
              <small>{fmtTime(w.time)}</small>
              {w.wish && <p>{w.wish}</p>}
            </li>
          ))}
          {!wishes.length && <li className="empty">Chưa có lời chúc.</li>}
        </ul>
      )}
    </div>
  );
}
