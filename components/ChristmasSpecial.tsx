import React, { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Gift, Snowflake, TreePine, PartyPopper, Sparkles, Scissors, Check } from 'lucide-react';
import Button from './ui/Button';
import { CHRISTMAS_WHATSAPP_LINK } from '../constants';
import Snowfall from './christmas/Snowfall';
import ChristmasLights from './christmas/ChristmasLights';
import Ornament from './christmas/Ornament';
import Countdown from './christmas/Countdown';
import LuxuryTree from './christmas/LuxuryTree';
import { fireConfetti } from './christmas/confetti';

// Tópicos: cada ocasião com os serviços do salão que combinam com ela
const TOPICS = [
  {
    icon: TreePine,
    kicker: 'Ceia de Natal',
    title: 'Se arrume para a ceia conosco',
    text: 'Penteado, finalização e uma make elegante para você brilhar na mesa e nas fotos de família.',
    services: ['Penteado', 'Finalização', 'Maquiagem'],
    color: 'text-brand-green',
    bg: 'bg-brand-green/15',
    border: 'hover:border-brand-green/70',
  },
  {
    icon: PartyPopper,
    kicker: 'Réveillon',
    title: 'Vire o ano impecável',
    text: 'Make com pele blindada, cílios e um cabelo pronto para durar até o último brinde.',
    services: ['Pele blindada', 'Cílios', 'Cabelo'],
    color: 'text-brand-yellow',
    bg: 'bg-brand-yellow/15',
    border: 'hover:border-brand-yellow/70',
  },
  {
    icon: Sparkles,
    kicker: 'Unhas de festa',
    title: 'Mãos prontas para o brinde',
    text: 'Nail art com dourado, vermelho ou glitter para combinar com o look das festas.',
    services: ['Nail art', 'Manicure', 'Spa dos pés'],
    color: 'text-brand-pink',
    bg: 'bg-brand-pink/15',
    border: 'hover:border-brand-pink/70',
  },
  {
    icon: Scissors,
    kicker: 'Barbearia',
    title: 'Corte e barba alinhados',
    text: 'Corte, design de barba e toalha quente para chegar no estilo à ceia e à virada.',
    services: ['Corte', 'Barba', 'Toalha quente'],
    color: 'text-brand-cyan',
    bg: 'bg-brand-cyan/15',
    border: 'hover:border-brand-cyan/70',
  },
];

// Luzes desfocadas flutuando no fundo
const BOKEH = [
  { left: '6%', top: '12%', size: 140, color: 'rgba(244,205,121,0.30)', duration: 16, dx: 40, dy: -60 },
  { left: '28%', top: '55%', size: 90, color: 'rgba(215,38,61,0.35)', duration: 12, dx: -30, dy: -40 },
  { left: '48%', top: '8%', size: 70, color: 'rgba(225,78,114,0.30)', duration: 14, dx: 25, dy: 50 },
  { left: '70%', top: '40%', size: 160, color: 'rgba(244,205,121,0.22)', duration: 18, dx: -50, dy: -30 },
  { left: '85%', top: '75%', size: 100, color: 'rgba(34,160,107,0.28)', duration: 13, dx: 30, dy: -50 },
  { left: '15%', top: '82%', size: 120, color: 'rgba(57,173,221,0.20)', duration: 15, dx: 45, dy: -35 },
];

