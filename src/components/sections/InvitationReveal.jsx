import { useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import { gsap, useGSAP, MOTION_OK } from '../../lib/gsap.js';
import { weddingDetails as w } from '../../config/wedding.js';
import { display } from '../../lib/wedding.js';
import CoffeeSprig from '../decor/CoffeeSprig.jsx';
import Ornament from '../decor/Ornament.jsx';
import WaxSeal from '../decor/WaxSeal.jsx';

/** Scene 2 — the handcrafted card unfolds once the guest opens the invitation. */
export default function InvitationReveal({ opened }) {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });
        tl.fromTo(
          '.card',
          { clipPath: 'inset(48% 4% 48% 4%)', scale: 0.94, opacity: 0 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1,
            opacity: 1,
            duration: 1.6,
            ease: 'expo.inOut',
            clearProps: 'clipPath',
          },
        )
          .from('.card__sprig', { opacity: 0, scale: 0.85, duration: 1.2, stagger: 0.15 }, '-=0.5')
          .from('.card .reveal', { opacity: 0, y: 18, duration: 1, stagger: 0.12 }, '-=1')
          .from(
            '.card .seal',
            { opacity: 0, scale: 1.6, rotate: -25, duration: 0.8, ease: 'back.out(1.6)' },
            '-=0.6',
          )
          .from('.invite__hint', { opacity: 0, y: -8, duration: 0.8 }, '-=0.2');
        if (opened) tl.play();
        gsap.to('.card__sprig', { rotate: '+=2', duration: 5, yoyo: true, repeat: -1, ease: 'sine.inOut' });
      });
    },
    { scope: root, dependencies: [opened], revertOnUpdate: true },
  );

  return (
    <section ref={root} className="invite" id="invitation" tabIndex={-1} aria-labelledby="invite-names">
      <div className="invite__pattern" aria-hidden="true" />
      <article className="card paper">
        <WaxSeal className="card__seal" />
        <CoffeeSprig tone="brown" className="card__sprig card__sprig--tl" />
        <CoffeeSprig tone="brown" className="card__sprig card__sprig--br" />
        <div className="card__inner">
          <p className="card__small reveal">With the blessings of our families</p>
          <p className="card__small reveal">Request the pleasure of your company</p>
          <p className="card__small reveal">at the wedding celebration of</p>
          <h2 className="card__names" id="invite-names">
            <span className="script reveal">{w.brideName}</span>
            <span className="card__amp reveal">&amp;</span>
            <span className="script reveal">{w.groomName}</span>
          </h2>
          <Ornament className="card__ornament reveal" />
          <p className="card__date reveal">
            <span>{display.dayName}</span>
            <strong>{display.longDate}</strong>
          </p>
          <p className="card__place reveal">A Coffee Plantation Wedding · Coorg</p>
        </div>
      </article>
      <a className="invite__hint" href="#couple">
        <span>Scroll to begin</span>
        <ChevronDown size={18} strokeWidth={1.4} aria-hidden="true" />
      </a>
    </section>
  );
}
