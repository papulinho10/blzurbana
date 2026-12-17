import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';
import { BENEFITS, SERVICES, WHATSAPP_LINK } from '../constants';
import Button from './ui/Button';
import SmartImage from './ui/SmartImage';

// Palavras que se revezam na frase "Aqui a beleza é ___"
const WORDS = ['livre', 'diversa', 'autêntica', 'do seu jeito'];

// Cores da marca e animação do ícone de cada pilar
const PILLAR_STYLES = [
  { color: 'text-brand-yellow', bg: 'bg-brand-yellow/15', spot: 'rgba(244,205,121,0.18)', anim: 'icon-zap' },
  { color: 'text-brand-pink', bg: 'bg-brand-pink/15', spot: 'rgba(225,78,114,0.20)', anim: 'icon-heart' },
  { color: 'text-brand-cyan', bg: 'bg-brand-cyan/15', spot: 'rgba(57,173,221,0.18)', anim: 'icon-sparkle' },
  { color: 'text-[#C77DFF]', bg: 'bg-brand-purple/25', spot: 'rgba(131,3,175,0.28)', anim: 'icon-bounce' },
];

// Leque de fotos do portfólio (a última fica na frente)
const STACK = [
  { src: '/img/portfolio/trabalho-02.webp', rest: { x: '-40%', rotate: -10 }, spread: { x: '-66%', rotate: -16 } },
  { src: '/img/portfolio/trabalho-05.webp', rest: { x: '40%', rotate: 9 }, spread: { x: '66%', rotate: 15 } },
  { src: '/img/portfolio/trabalho-04.webp', rest: { x: '0%', rotate: -2 }, spread: { x: '0%', rotate: 0, y: -12 } },
];

// Quantidade de profissionais diferentes cadastrados nos serviços
const TEAM_SIZE = new Set(
  SERVICES.flatMap((service) => service.collaborators.map((person) => person.instagramHandle || person.name))
).size;

