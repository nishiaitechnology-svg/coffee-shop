import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import PhilosophySection from './components/PhilosophySection';
import SignatureCollection from './components/SignatureCollection';
import MatchaRitual from './components/MatchaRitual';
import VisitCafeSection from './components/VisitCafeSection';
import KoriAssistant from './components/KoriAssistant';
import { SIGNATURE_DRINKS } from './data/cafeData';

export default function App() {
  const [activeDrinkId, setActiveDrinkId] = useState(SIGNATURE_DRINKS[0].id);

  return (
    <div className="min-h-screen bg-[#100D0B] text-[#D5C2A5]">
      <Navbar />
      <main>
        <HeroSection activeDrinkId={activeDrinkId} onSelectDrink={setActiveDrinkId} />
        <PhilosophySection />
        <SignatureCollection activeDrinkId={activeDrinkId} onSelectDrink={setActiveDrinkId} />
        <MatchaRitual />
        <VisitCafeSection />
      </main>
      <KoriAssistant onSelectDrink={setActiveDrinkId} />
    </div>
  );
}
