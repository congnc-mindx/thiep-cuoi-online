import { useState } from 'react';
import { thumb } from '../lib/util';

// Ảnh dùng bản thu nhỏ cho nhẹ; thiếu bản thu nhỏ thì tự quay về ảnh gốc.
export default function Img({ src, small = true, alt = '', ...rest }) {
  const [failed, setFailed] = useState(false);
  const url = small && !failed ? thumb(src) : src;
  return (
    <img
      src={url}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => { if (url !== src) setFailed(true); }}
      {...rest}
    />
  );
}
