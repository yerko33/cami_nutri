import { MotionConfig } from 'motion/react';
import { AboutCamila } from './components/AboutCamila';
import { EbookShowcase } from './components/EbookShowcase';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { LeadMagnet } from './components/LeadMagnet';
import { Navbar } from './components/Navbar';
import { StageSelector } from './components/StageSelector';
import { Testimonials } from './components/Testimonials';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="paper-grain min-h-screen bg-[#FFFBF5] text-[#2F2A26]">
        <a
          href="#contenido-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-[#3A533A] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-md focus:outline-none focus:ring-2 focus:ring-[#E88D67]"
        >
          Saltar al contenido principal
        </a>
        <Navbar />
        <main id="contenido-principal" tabIndex={-1} className="focus:outline-none">
          <Hero />
          <StageSelector />
          <EbookShowcase />
          <LeadMagnet />
          <Testimonials />
          <AboutCamila />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
