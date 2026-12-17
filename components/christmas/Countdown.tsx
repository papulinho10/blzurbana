import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

// Até 24/12 conta para o Natal; de 25/12 a 31/12 conta para o Réveillon; fora disso não aparece
function getTarget(now: Date): { label: string; date: Date } | null {
  const month = now.getMonth();
  const year = now.getFullYear();
  if (month === 10 || (month === 11 && now.getDate() < 25)) {
    return { label: 'o Natal', date: new Date(year, 11, 25) };
  }
  if (month === 11) {
    return { label: 'o Réveillon', date: new Date(year + 1, 0, 1) };
  }
  return null;
}

const pad = (value: number) => String(value).padStart(2, '0');

// Contagem regressiva ao vivo, com os números "virando"
const Countdown: React.FC<{ className?: string }> = ({ className = '' }) => {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const target = getTarget(now);
  if (!target) return null;

  const diff = Math.max(0, target.date.getTime() - now.getTime());
  const units = [
    { label: 'Dias', value: Math.floor(diff / 86_400_000) },
    { label: 'Horas', value: Math.floor(diff / 3_600_000) % 24 },
    { label: 'Min', value: Math.floor(diff / 60_000) % 60 },
    { label: 'Seg', value: Math.floor(diff / 1000) % 60 },
  ];

  return (
    <div className={className}>
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-gray-400">Faltam para {target.label}</p>
      <div className="flex gap-2 sm:gap-3">
        {units.map(({ label, value }) => (
          <div
            key={label}
            className="relative w-[4.25rem] overflow-hidden border border-white/15 bg-white/[0.06] pb-2 pt-3 text-center shadow-[0_0_30px_rgba(244,205,121,0.10)] backdrop-blur-sm sm:w-20 md:w-24"
          >
            <div className="relative h-9 overflow-hidden md:h-12">
              <AnimatePresence initial={false}>
                <motion.span
                  key={value}
                  initial={{ y: '-100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  exit={{ y: '100%', opacity: 0 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="absolute inset-0 flex items-center justify-center text-3xl font-black tabular-nums text-white md:text-5xl"
                >
                  {pad(value)}
                </motion.span>
              </AnimatePresence>
            </div>
            <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.25em] text-brand-yellow md:text-xs">
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Countdown;
