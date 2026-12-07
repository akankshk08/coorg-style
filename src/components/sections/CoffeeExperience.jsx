import { useRef } from 'react';
import { gsap, useGSAP, MOTION_OK } from '../../lib/gsap.js';
import { weddingDetails as w } from '../../config/wedding.js';
import CoffeeSprig from '../decor/CoffeeSprig.jsx';
import Ornament from '../decor/Ornament.jsx';

function CoffeeCup() {
  return (
    <svg className="cup" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <path className="cup__steam" d="M48 40 C40 30 56 24 48 12" />
      <path className="cup__steam cup__steam--2" d="M62 42 C54 30 70 24 62 10" />
      <path className="cup__steam cup__steam--3" d="M76 40 C68 30 84 24 76 14" />
      <path
        d="M28 52 H96 C96 80 84 96 62 96 C40 96 28 80 28 52Z"
        fill="rgba(196,161,106,0.1)"
        stroke="#C4A16A"
        strokeWidth="1.5"
      />
      <path d="M96 60 C110 60 110 80 92 80" fill="none" stroke="#C4A16A" strokeWidth="1.5" />
      <ellipse cx="62" cy="104" rx="44" ry="6" fill="none" stroke="#C4A16A" strokeWidth="1.2" />
      <ellipse cx="62" cy="54" rx="30" ry="3" fill="#68432E" />
    </svg>
  );
}

/** Scene 8 — the coffee-and-celebration interlude. Details are editable in the config. */
export default function CoffeeExperience() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap
          .timeline({ scrollTrigger: { trigger: root.current, start: 'top 70%' } })
          .from('.cup', { opacity: 0, y: 30, duration: 1.2 })
          .from('.coffee__head > *', { opacity: 0, y: 24, stagger: 0.15, duration: 1.1 }, '-=0.6')
          .from('.coffee__list > div', { opacity: 0, y: 20, stagger: 0.12, duration: 1 }, '-=0.5');
        gsap.fromTo(
          '.coffee__sprig--l',
          { x: -40, rotate: -10 },
          {
            x: 0,
            rotate: 0,
            ease: 'none',
            scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'center center', scrub: true },
          },
        );
        gsap.fromTo(
          '.coffee__sprig--r',
          { x: 40, rotate: 10 },
          {
            x: 0,
            rotate: 0,
            ease: 'none',
            scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'center center', scrub: true },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="coffee" aria-labelledby="coffee-title">
      <CoffeeSprig className="coffee__sprig coffee__sprig--l" />
      <CoffeeSprig className="coffee__sprig coffee__sprig--r" flip />
      <div className="coffee__head">
        <CoffeeCup />
        <h2 id="coffee-title">A Little Coffee, A Lot of Love</h2>
        <p>Celebrate with freshly brewed coffee, delicious food and beautiful memories.</p>
        <Ornament />
      </div>
      <dl className="coffee__list">
        {w.celebration.map((item) => (
          <div key={item.label}>
            <dt>{item.label}</dt>
            <dd>{item.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
