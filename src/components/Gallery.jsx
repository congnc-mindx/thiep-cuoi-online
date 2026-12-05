import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Autoplay, Pagination, Keyboard, A11y } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import { photos } from '../lib/util';
import Reveal from './Reveal';
import Img from './Img';
import PhotoLightbox from './PhotoLightbox';

// Album: coverflow 3D vuốt/kéo được, tự chạy; bấm ảnh để xem lớn.
export default function Gallery() {
  const [index, setIndex] = useState(-1);
  const many = photos.length > 1;
  const slides = many ? Array.from({ length: Math.max(photos.length, 8) }, (_, i) => i % photos.length) : [0];

  return (
    <section className="block block--wide" id="album">
      <Reveal as="h2" className="section-title">Album ảnh</Reveal>
      <Reveal as="p" className="section-sub">Những khoảnh khắc của chúng mình</Reveal>

      <Reveal className="coverflow">
        <Swiper
          modules={[EffectCoverflow, Autoplay, Pagination, Keyboard, A11y]}
          effect="coverflow"
          centeredSlides
          grabCursor
          loop={many}
          slidesPerView="auto"
          speed={900}
          keyboard={{ enabled: true }}
          autoplay={many ? { delay: 3000, disableOnInteraction: false, pauseOnMouseEnter: true } : false}
          pagination={many ? { clickable: true, dynamicBullets: true } : false}
          coverflowEffect={{ rotate: 28, stretch: 0, depth: 180, modifier: 1, slideShadows: false }}
          a11y={{ prevSlideMessage: 'Ảnh trước', nextSlideMessage: 'Ảnh sau' }}
        >
          {slides.map((pi, i) => (
            <SwiperSlide key={i} className="cf-slide">
              <button type="button" onClick={() => setIndex(pi)} aria-label={`Xem ảnh ${pi + 1}`}>
                <Img src={photos[pi]} loading={i < 4 ? 'eager' : 'lazy'} draggable="false" />
              </button>
            </SwiperSlide>
          ))}
        </Swiper>
      </Reveal>

      <PhotoLightbox index={index} onClose={() => setIndex(-1)} />
    </section>
  );
}
