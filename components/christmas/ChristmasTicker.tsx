import React from 'react';
import { Snowflake, Sparkles } from 'lucide-react';
import Marquee from '../ui/Marquee';

const MAIN_MESSAGES = [
  'Natal na Beleza Urbana',
  'Se arrume para a ceia com a gente',
  'Réveillon com brilho',
  'Agende pelo WhatsApp',
];

const SERVICES_LINE = ['Cabelo', 'Maquiagem', 'Unhas', 'Cílios', 'Sobrancelhas', 'Barba', 'Pele blindada'];

// Duas faixas cruzadas rolando com mensagens de Natal (só decoração)
const ChristmasTicker: React.FC = () => (
  <div className="relative h-44 overflow-hidden bg-brand-darker md:h-52" aria-hidden="true">
    <div className="absolute left-[-5%] top-[62%] w-[110%] -translate-y-1/2 rotate-[3deg] bg-brand-yellow py-2 md:py-3">
      <Marquee
        items={SERVICES_LINE}
        speed={45}
        gap={32}
        direction="right"
        fadeEdges={false}
        interactive={false}
        renderItem={(text) => (
          <span className="flex items-center gap-8 whitespace-nowrap text-sm font-black uppercase tracking-[0.2em] text-brand-darker md:text-base">
            {text}
            <Sparkles size={16} className="text-brand-red" />
          </span>
        )}
      />
    </div>

    <div className="absolute left-[-5%] top-[40%] z-10 w-[110%] -translate-y-1/2 rotate-[-4deg] bg-brand-red py-3 shadow-[0_12px_40px_rgba(215,38,61,0.45)] md:py-4">
      <Marquee
        items={MAIN_MESSAGES}
        speed={70}
        gap={40}
        fadeEdges={false}
        interactive={false}
        renderItem={(text) => (
          <span className="flex items-center gap-10 whitespace-nowrap text-lg font-black uppercase tracking-wide text-white md:text-2xl">
            {text}
            <Snowflake size={22} className="text-brand-yellow" />
          </span>
        )}
      />
    </div>
  </div>
);

export default ChristmasTicker;
