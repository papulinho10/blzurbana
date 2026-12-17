import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Sparkles, Camera, X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import Marquee from './ui/Marquee';
import SmartImage from './ui/SmartImage';

// Fotos dos Trabalhos (Cabelo, Make, Unhas)
const workImages = [
  "/img/portfolio/trabalho-01.webp",
  "/img/portfolio/trabalho-02.webp",
  "/img/portfolio/trabalho-03.webp",
  "/img/portfolio/trabalho-04.webp",
  "/img/portfolio/trabalho-05.webp",
  "/img/portfolio/trabalho-06.webp",
];

// Fotos do Ambiente (Espaço físico, decoração)
const environmentImages = [
  "/img/ambiente/fachada.webp", // Fachada
  "/img/ambiente/interior-completo.webp", // Interior Completo
  "/img/ambiente/interior-principal.webp", // Interior Principal
  "/img/ambiente/area-lavagem.webp", // Area Lavagem
  "/img/ambiente/bar-neon.webp", // Bar
  "/img/ambiente/por-do-sol.webp", // Vista
];

type GalleryKey = 'works' | 'environment';

const GALLERIES: Record<GalleryKey, { images: string[]; label: string }> = {
  works: { images: workImages, label: 'Trabalhos' },
  environment: { images: environmentImages, label: 'Ambiente' },
};

const Gallery: React.FC = () => {
  const [lightbox, setLightbox] = useState<{ gallery: GalleryKey; index: number } | null>(null);

  // As fotos das faixas começam a carregar quando a seção chega perto da tela,
  // para já estarem prontas quando entrarem na rolagem.
  const sectionRef = useRef<HTMLElement>(null);
  const isNear = useInView(sectionRef, { once: true, margin: '800px 0px' });

  const closeLightbox = useCallback(() => setLightbox(null), []);

  const showImage = useCallback((step: number) => {
    setLightbox((current) => {
      if (!current) return current;
      const total = GALLERIES[current.gallery].images.length;
      return { ...current, index: (current.index + step + total) % total };
    });
  }, []);

  // Navegação pelo teclado
  useEffect(() => {
    if (!lightbox) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') showImage(1);
      if (e.key === 'ArrowLeft') showImage(-1);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightbox, closeLightbox, showImage]);

  // Foto da faixa (abre em tela cheia ao clicar)
  const renderPhoto = (gallery: GalleryKey, sizeClass: string) =>
    (src: string, index: number, isClone: boolean) => (
      <button
        type="button"
        tabIndex={isClone ? -1 : 0}
        onClick={() => setLightbox({ gallery, index })}
        aria-label={`Ampliar foto ${index + 1} de ${GALLERIES[gallery].label}`}
        className={`group relative shrink-0 cursor-zoom-in overflow-hidden border border-white/10 bg-[#1a1a1a] transition-colors duration-300 hover:border-brand-pink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan ${sizeClass}`}
      >
        <SmartImage
          src={src}
          alt={`${GALLERIES[gallery].label} - Beleza Urbana ${index + 1}`}
          loading={isNear ? 'eager' : 'lazy'}
          draggable={false}
          wrapperClassName="h-full w-full"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <span className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-brand-dark/90 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-yellow">{GALLERIES[gallery].label}</span>
          <ZoomIn size={18} className="text-white" />
        </span>
      </button>
    );

  const currentImage = lightbox ? GALLERIES[lightbox.gallery].images[lightbox.index] : null;

  return (
    <section ref={sectionRef} id="galeria" className="relative overflow-hidden bg-brand-darker py-24">
      {/* Trabalhos */}
      <div className="mx-auto mb-10 max-w-7xl px-6">
        <span className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.3em] text-brand-pink">
          <Sparkles size={14} /> Nosso portfólio
        </span>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-4xl font-black uppercase text-white md:text-6xl">Trabalhos</h2>
            <div className="mt-4 h-1 w-24 bg-gradient-to-r from-brand-pink to-brand-purple" />
          </div>
          <p className="max-w-md font-medium text-gray-400">
            Confira os resultados incríveis de quem passou por aqui.
          </p>
        </div>
      </div>
      <Marquee
        items={workImages}
        renderItem={renderPhoto('works', 'h-80 w-60 md:h-[26rem] md:w-80')}
        speed={45}
        gap={20}
        ariaLabel="Fotos dos trabalhos"
      />

      {/* Ambiente */}
      <div className="mx-auto mb-10 mt-24 max-w-7xl px-6">
        <span className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.3em] text-brand-cyan">
          <Camera size={14} /> Nosso espaço
        </span>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-4xl font-black uppercase text-white md:text-6xl">Ambiente</h2>
            <div className="mt-4 h-1 w-24 bg-gradient-to-r from-brand-purple to-brand-cyan" />
          </div>
          <p className="max-w-md font-medium text-gray-400">
            Um ambiente pensado para o seu bem-estar, com bar, vista e muito estilo.
          </p>
        </div>
      </div>
      <Marquee
        items={environmentImages}
        renderItem={renderPhoto('environment', 'h-56 w-80 md:h-72 md:w-[28rem]')}
        speed={40}
        gap={20}
        ariaLabel="Fotos do ambiente"
      />

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightbox && currentImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 backdrop-blur-md p-4"
            onClick={closeLightbox}
          >
            <button
              className="absolute top-6 right-6 text-white hover:text-brand-pink transition-colors z-50"
              onClick={closeLightbox}
              aria-label="Fechar"
            >
              <X size={40} />
            </button>

            <button
              className="absolute left-4 md:left-8 text-white hover:text-brand-cyan transition-colors z-50 p-2 bg-black/20 rounded-full hover:bg-black/50"
              onClick={(e) => {
                e.stopPropagation();
                showImage(-1);
              }}
              aria-label="Foto anterior"
            >
              <ChevronLeft size={40} />
            </button>

            <motion.img
              key={`${lightbox.gallery}-${lightbox.index}`}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              src={currentImage}
              alt={`${GALLERIES[lightbox.gallery].label} - foto ${lightbox.index + 1}`}
              className="max-w-full max-h-[90vh] object-contain rounded-sm shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />

            <button
              className="absolute right-4 md:right-8 text-white hover:text-brand-cyan transition-colors z-50 p-2 bg-black/20 rounded-full hover:bg-black/50"
              onClick={(e) => {
                e.stopPropagation();
                showImage(1);
              }}
              aria-label="Próxima foto"
            >
              <ChevronRight size={40} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
