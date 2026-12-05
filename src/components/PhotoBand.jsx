import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

// Dải ảnh toàn chiều ngang, ảnh trôi chậm theo cuộn (parallax) + một câu chữ.
export default function PhotoBand({ src, quote, focus = '50% 40%' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-14%', '14%']);
  return (
    <figure className="photo-band" ref={ref}>
      <motion.img src={src} alt="" loading="lazy" decoding="async" style={{ y, objectPosition: focus }} />
      {quote && (
        <motion.figcaption
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1 }}
        >
          {quote}
        </motion.figcaption>
      )}
    </figure>
  );
}
