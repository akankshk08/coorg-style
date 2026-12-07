import { useEffect, useRef, useState } from 'react';
import { CalendarPlus, MapPin, MessageCircle } from 'lucide-react';
import { gsap, useGSAP, MOTION_OK } from '../../lib/gsap.js';
import { weddingDetails as w } from '../../config/wedding.js';
import { downloadIcs, googleCalendarUrl, mapsUrl, rsvpUrl } from '../../lib/wedding.js';
import CoffeeSprig from '../decor/CoffeeSprig.jsx';
import Photo from '../decor/Photo.jsx';

/** Scene 10 — the closing screen with RSVP, directions and add-to-calendar. */
export default function FinalInvitation() {
  const root = useRef(null);
  const menuRef = useRef(null);
  const [calOpen, setCalOpen] = useState(false);

  // Close the calendar menu on outside tap or Escape.
  useEffect(() => {
    if (!calOpen) return undefined;
    const onDown = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setCalOpen(false);
    };
    const onKey = (e) => e.key === 'Escape' && setCalOpen(false);
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [calOpen]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          '.final__bg img',
          { scale: 1.15 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom bottom', scrub: true },
          },
        );
        gsap
          .timeline({ scrollTrigger: { trigger: '.final__content', start: 'top 80%' } })
          .from('.final__content .reveal', { opacity: 0, y: 24, stagger: 0.14, duration: 1.2 })
          .from('.final__actions > *', { opacity: 0, y: 16, stagger: 0.1, duration: 0.9 }, '-=0.5')
          .from('.final__sprig', { opacity: 0, scale: 0.8, duration: 1.6 }, '-=0.4');
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="final" aria-labelledby="final-title">
      <div className="final__bg">
        <Photo
          src="coffee-estate-sunset.webp"
          alt="The sun setting over forested hills beside a lantern-lit plantation house and rows of coffee bushes"
          position="30% center"
        />
      </div>
      <div className="final__shade" />
      <div className="final__content">
        <h2 className="final__title reveal" id="final-title">
          The Best Memories Are Made Together
        </h2>
        <p className="reveal">Your presence will make our celebration even more special.</p>
        <p className="reveal">We look forward to celebrating with you.</p>
        <p className="final__with eyebrow reveal">With love,</p>
        <p className="final__names script reveal">
          <span className="nowrap">{w.brideName}</span> <span className="amp">&amp;</span>{' '}
          <span className="nowrap">{w.groomName}</span>
        </p>

        <div className="final__actions">
          <a className="btn btn--gold" href={rsvpUrl} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={18} strokeWidth={1.5} aria-hidden="true" />
            RSVP
          </a>
          <a className="btn btn--ghost" href={mapsUrl} target="_blank" rel="noopener noreferrer">
            <MapPin size={18} strokeWidth={1.5} aria-hidden="true" />
            Get directions
          </a>
          <div className="cal" ref={menuRef}>
            <button
              type="button"
              className="btn btn--ghost"
              aria-expanded={calOpen}
              aria-controls="cal-menu"
              onClick={() => setCalOpen((v) => !v)}
            >
              <CalendarPlus size={18} strokeWidth={1.5} aria-hidden="true" />
              Add to calendar
            </button>
            {calOpen && (
              <div className="cal__menu" id="cal-menu">
                <a
                  href={googleCalendarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setCalOpen(false)}
                >
                  Google Calendar
                </a>
                <button
                  type="button"
                  onClick={() => {
                    downloadIcs();
                    setCalOpen(false);
                  }}
                >
                  Apple / Outlook / Other (.ics)
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      <footer className="final__foot">
        <CoffeeSprig className="final__sprig" />
        <p className="eyebrow">Coorg · Kodagu · Karnataka</p>
      </footer>
    </section>
  );
}
