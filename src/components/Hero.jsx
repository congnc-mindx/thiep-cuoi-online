import { motion, useScroll, useTransform } from 'framer-motion';
import { wedding } from '../config';
import { asset, shortDate } from '../lib/util';

const ease = [0.22, 0.8, 0.24, 1];
const item = d => ({
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 1, ease, delay: d } },
});

// Bìa toàn màn hình: ảnh cưới phóng chậm (Ken Burns) + tên, ngày.
export default function Hero({ ready }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 160]);
  const fade = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section className="hero" id="home">
      <motion.div className="hero-media" style={{ y }}>
        <motion.img
          src={asset(wedding.hero)}
          alt={`Ảnh cưới ${wedding.groom} và ${wedding.bride}`}
          style={{ objectPosition: wedding.heroFocus }}
          fetchpriority="high"
          initial={{ scale: 1.18 }}
          animate={ready ? { scale: 1.02 } : { scale: 1.18 }}
          transition={{ duration: 9, ease: 'easeOut' }}
        />
      </motion.div>
      <div className="hero-shade" />

      <motion.div className="hero-content" style={{ opacity: fade }} initial="hidden" animate={ready ? 'show' : 'hidden'}>
        <motion.p className="hero-eyebrow" variants={item(0.1)}>Save the date</motion.p>
        <motion.h1 className="hero-names" variants={item(0.25)}>
          <span>{wedding.groom}</span>
          <i className="amp">&amp;</i>
          <span>{wedding.bride}</span>
        </motion.h1>
        <motion.div className="hero-line" variants={item(0.45)} />
        <motion.p className="hero-date" variants={item(0.55)}>{shortDate()}</motion.p>
      </motion.div>

      <a className="scroll-hint" href="#loimoi" aria-label="Cuộn xuống xem thiệp"><span /></a>
    </section>
  );
}
