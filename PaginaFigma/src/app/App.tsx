import { HeroSection } from './components/HeroSection';
import { InfoGeneralSection } from './components/InfoGeneralSection';
import { CicloVidaSection } from './components/CicloVidaSection';
import { DanosSection } from './components/DanosSection';
import { ControlSection } from './components/ControlSection';
import { RecursosSection } from './components/RecursosSection';
import { ContactoSection } from './components/ContactoSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      <InfoGeneralSection />
      <CicloVidaSection />
      <DanosSection />
      <ControlSection />
      <RecursosSection />
      <ContactoSection />
      <Footer />
    </div>
  );
}
