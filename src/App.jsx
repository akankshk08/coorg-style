import { useEffect, useState } from 'react';
import { ScrollTrigger } from './lib/gsap.js';
import { warnAboutPlaceholders } from './lib/wedding.js';
import OpeningScene from './components/sections/OpeningScene.jsx';
import InvitationReveal from './components/sections/InvitationReveal.jsx';
import CoupleHero from './components/sections/CoupleHero.jsx';
import OurStory from './components/sections/OurStory.jsx';
import PlantationSection from './components/sections/PlantationSection.jsx';
import CeremonySection from './components/sections/CeremonySection.jsx';
import WeddingExperience from './components/sections/WeddingExperience.jsx';
import CoffeeExperience from './components/sections/CoffeeExperience.jsx';
import WeddingCountdown from './components/sections/WeddingCountdown.jsx';
import FinalInvitation from './components/sections/FinalInvitation.jsx';

export default function App() {
  const [opened, setOpened] = useState(false);

  useEffect(warnAboutPlaceholders, []);

  // Lock scrolling behind the cover until the guest opens the invitation.
  useEffect(() => {
    document.documentElement.classList.toggle('is-locked', !opened);
    if (opened) {
      window.scrollTo(0, 0);
      document.getElementById('invitation')?.focus({ preventScroll: true });
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }
  }, [opened]);

  return (
    <>
      {!opened && <OpeningScene onOpen={() => setOpened(true)} />}
      <main aria-hidden={!opened} inert={!opened}>
        <InvitationReveal opened={opened} />
        <CoupleHero />
        <OurStory />
        <PlantationSection />
        <CeremonySection />
        <WeddingExperience />
        <CoffeeExperience />
        <WeddingCountdown />
        <FinalInvitation />
      </main>
    </>
  );
}
