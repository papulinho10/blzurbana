import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Crown,
  Diamond,
  Droplets,
  Eye,
  Flame,
  Footprints,
  Gem,
  Hand,
  Heart,
  Instagram,
  Layers,
  Leaf,
  LucideIcon,
  MessageCircle,
  Paintbrush,
  Palette,
  PenTool,
  Ruler,
  Scissors,
  ShieldCheck,
  Smile,
  Sparkles,
  Star,
  WandSparkles,
  X,
} from 'lucide-react';
import { Service } from '../types';
import Button from './ui/Button';
import SmartImage from './ui/SmartImage';
import DragScroller from './ui/DragScroller';
import { SERVICES, WHATSAPP_NUMBER } from '../constants';

interface ServiceDetailProps {
  service: Service;
  onBack: () => void;
  onSelectService?: (id: number) => void;
}

const AUTOPLAY_MS = 4500;
const INTRO_DELAY = 1.05; // segundos até o conteúdo aparecer, depois da abertura
const EASE_CURTAIN = [0.76, 0, 0.24, 1] as const;
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

// Ícone de cada item de "O que inclui"
const FEATURE_ICONS: Record<string, LucideIcon> = {
  'Terapia Capilar': Leaf,
  'Hidratação Profunda': Droplets,
  'Cronograma Capilar': CalendarDays,
  'Finalização Premium': WandSparkles,
  'Maquiagem Social e Artística': Palette,
  'Pacotes para Noivas': Heart,
  'Pele Blindada': ShieldCheck,
  'Aplicação de Cílios': Eye,
  'Manicure e Pedicure': Hand,
  'Alongamento em Acrílico': Gem,
  'Nail Art Personalizada': Paintbrush,
  'Spa dos Pés': Footprints,
  'Limpeza Profunda com Extração': Sparkles,
  'Peeling de Diamante': Diamond,
  'Massagem Facial Relaxante': Smile,
  'Design de Sobrancelha': PenTool,
  'Lash Lifting': Eye,
  'Brow Lamination': Layers,
  'Coloração de Fios': Palette,
  'Corte Masculino': Scissors,
  'Design de Barba': Ruler,
  'Acabamento com Toalha Quente': Flame,
  'Hidratação Capilar': Droplets,
};

// Cores da marca, alternadas entre os cards
const TONES = [
  { color: 'text-brand-pink', bg: 'bg-brand-pink/15', spot: 'rgba(225,78,114,0.20)' },
  { color: 'text-brand-cyan', bg: 'bg-brand-cyan/15', spot: 'rgba(57,173,221,0.18)' },
  { color: 'text-brand-yellow', bg: 'bg-brand-yellow/15', spot: 'rgba(244,205,121,0.18)' },
  { color: 'text-[#C77DFF]', bg: 'bg-brand-purple/25', spot: 'rgba(131,3,175,0.28)' },
];

const STEPS = [
  { icon: Sparkles, title: 'Escolha o serviço', text: 'Você já está aqui.', color: 'text-brand-yellow' },
  { icon: MessageCircle, title: 'Chame no WhatsApp', text: 'Agende em poucos cliques.', color: 'text-[#25D366]' },
  { icon: Crown, title: 'Venha brilhar', text: 'Drink no bar e visual pronto.', color: 'text-brand-pink' },
];

// Faz a luz do card seguir o mouse
const followMouse = (event: React.MouseEvent<HTMLElement>) => {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--x', `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty('--y', `${event.clientY - rect.top}px`);
};

// Fotos provisórias (picsum) não são dos profissionais: nesses casos mostramos a inicial
const hasRealPhoto = (image?: string) => Boolean(image) && !image!.includes('picsum.photos');

