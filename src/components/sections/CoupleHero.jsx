import { useRef } from 'react';
import { gsap, useGSAP, MOTION_OK } from '../../lib/gsap.js';
import { weddingDetails as w } from '../../config/wedding.js';
import { display } from '../../lib/wedding.js';
import Photo from '../decor/Photo.jsx';

/** Scene 3 — the emotional highlight: a full-screen portrait with a slow cinematic zoom. */
export default function CoupleHero() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          '.hero__img',
          { scale: 1.22 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        );
        gsap
          .timeline({ scrollTrigger: { trigger: root.current, start: 'top 45%' } })
          .from('.hero__quote', { opacity: 0, y: 24, duration: 1.4 })
          .from('.hero__names', { opacity: 0, y: 30, duration: 1.6 }, '-=0.8')
          .from('.hero__date', { opacity: 0, letterSpacing: '0.6em', duration: 1.4 }, '-=1');
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="hero" id="couple" aria-labelledby="hero-names">
      <div className="hero__img">
        <Photo
          src="couple-coffee-moment.webp"
          alt="The couple sharing a cup of coffee and a laugh on a plantation veranda at golden hour"
          position="40% 30%"
        />
      </div>
      <div className="hero__shade" />
      <div className="hero__text">
        <p className="hero__quote">“Two hearts, one beautiful journey.”</p>
        <h2 className="hero__names script" id="hero-names">
          <span className="nowrap">{w.brideName}</span> <span className="amp">&amp;</span>{' '}
          <span className="nowrap">{w.groomName}</span>
        </h2>
        <p className="hero__date eyebrow">{display.dotDate}</p>
      </div>
    </section>
  );
}
