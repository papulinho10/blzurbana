import React from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Martini, GlassWater, Sparkles, Sunset, Camera, MapPin, LucideIcon } from 'lucide-react';
import SmartImage from './ui/SmartImage';

interface Tile {
  image: string;
  alt: string;
  word: string;
  label: string;
  neon: string;
  pill: string;
  frame: string;
  curtain: string;
  accent: string;
  title: string;
  text: string;
  chips: { icon: LucideIcon; text: string }[];
}

const TILES: Tile[] = [
  {
    image: '/img/ambiente/bar-neon.webp',
    alt: 'Bar com luz neon da Beleza Urbana',
    word: 'Bar',
    label: 'Bar exclusivo',
    neon: 'neon-pink',
    pill: 'border-brand-pink/60 shadow-[0_0_24px_rgba(225,78,114,0.45)]',
    frame: 'border-brand-pink shadow-[0_0_30px_rgba(225,78,114,0.5)]',
    curtain: 'bg-brand-pink',
    accent: 'text-brand-pink',
    title: 'Um drink enquanto você se cuida',
    text: 'Relaxe no nosso bar neon com uma bebida enquanto se arruma.',
    chips: [
      { icon: Martini, text: 'Drinks especiais' },
      { icon: GlassWater, text: 'Águas e refris' },
      { icon: Sparkles, text: 'Clima neon' },
    ],
  },
  {
    image: '/img/ambiente/por-do-sol.webp',
    alt: 'Vista do pôr do sol a partir do salão',
    word: 'Vista',
    label: 'Vista espetacular',
    neon: 'neon-gold',
    pill: 'border-brand-yellow/60 shadow-[0_0_24px_rgba(244,205,121,0.45)]',
    frame: 'border-brand-yellow shadow-[0_0_30px_rgba(244,205,121,0.5)]',
    curtain: 'bg-brand-yellow',
    accent: 'text-brand-yellow',
    title: 'O pôr do sol mais lindo de Gramado',
    text: 'Vista privilegiada para o pôr do sol e cantos feitos para render fotos.',
    chips: [
      { icon: Sunset, text: 'Pôr do sol' },
      { icon: Camera, text: 'Cantos para fotos' },
      { icon: MapPin, text: 'Centro de Gramado' },
    ],
  },
];

