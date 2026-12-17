import React from 'react';

// Cores das lâmpadas: as cores da marca + vermelho e verde natalinos
const BULB_COLORS = ['#E14E72', '#F4CD79', '#39ADDD', '#D7263D', '#22A06B', '#8303AF'];

interface ChristmasLightsProps {
  /** Quantidade de lâmpadas (o que sobrar fica escondido em telas menores) */
  count?: number;
  className?: string;
}

// Varal de luzes piscando, para o topo de uma seção (a seção precisa ter "relative")
const ChristmasLights: React.FC<ChristmasLightsProps> = ({ count = 48, className = '' }) => (
  <div className={`pointer-events-none absolute inset-x-0 top-0 h-16 overflow-hidden ${className}`} aria-hidden="true">
    <ul className="xmas-lights">
      {Array.from({ length: count }, (_, i) => (
        <li
          key={i}
          style={
            {
              '--bulb': BULB_COLORS[i % BULB_COLORS.length],
              animationDelay: `${(i % 5) * 0.3}s`,
              animationDuration: `${1.2 + (i % 4) * 0.35}s`,
            } as React.CSSProperties
          }
        />
      ))}
    </ul>
  </div>
);

export default ChristmasLights;
