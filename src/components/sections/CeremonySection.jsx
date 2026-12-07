import { useRef } from 'react';
import { MapPin } from 'lucide-react';
import { gsap, useGSAP, MOTION_OK } from '../../lib/gsap.js';
import { weddingDetails as w } from '../../config/wedding.js';
import { display, mapsUrl } from '../../lib/wedding.js';
import CoffeeSprig from '../decor/CoffeeSprig.jsx';
import Lantern from '../decor/Lantern.jsx';
import Ornament from '../decor/Ornament.jsx';
import Photo from '../decor/Photo.jsx';

/** Scene 6 — the ceremony details on cream paper over rustic wood. */
export default function CeremonySection() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          '.ceremony__main',
          { clipPath: 'inset(100% 0 0 0)' },
          {
            clipPath: 'inset(0% 0 0 0)',
            duration: 1.6,
            ease: 'expo.inOut',
            scrollTrigger: { trigger: '.ceremony__photos', start: 'top 75%' },
          },
        );
        gsap.from('.ceremony__inset', {
          opacity: 0,
          y: 60,
          duration: 1.4,
          scrollTrigger: { trigger: '.ceremony__photos', start: 'top 55%' },
        });
        gsap.to('.ceremony__inset', {
          yPercent: -12,
          ease: 'none',
          scrollTrigger: {
            trigger: '.ceremony__photos',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
        gsap
          .timeline({ scrollTrigger: { trigger: '.ceremony__card', start: 'top 80%' } })
          .from('.ceremony__card', { opacity: 0, y: 40, duration: 1.2 })
          .from('.ceremony__card .reveal', { opacity: 0, y: 16, stagger: 0.1, duration: 0.9 }, '-=0.6')
          .from('.ceremony__card .lantern', { opacity: 0, y: -20, stagger: 0.2, duration: 1 }, '-=1');
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="ceremony wood-bg" aria-labelledby="ceremony-title">
      <div className="ceremony__photos">
        <figure className="ceremony__main">
          <Photo
            src="plantation-mandap.webp"
            alt="A wooden mandap draped in ivory fabric and coffee cherries, with lanterns and barrels lining the aisle"
            position="50% center"
          />
        </figure>
        <figure className="ceremony__inset">
          <Photo
            src="outdoor-ceremony.webp"
            alt="A rustic floral arch with two chairs facing the misty coffee hills, burlap aisle in front"
            position="45% center"
          />
        </figure>
      </div>

      <div className="ceremony__card paper">
        <Lantern className="ceremony__lantern ceremony__lantern--l" />
        <Lantern className="ceremony__lantern ceremony__lantern--r" />
        <CoffeeSprig tone="brown" className="ceremony__sprig reveal" />
        <h2 className="ceremony__title reveal" id="ceremony-title">
          The Wedding Ceremony
        </h2>
        <Ornament className="reveal" />
        <dl className="details">
          <div className="reveal">
            <dt>Date</dt>
            <dd>
              {display.dayName}, {display.longDate}
            </dd>
          </div>
          <div className="reveal">
            <dt>Time</dt>
            <dd>{display.time}</dd>
          </div>
          <div className="reveal">
            <dt>Venue</dt>
            <dd>
              <strong>{w.venueName}</strong>
              <span className="details__addr">{w.venueAddress}</span>
            </dd>
          </div>
        </dl>
        <a className="btn btn--brown reveal" href={mapsUrl} target="_blank" rel="noopener noreferrer">
          <MapPin size={18} strokeWidth={1.5} aria-hidden="true" />
          View on Google Maps
        </a>
      </div>
    </section>
  );
}
