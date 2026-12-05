import { wedding } from '../config';
import { asset } from '../lib/util';
import Reveal from './Reveal';
import GiftBox from './GiftBox';

// Cuối thiệp: một ảnh tĩnh (bên trái) + hộp quà mừng có QR (bên phải trên máy tính).
export default function Moments() {
  return (
    <section className="block moments" id="mungcuoi">
      <Reveal as="figure" className="moments-photo">
        <img src={asset(wedding.giftPhoto || wedding.hero)} alt={`${wedding.groom} và ${wedding.bride}`} loading="lazy" decoding="async" />
        <figcaption>
          <span className="moments-names">{wedding.groom} &amp; {wedding.bride}</span>
          <span className="moments-thanks">Thank you</span>
        </figcaption>
      </Reveal>
      <Reveal className="moments-gift" delay={0.1}>
        <GiftBox />
      </Reveal>
    </section>
  );
}
