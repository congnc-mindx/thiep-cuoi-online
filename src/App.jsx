import { useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { wedding } from './config';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { asset } from './lib/util';
import { watchWishes } from './lib/db';
import { SvgDefs, Use } from './components/Ornaments';
import Opening from './components/Opening';
import Hero from './components/Hero';
import Invitation from './components/Invitation';
import PhotoBand from './components/PhotoBand';
import Events from './components/Events';
import Schedule from './components/Schedule';
import Countdown from './components/Countdown';
import Gallery from './components/Gallery';
import RsvpForm from './components/RsvpForm';
import Wishes from './components/Wishes';
import Moments from './components/Moments';
import { BottomNav, MusicButton, Footer } from './components/Chrome';

function useWishes() {
  const [wishes, setWishes] = useState([]);
  const [status, setStatus] = useState('loading');
  useEffect(() => watchWishes(
    list => { setWishes(list); setStatus('ready'); },
    err => { console.error(err); setStatus('error'); },
  ), []);
  return { wishes, status };
}

// Cuộn mượt kiểu "quán tính" bằng Lenis (chỉ bật sau khi mở thiệp, tắt nếu máy giảm chuyển động).
function useSmoothScroll(enabled) {
  useEffect(() => {
    if (!enabled || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // lerp cao = bám theo tay nhanh, chỉ làm mềm nhẹ cú cuộn (không trôi quán tính dài).
    const lenis = new Lenis({
      lerp: 0.2,
      wheelMultiplier: 1,
      smoothWheel: true,
      syncTouch: false,
      gestureOrientation: 'vertical',
      anchors: { offset: -12 },
      prevent: node => !!node.closest?.('.yarl__root, .sheet, .wishes-scroll, [data-lenis-prevent]'),
    });
    let id = requestAnimationFrame(function raf(t) { lenis.raf(t); id = requestAnimationFrame(raf); });
    return () => { cancelAnimationFrame(id); lenis.destroy(); };
  }, [enabled]);
}

function useMusic() {
  const audio = useRef(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const list = [].concat(wedding.music.src).map(asset);
    let i = 0, wantPlay = false;
    const a = new Audio(list[0]);
    a.loop = true; a.volume = 0.4; a.preload = 'none';
    // File đầu không có (404) thì chuyển sang file kế tiếp.
    a.onerror = () => {
      if (i >= list.length - 1) return;
      a.src = list[++i];
      if (wantPlay) a.play().catch(() => {});
    };
    a.addEventListener('play', () => { wantPlay = true; });
    a.wantPlay = () => { wantPlay = true; };
    a.onplay = () => setPlaying(true);
    a.onpause = () => setPlaying(false);
    audio.current = a;
    const hide = () => { if (document.hidden) a.pause(); };
    document.addEventListener('visibilitychange', hide);
    return () => { a.pause(); document.removeEventListener('visibilitychange', hide); };
  }, []);
  const play = () => { audio.current?.wantPlay(); audio.current?.play().catch(() => {}); };
  const toggle = () => (audio.current?.paused ? play() : audio.current?.pause());
  return { playing, play, toggle };
}

export default function App() {
  const [opened, setOpened] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const music = useMusic();
  const { wishes, status } = useWishes();
  useSmoothScroll(opened);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.6);
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  const onOpen = step => {
    if (step === 'start') music.play();
    else { setOpened(true); window.scrollTo(0, 0); }
  };

  return (
    <MotionConfig reducedMotion="user">
      <SvgDefs />
      <div className="backdrop" aria-hidden="true" style={{ backgroundImage: `url(${asset('assets/backdrop.jpg')})` }} />
      <Opening open={opened} onOpen={onOpen} />

      <div className="page">
        <Use id="branch" className="bg-branch bg-branch--l" />
        <Use id="branch" className="bg-branch bg-branch--r" />
        <main>
          <Hero ready={opened} />
          <Invitation />
          {wedding.bands[0] && <PhotoBand src={asset(wedding.bands[0].src)} quote={wedding.bands[0].quote} focus={wedding.heroFocus} />}
          <Events />
          <Schedule />
          <Countdown />
          <Gallery />
          {wedding.bands[1] && <PhotoBand src={asset(wedding.bands[1].src)} quote={wedding.bands[1].quote} focus="50% 45%" />}
          <section className="block" id="rsvp">
            <RsvpForm />
            <Wishes wishes={wishes} status={status} />
          </section>
          <Moments />
        </main>
        <Footer />
      </div>

      {opened && <MusicButton playing={music.playing} onToggle={music.toggle} lifted={scrolled} />}
      <BottomNav show={opened && scrolled} />
    </MotionConfig>
  );
}
