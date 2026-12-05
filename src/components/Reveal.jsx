import { motion } from 'framer-motion';

// Hiện dần khi cuộn tới. Chỉ dùng opacity + transform (chạy trên GPU) để luôn mượt.
export default function Reveal({ as = 'div', delay = 0, y = 32, className, children, ...rest }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
