import { AboutCamila } from './components/AboutCamila';
import { EbookFaq } from './components/EbookFaq';
import { EbookShowcase } from './components/EbookShowcase';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { LeadMagnet } from './components/LeadMagnet';
import { Navbar } from './components/Navbar';
import { StageSelector } from './components/StageSelector';
import { Testimonials } from './components/Testimonials';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F4F6EE] text-[#10362A]">
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[#10362A] focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#F4F6EE] focus:shadow-md focus:outline-none focus:ring-2 focus:ring-[#FFB547]"
      >
        Saltar al contenido principal
      </a>
      <Navbar />
      <main id="contenido-principal" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <StageSelector />
        <EbookShowcase />
        <Testimonials />
        <AboutCamila />
        <EbookFaq />
        <LeadMagnet />
      </main>
      <Footer />
    </div>
  );
}
