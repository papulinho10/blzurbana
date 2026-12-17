import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';

interface MarqueeProps<T> {
  /** Itens da faixa */
  items: T[];
  /** Como desenhar cada item. isClone = cópia usada só para o efeito infinito */
  renderItem: (item: T, index: number, isClone: boolean) => React.ReactNode;
  /** Velocidade em pixels por segundo */
  speed?: number;
  /** Espaço entre os itens, em px */
  gap?: number;
  /** Sentido da rolagem automática */
  direction?: 'left' | 'right';
  /** Esmaecer as bordas laterais */
  fadeEdges?: boolean;
  /**
   * true: rola sozinha e a pessoa também pode arrastar para os dois lados (mouse ou dedo).
   * false: só rola sozinha (faixas decorativas).
   */
  interactive?: boolean;
  className?: string;
  /** Nome da faixa para leitores de tela */
  ariaLabel?: string;
}

const FADE_MASK = 'linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)';
const RESUME_AFTER_MS = 1500; // tempo parado depois que a pessoa solta a faixa

// Faixa com rolagem automática e infinita.
function Marquee<T>({
  items,
  renderItem,
  speed = 40,
  gap = 24,
  direction = 'left',
  fadeEdges = true,
  interactive = true,
  className = '',
  ariaLabel,
}: MarqueeProps<T>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const firstSetRef = useRef<HTMLDivElement>(null);
  const firstCopyRef = useRef<HTMLDivElement>(null);
  const [repeats, setRepeats] = useState(1);
  const [duration, setDuration] = useState(30);
  const [paused, setPaused] = useState(false);
  const copies = interactive ? 4 : 2;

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

  // ---------- Modo interativo: rola sozinha + arrastar ----------
  const position = useRef(-1); // -1 = ainda não começou
  const lastSet = useRef(0);
  const holdUntil = useRef(0);
  const hovering = useRef(false);
  const drag = useRef({ active: false, startX: 0, startPosition: 0, moved: false });
  const [dragging, setDragging] = useState(false);

  // Mantém a posição dentro da 2ª cópia, para sempre haver fotos dos dois lados
  const wrap = (value: number, copyWidth: number) => {
    let result = value;
    while (result < copyWidth) result += copyWidth;
    while (result >= copyWidth * 2) result -= copyWidth;
    return result;
  };

  useEffect(() => {
    if (!interactive) return;
    const scroller = containerRef.current;
    if (!scroller) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    let last = performance.now();
    let visible = true;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    }, { rootMargin: '200px' });
    observer.observe(scroller);

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const copyWidth = firstCopyRef.current?.offsetWidth ?? 0;

      if (copyWidth > 0) {
        if (position.current < 0) position.current = copyWidth;

        // A pessoa rolou com o dedo ou o trackpad? Assume a posição dela e espera um pouco
        if (!drag.current.active && Math.abs(scroller.scrollLeft - lastSet.current) > 1) {
          position.current = scroller.scrollLeft;
          holdUntil.current = Math.max(holdUntil.current, now + RESUME_AFTER_MS);
        }

        const autoScroll =
          !reduceMotion && visible && !hovering.current && !drag.current.active && now > holdUntil.current;
        if (autoScroll) position.current += (direction === 'right' ? -1 : 1) * speed * dt;

        // Volta para a cópia do meio (invisível, as cópias são iguais), menos com o dedo na tela
        const touching = holdUntil.current === Infinity;
        if (!touching) position.current = wrap(position.current, copyWidth);

        if (Math.abs(scroller.scrollLeft - position.current) > 0.5) scroller.scrollLeft = position.current;
        lastSet.current = scroller.scrollLeft;
      }

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [interactive, speed, direction]);

  const endDrag = () => {
    if (drag.current.active) holdUntil.current = performance.now() + RESUME_AFTER_MS;
    drag.current.active = false;
    setDragging(false);
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    // No celular, o arraste com o dedo é o do próprio navegador; aqui cuidamos do mouse
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    drag.current = { active: true, startX: event.clientX, startPosition: position.current, moved: false };
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    const scroller = containerRef.current;
    const copyWidth = firstCopyRef.current?.offsetWidth ?? 0;
    if (!state.active || !scroller || !copyWidth) return;
    if (event.buttons !== 1) {
      endDrag();
      return;
    }
    const dx = event.clientX - state.startX;
    if (!state.moved && Math.abs(dx) > 5) {
      state.moved = true;
      setDragging(true);
      scroller.setPointerCapture(event.pointerId);
    }
    if (!state.moved) return;

    let next = state.startPosition - dx;
    const wrapped = wrap(next, copyWidth);
    if (wrapped !== next) {
      state.startPosition += wrapped - next;
      next = wrapped;
    }
    position.current = next;
    scroller.scrollLeft = next;
    lastSet.current = scroller.scrollLeft;
  };

  // Se a pessoa arrastou, soltar o mouse não conta como clique na foto
  const handleClickCapture = (event: React.MouseEvent) => {
    if (drag.current.moved) {
      event.preventDefault();
      event.stopPropagation();
      drag.current.moved = false;
    }
  };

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

  const copiesMarkup = Array.from({ length: copies }, (_, copy) => (
    <div key={copy} ref={copy === 0 ? firstCopyRef : undefined} className="flex shrink-0 items-stretch">
      {Array.from({ length: repeats }, (_, rep) => renderSet(copy, rep))}
    </div>
  ));

  const mask = fadeEdges ? { maskImage: FADE_MASK, WebkitMaskImage: FADE_MASK } : undefined;

  if (interactive) {
    return (
      <div
        ref={containerRef}
        role={ariaLabel ? 'region' : undefined}
        aria-label={ariaLabel}
        className={`scrollbar-hide overflow-x-auto overscroll-x-contain ${
          dragging ? 'cursor-grabbing select-none' : 'cursor-grab'
        } ${className}`}
        style={mask}
        onMouseEnter={() => {
          hovering.current = true;
        }}
        onMouseLeave={() => {
          hovering.current = false;
        }}
        onTouchStart={() => {
          holdUntil.current = Infinity;
        }}
        onTouchEnd={() => {
          holdUntil.current = performance.now() + RESUME_AFTER_MS;
        }}
        onTouchCancel={() => {
          holdUntil.current = performance.now() + RESUME_AFTER_MS;
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={handleClickCapture}
        onDragStart={(event) => event.preventDefault()}
      >
        <div className="flex w-max items-stretch">{copiesMarkup}</div>
      </div>
    );
  }

  // Modo só automático (CSS), para as faixas decorativas
  return (
    <div
      ref={containerRef}
      className={`marquee relative overflow-hidden ${className}`}
      style={mask}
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
        {copiesMarkup}
      </div>
    </div>
  );
}

export default Marquee;
