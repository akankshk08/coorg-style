import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP, MOTION_OK } from '../../lib/gsap.js';
import { ceremonyStart, display, isDateValid } from '../../lib/wedding.js';
import Mist from '../decor/Mist.jsx';
import Photo from '../decor/Photo.jsx';

function remaining() {
  const ms = Math.max(0, ceremonyStart.getTime() - Date.now());
  return {
    done: ms === 0,
    days: Math.floor(ms / 86400000),
    hours: Math.floor(ms / 3600000) % 24,
    minutes: Math.floor(ms / 60000) % 60,
    seconds: Math.floor(ms / 1000) % 60,
  };
}

const pad = (n) => String(n).padStart(2, '0');

/** Each number re-mounts (via key) when it changes, which plays a short CSS roll-in. */
function Unit({ value, label }) {
  const text = label === 'Days' ? String(value) : pad(value);
  return (
    <div className="unit">
      <span className="unit__num">
        <span key={text} className="unit__val">
          {text}
        </span>
      </span>
      <span className="unit__label">{label}</span>
    </div>
  );
}

/** Scene 9 — live countdown to the configured ceremony time. */
export default function WeddingCountdown() {
  const root = useRef(null);
  const [t, setT] = useState(remaining);

  useEffect(() => {
    if (!isDateValid) return undefined;
    const id = setInterval(() => setT(remaining()), 1000);
    return () => clearInterval(id);
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          '.countdown__bg img',
          { scale: 1.2 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        );
        gsap
          .timeline({ scrollTrigger: { trigger: root.current, start: 'top 60%' } })
          .from('.countdown h2', { opacity: 0, y: 26, duration: 1.2 })
          .from('.unit', { opacity: 0, y: 30, stagger: 0.12, duration: 1 }, '-=0.6')
          .from('.countdown__date', { opacity: 0, duration: 1 }, '-=0.4');
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="countdown" aria-labelledby="countdown-title">
      <div className="countdown__bg">
        <Photo src="estate-landscape.webp" alt="" position="40% center" />
      </div>
      <div className="countdown__shade" />
      <Mist className="mist--soft" />
      <div className="countdown__content">
        <h2 id="countdown-title">Counting Down to Forever</h2>
        {!isDateValid ? (
          <p className="countdown__done">The date will be announced soon.</p>
        ) : t.done ? (
          <p className="countdown__done">The celebration has begun. Thank you for being part of our story.</p>
        ) : (
          <div className="units" role="timer" aria-label={`Time remaining until ${display.longDate}`}>
            <Unit value={t.days} label="Days" />
            <Unit value={t.hours} label="Hours" />
            <Unit value={t.minutes} label="Minutes" />
            <Unit value={t.seconds} label="Seconds" />
          </div>
        )}
        <p className="countdown__date eyebrow">
          <span className="nowrap">{display.dayName}</span> ·{' '}
          <span className="nowrap">{display.longDate}</span> · <span className="nowrap">{display.time}</span>
        </p>
      </div>
    </section>
  );
}
