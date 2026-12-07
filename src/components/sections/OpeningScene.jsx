import { useRef } from 'react';
import { MailOpen } from 'lucide-react';
import { gsap, useGSAP, MOTION_OK } from '../../lib/gsap.js';
import CoffeeSprig from '../decor/CoffeeSprig.jsx';
import Mist from '../decor/Mist.jsx';
import Photo from '../decor/Photo.jsx';

/** Scene 1 — full-screen cover. Clicking the button parts the mist and opens the invitation. */
export default function OpeningScene({ onOpen }) {
  const root = useRef(null);
  const leaving = useRef(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from('.opening__bg', { scale: 1.18, duration: 6, ease: 'power2.out' });
        gsap
          .timeline({ delay: 0.3 })
          .from('.opening__sprig', { opacity: 0, y: 20, rotate: -6, duration: 1.6, stagger: 0.2 })
          .from('.opening__eyebrow', { opacity: 0, y: 14, duration: 1 }, '-=1.2')
          .from('.opening__title .line', { opacity: 0, yPercent: 60, stagger: 0.18, duration: 1.4 }, '-=0.7')
          .from('.opening__sub', { opacity: 0, y: 16, duration: 1 }, '-=0.8')
          .from('.opening__btn', { opacity: 0, y: 16, duration: 1 }, '-=0.6');
      });
    },
    { scope: root },
  );

  const open = () => {
    if (leaving.current) return;
    leaving.current = true;
    const reduce = !window.matchMedia(MOTION_OK).matches;
    if (reduce) {
      onOpen();
      return;
    }
    const q = gsap.utils.selector(root.current);
    gsap
      .timeline({ onComplete: onOpen })
      .to(q('.opening__content'), { opacity: 0, y: -30, duration: 0.7, ease: 'power2.in' })
      .to(q('.opening__sprig'), { opacity: 0, duration: 0.6 }, '<')
      .to(q('.mist'), { opacity: 1, scale: 1.6, duration: 1.3, ease: 'power2.inOut' }, '<0.1')
      .to(q('.opening__bg'), { scale: 1.25, duration: 1.4, ease: 'power2.inOut' }, '<')
      .to(root.current, { opacity: 0, duration: 0.9, ease: 'power1.inOut' }, '-=0.6');
  };

  return (
    <section ref={root} className="opening" aria-label="Wedding invitation cover">
      <div className="opening__bg">
        <Photo
          src="estate-landscape.webp"
          alt="Misty hills of Coorg at dawn, a lantern-lit stone path leading through coffee plants to a plantation cottage"
          position="62% center"
          eager
        />
      </div>
      <div className="opening__shade" />
      <Mist />
      <CoffeeSprig className="opening__sprig opening__sprig--top" />
      <CoffeeSprig className="opening__sprig opening__sprig--bottom" flip />

      <div className="opening__content">
        <p className="opening__eyebrow eyebrow">Kodagu · Karnataka</p>
        <h1 className="opening__title">
          <span className="line">Amidst the</span>
          <span className="line">Misty Hills</span>
          <span className="line">of Coorg</span>
        </h1>
        <p className="opening__sub">A beautiful celebration of love awaits.</p>
        <button type="button" className="btn btn--gold opening__btn" onClick={open}>
          <MailOpen size={18} strokeWidth={1.5} aria-hidden="true" />
          Open your invitation
        </button>
      </div>
    </section>
  );
}