// Palavra que troca sozinha, com efeito de virar
const RotatingWord: React.FC = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setIndex((value) => (value + 1) % WORDS.length), 2200);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span className="relative inline-flex h-[1.25em] overflow-hidden align-bottom">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={WORDS[index]}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="block bg-gradient-to-r from-brand-yellow via-brand-pink to-brand-cyan bg-clip-text text-transparent"
        >
          {WORDS[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

// Número que conta do zero quando aparece na tela
const Stat: React.FC<{ value: number; label: string }> = ({ value, label }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.8 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / 1200);
      setDisplay(Math.round(value * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isInView, value]);

  return (
    <div>
      <span
        ref={ref}
        className="block bg-gradient-to-r from-brand-pink to-brand-yellow bg-clip-text text-4xl font-black tabular-nums leading-none text-transparent md:text-5xl"
      >
        {display}
      </span>
      <span className="mt-2 block text-[11px] font-bold uppercase tracking-[0.25em] text-gray-500">{label}</span>
    </div>
  );
};

// Faz a luz do card seguir o mouse
const followMouse = (event: React.MouseEvent<HTMLDivElement>) => {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--x', `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty('--y', `${event.clientY - rect.top}px`);
};

const Benefits: React.FC = () => {
  return (
    <section id="conceito" className="relative overflow-hidden bg-brand-darker py-20 md:py-24">
      {/* Fundo de pontinhos */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#39ADDD_1px,transparent_1px)] [background-size:16px_16px]" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-12 lg:gap-16">
        {/* Leque de fotos */}
        <div className="relative lg:col-span-5">
          <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-purple/40 blur-3xl animate-pulse" />

          <motion.div
            className="group relative flex h-[330px] cursor-pointer items-center justify-center sm:h-[390px] lg:h-[450px]"
            initial="hidden"
            whileInView="rest"
            whileHover="spread"
            whileTap="spread"
            viewport={{ once: true, amount: 0.4 }}
          >
            {STACK.map((card, index) => {
              const isFront = index === STACK.length - 1;
              return (
                <motion.div
                  key={card.src}
                  variants={{
                    hidden: { opacity: 0, scale: 0.8, x: '0%', rotate: 0 },
                    rest: {
                      opacity: 1,
                      scale: 1,
                      y: 0,
                      ...card.rest,
                      transition: { type: 'spring', stiffness: 120, damping: 14, delay: index * 0.1 },
                    },
                    spread: { ...card.spread, transition: { type: 'spring', stiffness: 160, damping: 15 } },
                  }}
                  className={`absolute aspect-[3/4] w-[200px] overflow-hidden border border-white/15 sm:w-[240px] lg:w-[270px] ${
                    isFront ? 'z-10 shadow-[10px_10px_0_0_#8303AF]' : 'shadow-2xl'
                  }`}
                >
                  <SmartImage
                    src={card.src}
                    alt="Trabalho da Beleza Urbana"
                    loading="lazy"
                    wrapperClassName="h-full w-full"
                    className={`h-full w-full object-cover transition-[filter] duration-500 ${
                      isFront ? '' : 'brightness-75 group-hover:brightness-100'
                    }`}
                  />
                </motion.div>
              );
            })}

            {/* Selo das avaliações */}
            <a
              href="#vibe"
              className="absolute bottom-0 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-brand-dark/90 px-4 py-2 shadow-lg backdrop-blur-md transition-colors hover:border-brand-yellow"
            >
              <span className="flex gap-0.5 text-brand-yellow">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} size={12} fill="currentColor" />
                ))}
              </span>
              <span className="text-[11px] font-bold uppercase tracking-widest text-white">Avaliações no Google</span>
            </a>
          </motion.div>
        </div>

        {/* Texto, pilares, números e botão */}
        <motion.div
          className="lg:col-span-7"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <span className="mb-3 block text-xs font-bold uppercase tracking-[0.3em] text-brand-cyan">Nossa essência</span>
          <h2 className="text-4xl font-black uppercase leading-[0.95] text-white md:text-6xl">
            Essência <span className="text-brand-pink">não</span>
            <br />
            convencional
          </h2>
          <p className="mt-5 text-xl font-bold text-gray-300 md:text-2xl">
            Aqui a beleza é <RotatingWord />
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3">
            {BENEFITS.map((benefit, index) => {
              const style = PILLAR_STYLES[index % PILLAR_STYLES.length];
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={benefit.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + index * 0.08, duration: 0.4 }}
                  onMouseMove={followMouse}
                  style={{ '--spot': style.spot } as React.CSSProperties}
                  className="spotlight group relative overflow-hidden border border-white/10 bg-white/[0.03] p-3 transition-colors duration-300 hover:border-white/25 sm:p-4"
                >
                  <div className="relative flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-3">
                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center sm:h-11 sm:w-11 ${style.bg} ${style.color}`}>
                      <Icon size={20} className={style.anim} />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-[13px] font-black uppercase leading-tight tracking-wide text-white sm:text-sm">
                        {benefit.title}
                      </h3>
                      <p className="mt-1 text-xs leading-snug text-gray-400 sm:text-sm">{benefit.description}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap items-end gap-x-10 gap-y-5 border-t border-white/10 pt-6">
            <Stat value={SERVICES.length} label="Especialidades" />
            <Stat value={TEAM_SIZE} label="Profissionais" />
            <div>
              <span className="block text-2xl font-black leading-none text-white md:text-3xl">Ter a Sáb</span>
              <span className="mt-2 block text-[11px] font-bold uppercase tracking-[0.25em] text-gray-500">9h às 20h</span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="inline-block">
              <Button>
                <span className="inline-flex items-center gap-2">
                  Agendar meu horário <ArrowRight size={18} />
                </span>
              </Button>
            </a>
            <a
              href="#galeria"
              className="group inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-gray-300 transition-colors hover:text-brand-cyan"
            >
              Ver trabalhos
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Benefits;
