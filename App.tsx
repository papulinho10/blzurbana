import React, { useState, useRef, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Benefits from './components/Benefits';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import ContactStrip from './components/ContactStrip';
import ServiceDetail from './components/ServiceDetail';
import ChristmasSpecial from './components/ChristmasSpecial';
import ChristmasTicker from './components/christmas/ChristmasTicker';
import { SERVICES, CHRISTMAS_MODE } from './constants';

function App() {
  const [selectedServiceId, setSelectedServiceId] = useState<number | null>(null);
  const scrollPositionRef = useRef(0);

  const handleServiceSelect = (id: number) => {
    scrollPositionRef.current = window.scrollY;
    setSelectedServiceId(id);
  };

  const handleBackToHome = () => {
    setSelectedServiceId(null);
  };

  // Troca de serviço dentro da página de serviço (mantém a posição salva da página inicial)
  const handleSwitchService = (id: number) => {
    setSelectedServiceId(id);
  };

  // Restore scroll position when returning to home
  useEffect(() => {
    if (selectedServiceId === null) {
      // Small timeout to ensure DOM is rendered
      setTimeout(() => {
        window.scrollTo(0, scrollPositionRef.current);
      }, 0);
    }
  }, [selectedServiceId]);

  const selectedService = SERVICES.find(s => s.id === selectedServiceId);

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-200 overflow-x-hidden font-sans">
      <Header onNavigateHome={handleBackToHome} isHomePage={!selectedServiceId} />
      
      <main>
        {selectedServiceId && selectedService ? (
          <ServiceDetail
            key={selectedService.id}
            service={selectedService}
            onBack={handleBackToHome}
            onSelectService={handleSwitchService}
          />
        ) : (
          <>
            <Hero />
            {CHRISTMAS_MODE && <ChristmasTicker />}
            {CHRISTMAS_MODE && <ChristmasSpecial />}
            <ContactStrip />
            <Benefits />
            <Services onServiceClick={handleServiceSelect} />
            <Gallery />
            <Testimonials />
            <FAQ />
          </>
        )}
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;