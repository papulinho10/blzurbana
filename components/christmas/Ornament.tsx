import React, { useId } from 'react';

interface OrnamentProps {
  /** Cor da bola */
  color: string;
  /** Largura em px */
  size?: number;
  /** Comprimento do fio em px */
  stringLength?: number;
  /** Atraso do balanço, em segundos */
  delay?: number;
  /** Posição (ex.: "right-[10%]") */
  className?: string;
}

// Bola de Natal pendurada por um fio, balançando de leve
const Ornament: React.FC<OrnamentProps> = ({ color, size = 44, stringLength = 60, delay = 0, className = '' }) => {
  const gradientId = `ornament-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  return (
    <div
      className={`xmas-swing pointer-events-none absolute top-0 flex flex-col items-center ${className}`}
      style={{ animationDelay: `${delay}s` }}
      aria-hidden="true"
    >
      <div className="w-px bg-white/30" style={{ height: stringLength }} />
      <svg
        width={size}
        height={size * (52 / 44)}
        viewBox="0 0 44 52"
        className="drop-shadow-[0_8px_18px_rgba(0,0,0,0.45)]"
      >
        <defs>
          <radialGradient id={gradientId} cx="35%" cy="38%" r="70%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="20%" stopColor={color} />
            <stop offset="80%" stopColor={color} />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.4" />
          </radialGradient>
        </defs>
        <rect x="16" y="1" width="12" height="10" rx="2" fill="#F4CD79" />
        <circle cx="22" cy="30" r="20" fill={`url(#${gradientId})`} />
        <path d="M4.5 27 Q22 35 39.5 27" fill="none" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="2" />
        <path d="M5 35 Q22 43 39 35" fill="none" stroke="#F4CD79" strokeOpacity="0.75" strokeWidth="1.5" />
      </svg>
    </div>
  );
};

export default Ornament;
