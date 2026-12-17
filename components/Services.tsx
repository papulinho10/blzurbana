import React from 'react';
import { motion } from 'framer-motion';
import { SERVICES, WHATSAPP_LINK } from '../constants';
import Button from './ui/Button';
import SmartImage from './ui/SmartImage';
import Experience from './Experience';
import { ArrowUpRight, ArrowRight } from 'lucide-react';

interface ServicesProps {
  onServiceClick?: (id: number) => void;
}

// Cores das etiquetas de título, alternadas entre os cards (mesmo estilo dos botões do site)
const CARD_ACCENTS = [
  'bg-brand-pink text-white shadow-[5px_5px_0_0_#39ADDD]',
  'bg-brand-purple text-white shadow-[5px_5px_0_0_#F4CD79]',
  'bg-brand-cyan text-brand-darker shadow-[5px_5px_0_0_#E14E72]',
];

const Services: React.FC<ServicesProps> = ({ onServiceClick }) => {
  return (
    <section id="servicos" className="py-24 bg-brand-dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <span className="text-brand-cyan font-bold tracking-[0.2em] uppercase text-xs mb-2 block">Nosso Menu</span>
            <h2 className="font-black text-4xl md:text-6xl text-white uppercase">Beleza Urbana</h2>
          </div>
          <div className="hidden md:flex gap-2">
             <div className="w-4 h-4 bg-brand-pink rounded-full"></div>
             <div className="w-4 h-4 bg-brand-purple rounded-full"></div>
             <div className="w-4 h-4 bg-brand-cyan rounded-full"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {SERVICES.map((service, index) => {
            const openService = () => onServiceClick && onServiceClick(service.id);
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: (index % 3) * 0.12, duration: 0.6, ease: 'easeOut' }}
                className="group relative cursor-pointer outline-none"
                onClick={openService}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openService();
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`Ver detalhes: ${service.title}`}
              >
                {/* Foto de capa */}
                <div className="relative">
                  {/* Brilho em degradê ao passar o mouse */}
                  <div
                    aria-hidden="true"
                    className="absolute -inset-1 bg-gradient-to-br from-brand-pink via-brand-purple to-brand-cyan opacity-0 blur-lg transition-opacity duration-500 group-hover:opacity-80 group-focus-visible:opacity-80"
                  />
                  <div className="relative aspect-[4/5] overflow-hidden bg-brand-darker ring-1 ring-white/10">
                    <SmartImage
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      wrapperClassName="absolute inset-0"
                      className="h-full w-full object-cover object-top transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                      style={service.imagePosition ? { objectPosition: service.imagePosition } : undefined}
                    />

                    {/* Número do serviço */}
                    <span className="absolute left-4 top-4 border border-white/25 bg-black/50 px-3 py-1 text-[11px] font-black tracking-[0.3em] text-white backdrop-blur-sm">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    {/* Seta */}
                    <span className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-black/35 text-white backdrop-blur-md transition-all duration-300 group-hover:rotate-45 group-hover:border-brand-pink group-hover:bg-brand-pink">
                      <ArrowUpRight size={20} />
                    </span>
                  </div>

                  {/* Título em etiqueta inclinada, sobre a borda da foto */}
                  <h3
                    className={`absolute -bottom-6 left-4 max-w-[85%] skew-x-[-10deg] px-4 py-2 text-lg sm:text-xl font-black uppercase leading-tight transition-transform duration-300 group-hover:-translate-y-1 ${CARD_ACCENTS[index % CARD_ACCENTS.length]}`}
                  >
                    <span className="block skew-x-[10deg]">{service.title}</span>
                  </h3>
                </div>

                {/* Descrição */}
                <div className="px-1 pt-12">
                  <p className="text-gray-400 text-sm font-medium leading-relaxed line-clamp-2">
                    {service.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-yellow">
                    Ver detalhes
                    <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1.5" />
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Experiência completa: bar e vista */}
        <Experience />

        <div className="mt-16 text-center">
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" className="text-white border-white hover:border-brand-yellow hover:text-brand-yellow w-full md:w-auto">Falar com Especialista</Button>
            </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