// Foto livre, sem nada por cima: entra com uma "cortina" colorida, faz um zoom lento,
// recebe um brilho de vez em quando e inclina de leve seguindo o mouse.
const ExperiencePhoto: React.FC<{ tile: Tile; flip: boolean }> = ({ tile, flip }) => {
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [5, -5]), { stiffness: 160, damping: 18 });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-5, 5]), { stiffness: 160, damping: 18 });
  const glareX = useTransform(mouseX, (value) => `${value * 100}%`);
  const glareY = useTransform(mouseY, (value) => `${value * 100}%`);
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgba(255,255,255,0.18), transparent 45%)`;

  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left) / rect.width);
    mouseY.set((event.clientY - rect.top) / rect.height);
  };

  const handleLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const frameOffset = flip
    ? '-translate-x-4 translate-y-4 group-hover:-translate-x-6 group-hover:translate-y-6'
    : 'translate-x-4 translate-y-4 group-hover:translate-x-6 group-hover:translate-y-6';

  return (
    <div className="group relative mx-auto w-full max-w-[460px]">
      {/* Moldura em neon deslocada atrás da foto */}
      <div aria-hidden="true" className={`absolute inset-0 border-2 transition-transform duration-500 ${tile.frame} ${frameOffset}`} />

      <div style={{ perspective: 1000 }}>
        <motion.div
          onMouseMove={handleMove}
          onMouseLeave={handleLeave}
          style={{ rotateX, rotateY }}
          className="relative aspect-[4/5] overflow-hidden bg-brand-darker lg:aspect-[3/4]"
        >
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.25 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <SmartImage
              src={tile.image}
              alt={tile.alt}
              loading="lazy"
              wrapperClassName="h-full w-full"
              className="kenburns h-full w-full object-cover"
            />
          </motion.div>

          {/* Brilho que atravessa a foto de tempos em tempos */}
          <div aria-hidden="true" className="photo-shine pointer-events-none absolute inset-0" />

          {/* Reflexo de luz que segue o mouse */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ background: glare }}
          />

          {/* Cortina colorida que se abre e revela a foto */}
          <motion.div
            aria-hidden="true"
            className={`absolute inset-0 ${tile.curtain}`}
            initial={{ scaleX: 1 }}
            whileInView={{ scaleX: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 1.1, ease: [0.77, 0, 0.175, 1], delay: 0.1 }}
            style={{ originX: flip ? 0 : 1 }}
          />
        </motion.div>
      </div>
    </div>
  );
};

// Texto ao lado da foto
const ExperienceContent: React.FC<{ tile: Tile; index: number; flip: boolean }> = ({ tile, index, flip }) => (
  <motion.div
    className="relative"
    initial={{ opacity: 0, x: flip ? -40 : 40 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, amount: 0.4 }}
    transition={{ duration: 0.8, delay: 0.25 }}
  >
    {/* Palavra gigante vazada no fundo */}
    <span
      aria-hidden="true"
      className="text-outline pointer-events-none absolute -top-24 left-0 hidden select-none text-[9rem] font-black uppercase leading-none lg:block"
    >
      {tile.word}
    </span>

    <div className="relative">
      <div className="mb-6 flex items-center gap-4">
        <span className="text-sm font-black tracking-[0.3em] text-gray-500">{String(index + 1).padStart(2, '0')}</span>
        <span className={`rounded-full border bg-black/40 px-4 py-2 backdrop-blur-sm ${tile.pill}`}>
          <span className={`text-xs font-black uppercase tracking-[0.3em] ${tile.neon}`}>{tile.label}</span>
        </span>
      </div>

      <h3 className="mb-4 text-3xl font-black uppercase leading-[1.05] text-white md:text-5xl">{tile.title}</h3>
      <p className="mb-6 max-w-md text-lg font-medium text-gray-400">{tile.text}</p>

      <ul className="flex flex-wrap gap-2">
        {tile.chips.map(({ icon: Icon, text }) => (
          <li
            key={text}
            className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white"
          >
            <Icon size={13} className={tile.accent} />
            {text}
          </li>
        ))}
      </ul>
    </div>
  </motion.div>
);

// Seção "Experiência completa: muito mais que beleza" (bar e vista), com fotos e texto alternados
const Experience: React.FC = () => (
  <div className="mt-24 border-t border-white/10 pt-16">
    <motion.div
      className="mx-auto mb-16 max-w-2xl text-center"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.6 }}
    >
      <span className="text-sm font-bold uppercase tracking-widest text-brand-pink">Experiência completa</span>
      <h2 className="mt-2 text-4xl font-black uppercase text-white md:text-6xl">
        Muito mais que{' '}
        <span className="bg-gradient-to-r from-brand-pink via-brand-purple to-brand-cyan bg-clip-text text-transparent">
          beleza
        </span>
      </h2>
      <p className="mt-4 text-lg font-medium text-gray-400">Um salão para curtir, não só para se arrumar.</p>
    </motion.div>

    <div className="space-y-20 lg:space-y-28">
      {TILES.map((tile, index) => {
        const flip = index % 2 === 1;
        return (
          <div key={tile.label} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className={`lg:col-span-5 lg:row-start-1 ${flip ? 'lg:col-start-8' : 'lg:col-start-1'}`}>
              <ExperiencePhoto tile={tile} flip={flip} />
            </div>
            <div className={`lg:col-span-6 lg:row-start-1 ${flip ? 'lg:col-start-1' : 'lg:col-start-7'}`}>
              <ExperienceContent tile={tile} index={index} flip={flip} />
            </div>
          </div>
        );
      })}
    </div>
  </div>
);

export default Experience;
