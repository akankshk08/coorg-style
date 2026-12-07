import { useRef } from 'react';
import { gsap, useGSAP, MOTION_OK } from '../../lib/gsap.js';
import { weddingDetails as w } from '../../config/wedding.js';
import CoffeeSprig from '../decor/CoffeeSprig.jsx';
import Photo from '../decor/Photo.jsx';

const images = [
  {
    src: 'couple-veranda.webp',
    alt: 'The couple sharing coffee on a wooden veranda overlooking misty coffee hills',
    position: '42% center',
  },
  {
    src: 'couple-wedding-portrait.webp',
    alt: 'The couple in wedding attire among ripe coffee cherries, the bride holding a coffee-cherry bouquet',
    position: '50% 25%',
  },
];

/** Scene 4 — editorial story chapters, alternating image and text. Text lives in the config. */
export default function OurStory() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from('.story__intro > *', {
          opacity: 0,
          y: 24,
          stagger: 0.15,
          scrollTrigger: { trigger: '.story__intro', start: 'top 80%' },
        });
        gsap.utils.toArray('.chapter').forEach((ch, i) => {
          const frame = ch.querySelector('.chapter__frame');
          const tl = gsap.timeline({ scrollTrigger: { trigger: ch, start: 'top 75%' } });
          if (frame) {
            tl.fromTo(
              frame,
              { clipPath: i % 2 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)' },
              { clipPath: 'inset(0 0% 0 0%)', duration: 1.6, ease: 'expo.inOut' },
            ).fromTo(frame.querySelector('img'), { scale: 1.3 }, { scale: 1.08, duration: 2 }, '<');
            gsap.to(frame.querySelector('img'), {
              yPercent: -6,
              ease: 'none',
              scrollTrigger: { trigger: ch, start: 'top bottom', end: 'bottom top', scrub: true },
            });
          }
          tl.from(
            ch.querySelectorAll('.chapter__text > *'),
            { opacity: 0, y: 22, stagger: 0.12, duration: 1 },
            frame ? '-=1' : 0,
          );
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="story paper-bg" aria-labelledby="story-title">
      <header className="story__intro">
        <p className="eyebrow eyebrow--brown">Our Story</p>
        <h2 id="story-title" className="display-quote">
          Some of the most beautiful stories begin with a simple moment.
        </h2>
      </header>

      {w.story.map((chapter, i) => {
        const img = images[i];
        return (
          <article
            key={chapter.number}
            className={`chapter ${i % 2 ? 'chapter--rev' : ''} ${img ? '' : 'chapter--solo'}`}
          >
            {img && (
              <figure className="chapter__frame">
                <Photo src={img.src} alt={img.alt} position={img.position} />
              </figure>
            )}
            <div className="chapter__text">
              {!img && <CoffeeSprig tone="brown" className="chapter__sprig" />}
              <span className="chapter__num" aria-hidden="true">
                {chapter.number}
              </span>
              <h3 className="chapter__title">
                <span className="sr-only">Chapter {chapter.number}: </span>
                {chapter.title}
              </h3>
              <p className="chapter__body">{chapter.text}</p>
            </div>
          </article>
        );
      })}
    </section>
  );
}