// Abertura da página: o nome do serviço sobe e a tela se abre revelando a página
const ServiceIntro: React.FC<{ title: string; number: string; onDone: () => void }> = ({ title, number, onDone }) => (
  <>
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[95] bg-gradient-to-br from-brand-pink via-brand-purple to-brand-cyan"
      initial={{ y: '0%' }}
      animate={{ y: '-100%' }}
      transition={{ duration: 0.6, ease: EASE_CURTAIN, delay: 1.0 }}
      onAnimationComplete={onDone}
    />
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[96] flex items-center justify-center bg-brand-darker px-6"
      initial={{ y: '0%' }}
      animate={{ y: '-100%' }}
      transition={{ duration: 0.6, ease: EASE_CURTAIN, delay: 0.85 }}
    >
      <div className="text-center">
        <motion.p
          className="mb-4 text-xs font-bold uppercase tracking-[0.4em] text-brand-yellow"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          Serviço {number}
        </motion.p>
        <h2 className="flex flex-wrap justify-center gap-x-4 text-[1.75rem] font-black uppercase leading-[0.95] text-white min-[360px]:text-[2rem] min-[400px]:text-4xl sm:text-6xl md:text-7xl lg:text-8xl">
          {title.split(' ').map((word, index) => (
            <span key={index} className="overflow-hidden py-1">
              <motion.span
                className="block"
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.5, delay: 0.1 + index * 0.08, ease: EASE_OUT }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h2>
        <motion.div
          className="mx-auto mt-6 h-1 bg-gradient-to-r from-brand-pink via-brand-purple to-brand-cyan"
          initial={{ width: 0 }}
          animate={{ width: 160 }}
          transition={{ duration: 0.5, delay: 0.35 }}
        />
      </div>
    </motion.div>
  </>
);

const ServiceDetail: React.FC<ServiceDetailProps> = ({ service, onBack, onSelectService }) => {
  const reduceMotion = useReducedMotion();
  const [showIntro, setShowIntro] = useState(!reduceMotion);
  const introDelay = reduceMotion ? 0 : INTRO_DELAY;

  const [imgIndex, setImgIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const dragged = useRef(false);

  const images = service.galleryImages && service.galleryImages.length > 0 ? service.galleryImages : [service.image];
  const position = SERVICES.findIndex((item) => item.id === service.id) + 1;
  const number = String(position).padStart(2, '0');
  const total = String(SERVICES.length).padStart(2, '0');
  const otherServices = SERVICES.filter((item) => item.id !== service.id);
  const team = service.collaborators ?? [];
  const bookingLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Olá! Quero agendar ${service.title} na Beleza Urbana. Quais horários vocês têm?`
  )}`;

  // Ao abrir a página do serviço, começa sempre do topo, na hora (sem animação)
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 300);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const go = (step: number) => setImgIndex((current) => (current + step + images.length) % images.length);

  // Troca de foto automática (pausa com o mouse em cima ou com a foto ampliada)
  useEffect(() => {
    if (images.length < 2 || paused || lightboxIndex !== null) return;
    const timer = window.setTimeout(() => go(1), AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [imgIndex, paused, lightboxIndex, images.length]);

  // Teclado na foto ampliada
  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightboxIndex(null);
      if (event.key === 'ArrowRight') setLightboxIndex((current) => (current === null ? null : (current + 1) % images.length));
      if (event.key === 'ArrowLeft')
        setLightboxIndex((current) => (current === null ? null : (current - 1 + images.length) % images.length));
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, images.length]);

  return (
    <div className="min-h-screen bg-brand-dark pb-24 pt-32 md:pt-36">
      {showIntro && <ServiceIntro title={service.title} number={number} onDone={() => setShowIntro(false)} />}

      {/* Botão de voltar flutuante (aparece ao rolar) */}
      <AnimatePresence>
        {isScrolled && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, x: -20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.8, x: -20 }}
            onClick={onBack}
            className="fixed bottom-6 left-4 z-40 rounded-full border border-white/10 bg-brand-dark/90 p-3 text-gray-300 shadow-lg backdrop-blur-md transition-all hover:border-brand-cyan/50 hover:text-brand-cyan md:bottom-auto md:left-8 md:top-28"
            title="Voltar ao menu"
            aria-label="Voltar ao menu"
          >
            <ArrowLeft size={22} />
          </motion.button>
        )}
      </AnimatePresence>

      <div className="mx-auto max-w-7xl px-6">
        <motion.button
          onClick={onBack}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: introDelay }}
          className="group mb-8 flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-gray-400 transition-colors hover:text-brand-cyan"
        >
          <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
          Voltar ao menu
        </motion.button>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Galeria */}
          <motion.div
            className="lg:col-span-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: introDelay }}
          >
            <div className="relative" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
              {/* Moldura deslocada */}
              <div aria-hidden="true" className="absolute inset-0 hidden translate-x-4 translate-y-4 border-2 border-brand-pink/40 md:block" />

              <div className="relative aspect-[4/5] overflow-hidden border border-white/10 bg-brand-darker">
                <AnimatePresence initial={false}>
                  <motion.button
                    key={imgIndex}
                    type="button"
                    className="absolute inset-0 cursor-zoom-in"
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                    drag={images.length > 1 ? 'x' : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.6}
                    onDragStart={() => {
                      dragged.current = true;
                    }}
                    onDragEnd={(_, { offset }) => {
                      if (offset.x < -60) go(1);
                      else if (offset.x > 60) go(-1);
                    }}
                    onClick={() => {
                      if (dragged.current) {
                        dragged.current = false;
                        return;
                      }
                      setLightboxIndex(imgIndex);
                    }}
                    aria-label={`Ampliar foto ${imgIndex + 1} de ${service.title}`}
                  >
                    <img
                      src={images[imgIndex]}
                      alt={`${service.title} - foto ${imgIndex + 1}`}
                      draggable={false}
                      decoding="async"
                      className="kenburns pointer-events-none h-full w-full object-cover"
                      style={imgIndex === 0 && service.imagePosition ? { objectPosition: service.imagePosition } : undefined}
                    />
                  </motion.button>
                </AnimatePresence>

                {images.length > 1 && (
                  <>
                    <span className="pointer-events-none absolute right-4 top-4 rounded-full border border-white/15 bg-black/50 px-3 py-1 text-xs font-bold text-white backdrop-blur-md">
                      {imgIndex + 1} / {images.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => go(-1)}
                      className="absolute left-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md transition-colors hover:bg-brand-pink md:flex"
                      aria-label="Foto anterior"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      type="button"
                      onClick={() => go(1)}
                      className="absolute right-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md transition-colors hover:bg-brand-pink md:flex"
                      aria-label="Próxima foto"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Miniaturas com barra de progresso */}
            {images.length > 1 && (
              <div className="scrollbar-hide mt-6 flex gap-3 overflow-x-auto pb-1">
                {images.map((src, index) => {
                  const isActive = index === imgIndex;
                  return (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setImgIndex(index)}
                      className={`relative h-20 w-16 shrink-0 overflow-hidden border-2 transition-all duration-300 ${
                        isActive ? 'border-brand-pink' : 'border-transparent opacity-50 hover:opacity-100'
                      }`}
                      aria-label={`Ver foto ${index + 1}`}
                    >
                      <img src={src} alt="" decoding="async" className="h-full w-full object-cover" />
                      {isActive && !paused && lightboxIndex === null && (
                        <motion.span
                          key={`progresso-${imgIndex}`}
                          className="absolute bottom-0 left-0 h-1 bg-brand-pink"
                          initial={{ width: '0%' }}
                          animate={{ width: '100%' }}
                          transition={{ duration: AUTOPLAY_MS / 1000, ease: 'linear' }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </motion.div>

          {/* Conteúdo */}
          <div className="lg:col-span-6 lg:pt-2">
            <motion.div
              className="mb-5 flex flex-wrap items-center gap-3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: introDelay }}
            >
              <span className="text-xs font-black tracking-[0.3em] text-gray-500">
                {number} / {total}
              </span>
              <span className="h-px w-8 bg-brand-yellow" />
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-yellow">Serviço premium</span>
            </motion.div>

            {/* Título surgindo palavra por palavra */}
            <h1 className="mb-5 flex flex-wrap gap-x-[0.25em] text-[1.75rem] font-black uppercase leading-[0.95] text-white min-[360px]:text-[2rem] min-[400px]:text-4xl sm:text-5xl xl:text-6xl">
              {service.title.split(' ').map((word, index) => (
                <span key={index} className="overflow-hidden pb-1">
                  <motion.span
                    className="block"
                    initial={{ y: '105%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.6, delay: introDelay + 0.1 + index * 0.08, ease: EASE_OUT }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.div
              className="mb-6 h-1 bg-gradient-to-r from-brand-pink via-brand-purple to-brand-cyan"
              initial={{ width: 0 }}
              animate={{ width: 96 }}
              transition={{ duration: 0.6, delay: introDelay + 0.35 }}
            />

            {service.tagline && (
              <motion.p
                className="mb-6 text-xl font-bold leading-snug text-gray-200 md:text-2xl"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: introDelay + 0.35 }}
              >
                {service.tagline}
              </motion.p>
            )}

            {/* Destaques em selos dourados */}
            {service.highlights && service.highlights.length > 0 && (
              <ul className="mb-8 flex flex-wrap gap-2">
                {service.highlights.map((highlight, index) => (
                  <motion.li
                    key={highlight}
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 16, delay: introDelay + 0.45 + index * 0.08 }}
                    className="flex items-center gap-1.5 rounded-full border border-brand-yellow/30 bg-brand-yellow/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-yellow"
                  >
                    <Star size={12} fill="currentColor" />
                    {highlight}
                  </motion.li>
                ))}
              </ul>
            )}

            {/* O que inclui: cards com ícone */}
            <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-gray-400">O que inclui</h2>
            <ul className="mb-8 grid grid-cols-2 gap-3">
              {service.features.map((feature, index) => {
                const Icon = FEATURE_ICONS[feature] ?? Sparkles;
                const tone = TONES[index % TONES.length];
                return (
                  <motion.li
                    key={feature}
                    initial={{ opacity: 0, y: 20, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 220, damping: 18, delay: introDelay + 0.55 + index * 0.08 }}
                    onMouseMove={followMouse}
                    style={{ '--spot': tone.spot } as React.CSSProperties}
                    className="spotlight group relative overflow-hidden border border-white/10 bg-white/[0.03] p-4 transition-colors duration-300 hover:border-white/25"
                  >
                    <span className={`relative mb-3 flex h-11 w-11 items-center justify-center ${tone.bg} ${tone.color}`}>
                      <Icon size={22} className="icon-wiggle" />
                    </span>
                    <span className="relative block text-[13px] font-black uppercase leading-tight tracking-wide text-white sm:text-sm">
                      {feature}
                    </span>
                  </motion.li>
                );
              })}
            </ul>

            {/* Quem atende (fotinhas sobrepostas) */}
            {team.length > 0 && (
              <motion.div
                className="mb-8 flex items-center gap-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: introDelay + 0.8 }}
              >
                <div className="flex -space-x-3">
                  {team.slice(0, 4).map((person) => (
                    <span
                      key={person.id}
                      className="h-11 w-11 rounded-full border-2 border-brand-dark bg-gradient-to-br from-brand-pink to-brand-cyan p-0.5"
                    >
                      {hasRealPhoto(person.image) ? (
                        <img src={person.image} alt={person.name} decoding="async" className="h-full w-full rounded-full object-cover" />
                      ) : (
                        <span className="flex h-full w-full items-center justify-center rounded-full bg-brand-dark text-sm font-black text-white">
                          {person.name.charAt(0)}
                        </span>
                      )}
                    </span>
                  ))}
                </div>
                <p className="text-sm font-medium text-gray-400">
                  <span className="font-bold text-white">
                    {team.length} {team.length === 1 ? 'especialista' : 'especialistas'}
                  </span>{' '}
                  neste serviço
                </p>
              </motion.div>
            )}

            <motion.div
              className="flex flex-col gap-4 sm:flex-row sm:items-center"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: introDelay + 0.9 }}
            >
              <a href={bookingLink} target="_blank" rel="noopener noreferrer" className="cta-glow relative isolate block shrink-0">
                <Button className="w-full whitespace-nowrap sm:w-auto">
                  <span className="flex items-center justify-center gap-2">
                    <Calendar size={18} />
                    Agendar horário
                  </span>
                </Button>
              </a>
              <p className="text-sm font-medium text-gray-500">Atendimento rápido e personalizado pelo WhatsApp.</p>
            </motion.div>
          </div>
        </div>

        {/* Como funciona */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mt-20 border-t border-white/10 pt-14"
        >
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-yellow">Simples assim</span>
          <h2 className="mb-10 mt-2 text-3xl font-black uppercase text-white md:text-5xl">Como funciona</h2>

          <div className="relative grid gap-8 md:grid-cols-3">
            <motion.div
              aria-hidden="true"
              className="absolute left-7 right-[30%] top-7 hidden h-0.5 origin-left bg-gradient-to-r from-brand-pink via-brand-purple to-brand-cyan md:block"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1.2, ease: 'easeInOut' }}
            />
            {STEPS.map(({ icon: Icon, title, text, color }, index) => (
              <motion.div
                key={title}
                className="relative flex items-start gap-4 md:flex-col"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + index * 0.25 }}
              >
                <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/15 bg-brand-dark shadow-[0_0_25px_rgba(225,78,114,0.35)]">
                  <Icon size={22} className={color} />
                  <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-brand-pink text-[11px] font-black text-white">
                    {index + 1}
                  </span>
                </span>
                <div>
                  <h3 className="text-lg font-black uppercase text-white">{title}</h3>
                  <p className="mt-1 text-sm text-gray-400">{text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Profissionais */}
        {team.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="mt-20 border-t border-white/10 pt-14"
          >
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-pink">Nosso time</span>
            <h2 className="mb-8 mt-2 text-3xl font-black uppercase text-white md:text-5xl">Quem faz acontecer</h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {team.map((person, index) => (
                <motion.a
                  key={person.id}
                  href={person.instagramLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="group flex items-center gap-4 border border-white/10 bg-[#150a1f] p-4 transition-colors hover:border-brand-pink/60"
                >
                  <span className="h-16 w-16 shrink-0 rounded-full bg-gradient-to-br from-brand-pink to-brand-cyan p-0.5">
                    {hasRealPhoto(person.image) ? (
                      <img
                        src={person.image}
                        alt={person.name}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full rounded-full border-2 border-[#150a1f] object-cover"
                      />
                    ) : (
                      <span className="flex h-full w-full items-center justify-center rounded-full bg-[#150a1f] text-2xl font-black text-white">
                        {person.name.charAt(0)}
                      </span>
                    )}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-base font-black uppercase leading-tight text-white">{person.name}</span>
                    <span className="block text-sm text-gray-400">{person.role}</span>
                    <span className="mt-1 flex items-center gap-1.5 text-sm font-bold text-brand-cyan">
                      <Instagram size={14} className="shrink-0" />
                      <span className="break-all">{person.instagramHandle}</span>
                    </span>
                  </span>
                  <ArrowUpRight
                    size={20}
                    className="shrink-0 text-gray-500 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-pink"
                  />
                </motion.a>
              ))}
            </div>
          </motion.section>
        )}

        {/* Outros serviços: faixa que rola arrastando */}
        {onSelectService && (
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="mt-20 border-t border-white/10 pt-14"
          >
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-cyan">Continue explorando</span>
                <h2 className="mt-2 text-3xl font-black uppercase text-white md:text-5xl">Outros serviços</h2>
              </div>
              <button
                type="button"
                onClick={onBack}
                className="group inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-gray-400 transition-colors hover:text-brand-cyan"
              >
                Ver menu completo
                <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>

            <DragScroller ariaLabel="Outros serviços">
              {otherServices.map((item) => {
                const itemNumber = String(SERVICES.findIndex((s) => s.id === item.id) + 1).padStart(2, '0');
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectService(item.id)}
                    className="group w-60 shrink-0 snap-start text-left sm:w-64 lg:w-72"
                  >
                    <span className="relative block aspect-[4/5] overflow-hidden border border-white/10 transition-colors group-hover:border-brand-pink">
                      <SmartImage
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        draggable={false}
                        wrapperClassName="h-full w-full"
                        className="pointer-events-none h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                        style={item.imagePosition ? { objectPosition: item.imagePosition } : undefined}
                      />
                      <span className="absolute left-3 top-3 border border-white/25 bg-black/50 px-2.5 py-1 text-[11px] font-black tracking-[0.3em] text-white backdrop-blur-sm">
                        {itemNumber}
                      </span>
                    </span>
                    <span className="mt-4 flex items-start justify-between gap-3">
                      <span className="text-base font-black uppercase leading-tight text-white transition-colors group-hover:text-brand-pink">
                        {item.title}
                      </span>
                      <ArrowUpRight
                        size={18}
                        className="mt-0.5 shrink-0 text-gray-500 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-pink"
                      />
                    </span>
                    {item.tagline && <span className="mt-1 block text-sm leading-snug text-gray-500">{item.tagline}</span>}
                  </button>
                );
              })}
            </DragScroller>
          </motion.section>
        )}
      </div>

      {/* Foto ampliada */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
            onClick={() => setLightboxIndex(null)}
          >
            <button
              className="absolute right-6 top-6 z-50 text-white transition-colors hover:text-brand-pink"
              onClick={() => setLightboxIndex(null)}
              aria-label="Fechar"
            >
              <X size={40} />
            </button>

            <button
              className="absolute left-4 z-50 rounded-full bg-black/20 p-2 text-white transition-colors hover:bg-black/50 hover:text-brand-cyan md:left-8"
              onClick={(event) => {
                event.stopPropagation();
                setLightboxIndex((current) => (current === null ? null : (current - 1 + images.length) % images.length));
              }}
              aria-label="Foto anterior"
            >
              <ChevronLeft size={40} />
            </button>

            <motion.img
              key={lightboxIndex}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              src={images[lightboxIndex]}
              alt={`${service.title} - foto ${lightboxIndex + 1}`}
              className="max-h-[90vh] max-w-full rounded-sm object-contain shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            />

            <button
              className="absolute right-4 z-50 rounded-full bg-black/20 p-2 text-white transition-colors hover:bg-black/50 hover:text-brand-cyan md:right-8"
              onClick={(event) => {
                event.stopPropagation();
                setLightboxIndex((current) => (current === null ? null : (current + 1) % images.length));
              }}
              aria-label="Próxima foto"
            >
              <ChevronRight size={40} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ServiceDetail;
