import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AnimatedBackground } from './components/AnimatedBackground';
import { SplashScreen } from './components/SplashScreen';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Experience } from './components/Experience';
import { Achievements } from './components/Achievements';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { EducationAndExtra } from './components/EducationAndExtra';
import { Footer } from './components/Footer';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <div className="relative min-h-screen text-white font-sans selection:bg-blue-500/30">
      <AnimatePresence>
        {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      </AnimatePresence>

      <AnimatedBackground />
      <div className="grid-overlay fixed inset-0 z-[0] pointer-events-none" />

      {!showSplash && (
        <motion.main 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="relative z-10"
        >
          <Navigation />
          <Hero />
          <Achievements />
          <Experience />
          <Projects />
          <Skills />
          <EducationAndExtra />
          <Footer />
        </motion.main>
      )}
    </div>
  );
}