// Seção especial de Natal (aparece quando CHRISTMAS_MODE está ligado em constants.ts)
const ChristmasSpecial: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

  // Chuva de confete quando a seção aparece pela primeira vez
  useEffect(() => {
    if (!isInView) return;
    const y = window.innerHeight * 0.8;
    fireConfetti({ x: 0, y, angle: -60, spread: 45, count: 80, power: 17 });
    fireConfetti({ x: window.innerWidth, y, angle: -120, spread: 45, count: 80, power: 17 });
  }, [isInView]);

  // Confete saindo do botão ao clicar
  const celebrate = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    fireConfetti({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2, spread: 80, count: 120, power: 15 });
  };

  return (
    <section ref={sectionRef} id="natal" className="relative overflow-hidden bg-brand-darker pt-28 pb-12 md:pt-36 md:pb-16">
      {/* Brilhos de fundo em vermelho e dourado + luzes desfocadas */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute -left-40 top-1/4 h-[520px] w-[520px] rounded-full opacity-25"
          style={{ background: 'radial-gradient(circle, rgba(215,38,61,0.9) 0%, rgba(215,38,61,0) 70%)' }}
        />
        <div
          className="absolute -right-40 bottom-0 h-[560px] w-[560px] rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, rgba(244,205,121,0.9) 0%, rgba(244,205,121,0) 70%)' }}
        />
        {BOKEH.map((b, i) => (
          <span
            key={i}
            className="bokeh"
            style={
              {
                left: b.left,
                top: b.top,
                width: b.size,
                height: b.size,
                background: b.color,
                animationDuration: `${b.duration}s`,
                '--dx': `${b.dx}px`,
                '--dy': `${b.dy}px`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <ChristmasLights />
      <Snowfall count={35} />

      {/* Bolas de Natal penduradas (telas maiores) */}
      <div className="hidden md:block">
        <Ornament color="#9E1B32" size={44} stringLength={110} className="right-[4%]" />
        <Ornament color="#F4CD79" size={32} stringLength={60} delay={0.9} className="right-[15%]" />
        <Ornament color="#E9D5A6" size={36} stringLength={30} delay={1.7} className="right-[30%]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <span className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.3em] text-brand-yellow">
              <Snowflake size={16} className="animate-[spin_8s_linear_infinite]" />
              Natal &amp; Réveillon na Beleza Urbana
            </span>
            <h2 className="mb-6 text-4xl font-black uppercase leading-[0.95] tracking-tighter text-white sm:text-5xl md:text-6xl">
              Se arrume com a gente para <span className="text-shimmer">a ceia e o réveillon</span>
            </h2>
            <p className="mb-10 max-w-xl border-l-4 border-brand-red pl-6 text-lg font-medium text-gray-300 md:text-xl">
              Você chega, relaxa no nosso bar com um drink e sai com o visual pronto para as fotos. Cabelo, maquiagem,
              unhas e barba no mesmo lugar, com quem entende de brilho.
            </p>

            <Countdown className="mb-10" />

            <div className="flex flex-col items-start gap-4">
              <a
                href={CHRISTMAS_WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block"
                onClick={celebrate}
              >
                <Button>
                  <span className="inline-flex items-center gap-3 text-left">
                    <span>Quero me arrumar para as festas</span>
                    <Gift size={18} className="shrink-0" />
                  </span>
                </Button>
              </a>
              <p className="text-sm font-medium text-gray-400">
                Dezembro passa voando: garanta seu horário pelo WhatsApp.
              </p>
            </div>
          </motion.div>

          <motion.div
            className="mx-auto w-full max-w-[300px] sm:max-w-[360px] lg:col-span-5 lg:max-w-[440px]"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <LuxuryTree />
            <div className="-mt-2 flex items-center justify-center gap-4 text-[11px] font-bold uppercase tracking-[0.5em] text-brand-yellow/90">
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-brand-yellow/70" />
              Boas Festas
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-brand-yellow/70" />
            </div>
          </motion.div>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {TOPICS.map(({ icon: Icon, kicker, title, text, services, color, bg, border }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className={`border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition-colors duration-300 hover:bg-white/[0.07] xl:p-7 ${border}`}
            >
              <div className="mb-5 flex items-center justify-between gap-3">
                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${bg} ${color}`}>
                  <Icon size={24} />
                </div>
                <span className={`text-right text-[11px] font-bold uppercase tracking-[0.25em] ${color}`}>{kicker}</span>
              </div>
              <h3 className="mb-3 break-words text-xl font-black uppercase leading-tight text-white">{title}</h3>
              <p className="mb-5 text-sm font-medium leading-relaxed text-gray-400">{text}</p>
              <ul className="flex flex-wrap gap-2">
                {services.map((service) => (
                  <li
                    key={service}
                    className="flex items-center gap-1.5 border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-gray-200"
                  >
                    <Check size={12} className={color} />
                    {service}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ChristmasSpecial;
