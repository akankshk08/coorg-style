import { useRef } from 'react';
import { gsap, useGSAP, MOTION_OK } from '../../lib/gsap.js';
import { weddingDetails as w } from '../../config/wedding.js';
import CoffeeSprig from '../decor/CoffeeSprig.jsx';
import Mist from '../decor/Mist.jsx';
import Photo from '../decor/Photo.jsx';

/** Scene 5 — introduce the estate with full-width photography and gentle parallax. */
export default function PlantationSection() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray('.parallax img').forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -8 },
            {
              yPercent: 8,
              ease: 'none',
              scrollTrigger: {
                trigger: img.parentElement,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          );
        });
        gsap.from('.estate__title .line', {
          opacity: 0,
          yPercent: 80,
          stagger: 0.15,
          duration: 1.4,
          scrollTrigger: { trigger: '.estate__title', start: 'top 85%' },
        });
        gsap.from('.estate__copy > *', {
          opacity: 0,
          y: 24,
          stagger: 0.15,
          scrollTrigger: { trigger: '.estate__copy', start: 'top 80%' },
        });
        gsap.fromTo(
          '.estate__villa',
          { clipPath: 'inset(12% 12% 12% 12%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            ease: 'none',
            scrollTrigger: { trigger: '.estate__villa', start: 'top 90%', end: 'top 30%', scrub: true },
          },
        );
        gsap.to('.estate__sprig', {
          rotate: 4,
          y: -6,
          duration: 4,
          yoyo: true,
          repeat: -1,
          ease: 'sine.inOut',
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="estate" aria-labelledby="estate-title">
      <div className="estate__banner parallax">
        <Photo
          src="plantation-resort.webp"
          alt="A candle-lit brick path leading past coffee bushes to a glowing plantation pavilion at sunset"
          position="72% center"
        />
        <div className="estate__shade" />
        <Mist className="mist--soft" />
        <h2 className="estate__title" id="estate-title">
          <span className="line">Where Nature</span>
          <span className="line">Meets Forever</span>
        </h2>
      </div>

      <div className="estate__copy">
        <CoffeeSprig className="estate__sprig" />
        <p className="estate__lede">
          Surrounded by the breathtaking beauty of Coorg, we invite you to celebrate our special day.
        </p>
        <p className="estate__venue">
          <span className="eyebrow">The Venue</span>
          <strong>{w.venueName}</strong>
          <span>{w.venueAddress}</span>
        </p>
      </div>

      <figure className="estate__villa parallax">
        <Photo
          src="misty-villa.webp"
          alt="Morning mist rolling over the hills behind a lantern-lined path to the estate villa"
          position="58% center"
        />
        <figcaption className="eyebrow">Kodagu, Karnataka</figcaption>
      </figure>
    </section>
  );
}
