import { useRef } from 'react';
import { gsap, useGSAP, MOTION_OK } from '../../lib/gsap.js';
import Photo from '../decor/Photo.jsx';

const highlights = [
  { title: 'The Setting', text: 'A beautiful celebration surrounded by nature.' },
  { title: 'The Moments', text: 'Warm conversations, laughter and unforgettable memories.' },
  { title: 'The Celebration', text: 'A joyful gathering with family and friends.' },
];

/** Scene 7 — the atmosphere: one immersive aisle photograph and three quiet highlights. */
export default function WeddingExperience() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          '.experience__photo img',
          { scale: 1.25, yPercent: -6 },
          {
            scale: 1.05,
            yPercent: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: '.experience__photo',
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
        gsap.from('.experience__heading > *', {
          opacity: 0,
          y: 30,
          stagger: 0.15,
          scrollTrigger: { trigger: '.experience__photo', start: 'top 50%' },
        });
        gsap.from('.highlight', {
          opacity: 0,
          y: 30,
          stagger: 0.2,
          scrollTrigger: { trigger: '.highlights', start: 'top 80%' },
        });
        gsap.from('.highlight__rule', {
          scaleX: 0,
          transformOrigin: 'left center',
          stagger: 0.2,
          duration: 1.4,
          scrollTrigger: { trigger: '.highlights', start: 'top 80%' },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="experience" aria-labelledby="experience-title">
      <div className="experience__photo">
        <Photo
          src="wedding-aisle.webp"
          alt="A burlap aisle lined with lanterns and wooden chairs leading to a coffee-cherry floral arch beside the estate house"
          position="45% center"
        />
        <div className="experience__shade" />
        <div className="experience__heading">
          <p className="eyebrow">The Plantation Wedding</p>
          <h2 id="experience-title">An evening among the coffee trees</h2>
        </div>
      </div>
      <ul className="highlights">
        {highlights.map((h, i) => (
          <li key={h.title} className="highlight">
            <span className="highlight__num">0{i + 1}</span>
            <span className="highlight__rule" aria-hidden="true" />
            <h3>{h.title}</h3>
            <p>{h.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
