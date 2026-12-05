import Lightbox from 'yet-another-react-lightbox';
import Zoom from 'yet-another-react-lightbox/plugins/zoom';
import Counter from 'yet-another-react-lightbox/plugins/counter';
import 'yet-another-react-lightbox/styles.css';
import 'yet-another-react-lightbox/plugins/counter.css';
import { photos } from '../lib/util';

// Xem ảnh lớn: vuốt qua lại, phóng to bằng 2 ngón hoặc lăn chuột, kéo xuống để đóng.
export default function PhotoLightbox({ index, onClose }) {
  const single = photos.length < 2;
  return (
    <Lightbox
      open={index >= 0}
      index={Math.max(index, 0)}
      close={onClose}
      slides={photos.map(src => ({ src }))}
      plugins={[Zoom, Counter]}
      carousel={{ finite: single, preload: 2 }}
      animation={{ fade: 300, swipe: 450 }}
      render={single ? { buttonPrev: () => null, buttonNext: () => null } : undefined}
      controller={{ closeOnBackdropClick: true, closeOnPullDown: true }}
      styles={{ container: { backgroundColor: 'rgba(30, 22, 17, .95)' } }}
    />
  );
}
