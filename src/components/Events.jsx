import { MapPin } from 'lucide-react';
import { events, dayInfo, hh, mapLink, pad } from '../lib/util';
import Reveal from './Reveal';
import { Use } from './Ornaments';

// Thẻ từng buổi: giờ, thứ, ngày, ngày âm lịch, địa điểm, nút bản đồ.
export default function Events() {
  return (
    <section className="block" id="sukien">
      <Reveal as="h2" className="section-title">Sự kiện cưới</Reveal>
      <div className="events">
        {events.map((ev, i) => {
          const d = dayInfo(ev.day);
          return (
            <Reveal as="article" className="paper-card event-card" key={ev.id || ev.day} delay={i * 0.08}>
              <h3 className="card-title">{ev.name}</h3>
              <p className="event-lead">Sẽ diễn ra vào lúc</p>
              <p className="event-time">{hh(ev.time)}</p>
              <div className="date-row">
                <span>{d.weekday}</span>
                <b>{pad(d.d)}</b>
                <span>Tháng {d.m}</span>
              </div>
              <p className="event-year">{d.y}</p>
              <p className="event-lunar">(Tức ngày {d.lunarText})</p>
              <div className="event-venue">
                <small>Địa điểm</small>
                <h4>{ev.venue}</h4>
                {ev.addr && <p>{ev.addr}</p>}
              </div>
              <a className="btn" href={mapLink(ev)} target="_blank" rel="noopener noreferrer">
                <MapPin size={15} strokeWidth={1.8} /> Xem bản đồ
              </a>
              <Use id="sprig" className={'card-sprig' + (i % 2 ? '' : ' card-sprig--l')} />
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
