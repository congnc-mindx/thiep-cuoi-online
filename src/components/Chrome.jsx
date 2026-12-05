import { useEffect, useState } from 'react';
import { Heart, CalendarDays, Images, Send, Gift } from 'lucide-react';
import { wedding } from '../config';

const NAV = [
  { id: 'loimoi', label: 'Thiệp', Icon: Heart },
  { id: 'lichtrinh', label: 'Lịch trình', Icon: CalendarDays },
  { id: 'album', label: 'Album', Icon: Images },
  { id: 'rsvp', label: 'Xác nhận', Icon: Send },
  { id: 'mungcuoi', label: 'Mừng cưới', Icon: Gift },
];

// Thanh điều hướng dưới đáy, kiểu ứng dụng điện thoại; tự sáng mục đang xem.
export function BottomNav({ show }) {
  const [active, setActive] = useState('');
  useEffect(() => {
    const io = new IntersectionObserver(
      entries => entries.forEach(en => en.isIntersecting && setActive(en.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    NAV.forEach(n => { const s = document.getElementById(n.id); if (s) io.observe(s); });
    return () => io.disconnect();
  }, []);
  return (
    <nav className={'bottom-nav' + (show ? ' is-shown' : '')} aria-label="Mục lục thiệp">
      {NAV.map(({ id, label, Icon }) => (
        <a key={id} href={'#' + id} className={active === id ? 'on' : ''} aria-current={active === id ? 'true' : undefined}>
          <Icon size={20} strokeWidth={1.6} />
          <span>{label}</span>
        </a>
      ))}
    </nav>
  );
}

// Nút đĩa nhạc xoay.
export function MusicButton({ playing, onToggle, lifted }) {
  return (
    <button
      type="button"
      className={'music' + (playing ? ' playing' : '') + (lifted ? ' lifted' : '')}
      onClick={onToggle}
      aria-pressed={playing}
      aria-label={playing ? 'Tắt nhạc nền' : 'Bật nhạc nền'}
      title={wedding.music.title}
    >
      <span className="disc" aria-hidden="true" />
    </button>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <p className="credit">Thiết kế bởi <span>{wedding.credit}</span></p>
    </footer>
  );
}
