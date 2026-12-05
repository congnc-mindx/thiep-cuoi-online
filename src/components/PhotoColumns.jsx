import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, FreeMode } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/free-mode';
import { photos } from '../lib/util';
import Img from './Img';

// Các cột ảnh trôi chậm liên tục (cột giữa trôi ngược chiều), kéo bằng chuột hoặc vuốt được.
// Mỗi ô có tỉ lệ cố định nên Swiper đo đúng chiều cao ngay cả khi ảnh chưa tải xong.
const RATIOS = ['3 / 4', '4 / 5', '2 / 3', '1 / 1'];

function Column({ list, reverse, speed }) {
  return (
    <Swiper
      className="marquee-col"
      modules={[Autoplay, FreeMode]}
      direction="vertical"
      slidesPerView="auto"
      spaceBetween={14}
      loop
      loopAdditionalSlides={4}
      freeMode={{ enabled: true, momentum: true, momentumRatio: 0.6 }}
      grabCursor
      speed={speed}
      autoplay={{ delay: 0, disableOnInteraction: false, reverseDirection: reverse, pauseOnMouseEnter: true }}
      observer
      observeParents
      nested
    >
      {list.map((src, i) => (
        <SwiperSlide key={src + i} className="marquee-slide" style={{ aspectRatio: RATIOS[i % RATIOS.length] }}>
          <Img src={src} loading="eager" draggable="false" />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default function PhotoColumns({ columns = 2 }) {
  // Chia ảnh cho các cột, mỗi cột ít nhất 8 ô để vòng lặp luôn đầy.
  const cols = Array.from({ length: columns }, (_, c) => {
    const own = photos.filter((_, i) => i % columns === c);
    const base = own.length ? own : photos;
    return Array.from({ length: Math.max(8, base.length) }, (_, i) => base[i % base.length]);
  });
  return (
    <div className="marquee" style={{ '--cols': columns }}>
      {cols.map((list, c) => (
        <Column key={c} list={list} reverse={c % 2 === 1} speed={c % 2 ? 9000 : 7000} />
      ))}
    </div>
  );
}
