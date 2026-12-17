import React, { useMemo } from 'react';

interface SnowfallProps {
  /** Quantidade de flocos de neve */
  count?: number;
  /** Classes extras (ex.: z-index) */
  className?: string;
}

// Neve caindo, feita só com CSS (leve). Não bloqueia cliques e some para quem prefere menos movimento.
const Snowfall: React.FC<SnowfallProps> = ({ count = 50, className = '' }) => {
  const flakes = useMemo(
    () =>
      Array.from({ length: count }, (_, id) => {
        const size = 2 + Math.random() * 5;
        return {
          id,
          size,
          left: Math.random() * 100,
          opacity: 0.3 + Math.random() * 0.6,
          fallDuration: 9 + Math.random() * 12,
          delay: -Math.random() * 20,
          sway: 8 + Math.random() * 22,
          swayDuration: 2 + Math.random() * 3,
        };
      }),
    [count]
  );

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {flakes.map((flake) => (
        <span
          key={flake.id}
          className="snowflake"
          style={{
            left: `${flake.left}%`,
            width: flake.size,
            height: flake.size,
            animationDuration: `${flake.fallDuration}s`,
            animationDelay: `${flake.delay}s`,
          }}
        >
          <span
            style={
              {
                opacity: flake.opacity,
                filter: flake.size > 5.5 ? 'blur(1px)' : undefined,
                animationDuration: `${flake.swayDuration}s`,
                '--sway': `${flake.sway}px`,
              } as React.CSSProperties
            }
          />
        </span>
      ))}
    </div>
  );
};

export default Snowfall;
