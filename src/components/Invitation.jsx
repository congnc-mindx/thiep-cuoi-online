import { wedding } from '../config';
import { photoAt, recipient } from '../lib/util';
import Reveal from './Reveal';
import { Use, Divider } from './Ornaments';

// Lời mời: ảnh polaroid (băng dính, dấu sáp, cành hoa khô) + thông tin hai gia đình.
export default function Invitation() {
  const fams = (wedding.families || []).filter(f => f.father || f.mother);
  return (
    <section className="block" id="loimoi">
      <Reveal as="p" className="eyebrow">The wedding of</Reveal>
      <Reveal as="h2" className="script-title" delay={0.1}>{wedding.groom} &amp; {wedding.bride}</Reveal>

      <div className="polaroid-wrap">
        <Reveal className="polaroid" y={-30}>
          <span className="tape" aria-hidden="true" />
          <img src={photoAt(1)} alt="Cô dâu và chú rể" loading="lazy" decoding="async" />
          <figcaption>Ngày mình chung đôi</figcaption>
        </Reveal>
        <Use id="sprig" className="sprig" />
        <Use id="seal" className="seal" />
      </div>

      <Reveal className="invite-text">
        <p>Trân trọng kính mời</p>
        <p className="invitee">{recipient || 'bạn và người thương'}</p>
        <p>đến chung vui cùng gia đình chúng tôi<br />trong ngày trọng đại này.</p>
      </Reveal>

      <Reveal className="paper-card families-card">
        <h2 className="card-title">Thông tin lễ cưới</h2>
        {fams.length > 0 && (
          <div className="families">
            {fams.map(f => (
              <div className="family" key={f.side}>
                <small>{f.side}</small>
                {f.father && <b>Ông {f.father}</b>}
                {f.mother && <b>Bà {f.mother}</b>}
                {f.addr && <p>{f.addr}</p>}
              </div>
            ))}
          </div>
        )}
        <p className="announce">Trân trọng báo tin<br />lễ thành hôn của con chúng tôi</p>
        <div className="couple">
          <div><small>Chú rể</small><span>{wedding.groom}</span></div>
          <i className="amp">&amp;</i>
          <div><small>Cô dâu</small><span>{wedding.bride}</span></div>
        </div>
        <Divider />
        <Use id="sprig" className="card-sprig" />
      </Reveal>
    </section>
  );
}
