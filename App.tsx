import React, { useState, useRef, useEffect, useLayoutEffect } from 'react';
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
  const restoreScrollRef = useRef(false);

  // Abre um serviço: guarda a altura em que a pessoa estava na página inicial e cria uma
  // entrada no histórico, para o "voltar" do navegador ou do celular trazer ela de volta
  const handleServiceSelect = (id: number) => {
    scrollPositionRef.current = window.scrollY;
    window.history.pushState({ serviceId: id }, '');
    setSelectedServiceId(id);
  };

  // Troca de serviço dentro da página de serviço (o "voltar" continua levando à página inicial)
  const handleSwitchService = (id: number) => {
    window.history.replaceState({ serviceId: id }, '');
    setSelectedServiceId(id);
  };

  // Botões de voltar da página de serviço: voltam pelo histórico, igual ao "voltar" do celular
  const handleBackToHome = () => {
    if (window.history.state?.serviceId) {
      window.history.back();
    } else {
      restoreScrollRef.current = true;
      setSelectedServiceId(null);
    }
  };

  // Logo e menu do cabeçalho: vão para a página inicial e o próprio cabeçalho cuida da rolagem
  const handleHeaderNavigateHome = () => {
    restoreScrollRef.current = false;
    if (window.history.state?.serviceId) window.history.replaceState(null, '');
    setSelectedServiceId(null);
  };

  // "Voltar" e "avançar" do navegador ou do celular
  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      const id: number | null = event.state?.serviceId ?? null;
      if (id === null) restoreScrollRef.current = true;
      setSelectedServiceId(id);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Ao voltar para a página inicial, retorna na hora para a mesma altura de antes (sem animação)
  useLayoutEffect(() => {
    if (selectedServiceId !== null || !restoreScrollRef.current) return;
    restoreScrollRef.current = false;
    const top = scrollPositionRef.current;
    window.scrollTo({ top, behavior: 'instant' });
    // Confirma a posição depois que o navegador termina de desenhar a página
    requestAnimationFrame(() => window.scrollTo({ top, behavior: 'instant' }));
  }, [selectedServiceId]);

  const selectedService = SERVICES.find(s => s.id === selectedServiceId);

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-200 overflow-x-hidden font-sans">
      <Header onNavigateHome={handleHeaderNavigateHome} isHomePage={!selectedServiceId} />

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
