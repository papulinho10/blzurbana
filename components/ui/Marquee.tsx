import React, { useLayoutEffect, useRef, useState } from 'react';

interface MarqueeProps<T> {
  /** Itens da faixa */
  items: T[];
  /** Como desenhar cada item. isClone = cópia usada só para o efeito infinito */
  renderItem: (item: T, index: number, isClone: boolean) => React.ReactNode;
  /** Velocidade em pixels por segundo */
  speed?: number;
  /** Espaço entre os itens, em px */
  gap?: number;
  /** Sentido da rolagem */
  direction?: 'left' | 'right';
  /** Esmaecer as bordas laterais */
  fadeEdges?: boolean;
  className?: string;
  /** Nome da faixa para leitores de tela */
  ariaLabel?: string;
}

const FADE_MASK = 'linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)';

// Faixa com rolagem automática e infinita.
// Pausa ao passar o mouse (ou enquanto o dedo está na tela, no celular).
function Marquee<T>({
  items,
  renderItem,
  speed = 40,
  gap = 24,
  direction = 'left',
  fadeEdges = true,
  className = '',
  ariaLabel,
}: MarqueeProps<T>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const firstSetRef = useRef<HTMLDivElement>(null);
  const [repeats, setRepeats] = useState(1);
  const [duration, setDuration] = useState(30);
  const [paused, setPaused] = useState(false);

  // Repete os itens o suficiente para cobrir a tela e calcula a duração pela velocidade
  useLayoutEffect(() => {
    const container = containerRef.current;
    const firstSet = firstSetRef.current;
    if (!container || !firstSet) return;

    const measure = () => {
      const setWidth = firstSet.offsetWidth;
      if (!setWidth) return;
      const needed = Math.min(12, Math.max(1, Math.ceil(container.offsetWidth / setWidth)));
      setRepeats(needed);
      setDuration((setWidth * needed) / speed);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    observer.observe(firstSet);
    // Mede de novo quando a página e as fontes terminam de carregar
    window.addEventListener('load', measure);
    document.fonts?.ready.then(measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('load', measure);
    };
  }, [speed, items.length]);

  const renderSet = (copy: number, rep: number) => {
    const isOriginal = copy === 0 && rep === 0;
    return (
      <div
        key={`${copy}-${rep}`}
        ref={isOriginal ? firstSetRef : undefined}
        className="flex shrink-0 items-stretch"
        style={{ gap, paddingRight: gap }}
        aria-hidden={isOriginal ? undefined : true}
      >
        {items.map((item, index) => (
          <React.Fragment key={index}>{renderItem(item, index, !isOriginal)}</React.Fragment>
        ))}
      </div>
    );
  };

  return (
    <div
      ref={containerRef}
      className={`marquee relative overflow-hidden ${className}`}
      style={fadeEdges ? { maskImage: FADE_MASK, WebkitMaskImage: FADE_MASK } : undefined}
      data-paused={paused}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
      onTouchCancel={() => setPaused(false)}
      role={ariaLabel ? 'region' : undefined}
      aria-label={ariaLabel}
    >
      <div
        className="marquee-track flex w-max items-stretch"
        style={{
          animationDuration: `${duration}s`,
          animationDirection: direction === 'right' ? 'reverse' : 'normal',
        }}
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-stretch">
            {Array.from({ length: repeats }, (_, rep) => renderSet(copy, rep))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Marquee;
