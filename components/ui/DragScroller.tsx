import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface DragScrollerProps {
  children: React.ReactNode;
  className?: string;
  ariaLabel?: string;
}

// Faixa horizontal que rola arrastando: com o mouse (clicar e arrastar) e com o dedo no celular.
// Tem setas e uma barra que mostra em que parte da faixa a pessoa está.
const DragScroller: React.FC<DragScrollerProps> = ({ children, className = '', ariaLabel }) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, startX: 0, startScroll: 0, moved: false });
  const [dragging, setDragging] = useState(false);
  const [progress, setProgress] = useState(0);
  const [visibleRatio, setVisibleRatio] = useState(1);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const update = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    setProgress(max > 0 ? track.scrollLeft / max : 0);
    setVisibleRatio(track.scrollWidth > 0 ? track.clientWidth / track.scrollWidth : 1);
    setCanPrev(track.scrollLeft > 4);
    setCanNext(track.scrollLeft < max - 4);
  }, []);

  useEffect(() => {
    update();
    const track = trackRef.current;
    if (!track) return;
    const observer = new ResizeObserver(update);
    observer.observe(track);
    return () => observer.disconnect();
  }, [update]);

  const endDrag = () => {
    drag.current.active = false;
    setDragging(false);
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    // No celular o arraste com o dedo já é nativo; aqui cuidamos do mouse
    if (event.pointerType !== 'mouse' || event.button !== 0 || !trackRef.current) return;
    drag.current = { active: true, startX: event.clientX, startScroll: trackRef.current.scrollLeft, moved: false };
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    const track = trackRef.current;
    if (!state.active || !track) return;
    if (event.buttons !== 1) {
      endDrag();
      return;
    }
    const dx = event.clientX - state.startX;
    if (!state.moved && Math.abs(dx) > 5) {
      state.moved = true;
      setDragging(true);
      track.setPointerCapture(event.pointerId);
    }
    if (state.moved) track.scrollLeft = state.startScroll - dx;
  };

  // Se a pessoa arrastou, soltar o mouse não conta como clique no card
  const handleClickCapture = (event: React.MouseEvent) => {
    if (drag.current.moved) {
      event.preventDefault();
      event.stopPropagation();
      drag.current.moved = false;
    }
  };

  const scrollPage = (direction: number) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: 'smooth' });
  };

  const thumb = Math.max(visibleRatio, 0.12);

  return (
    <div className={className}>
      <div
        ref={trackRef}
        role="region"
        aria-label={ariaLabel}
        onScroll={update}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={handleClickCapture}
        onDragStart={(event) => event.preventDefault()}
        className={`scrollbar-hide flex gap-4 overflow-x-auto pb-2 ${
          dragging ? 'cursor-grabbing select-none' : 'cursor-grab snap-x snap-mandatory'
        }`}
      >
        {children}
      </div>

      <div className="mt-6 flex items-center gap-4">
        <div className="relative h-1 flex-1 overflow-hidden bg-white/10">
          <div
            className="absolute inset-y-0 bg-gradient-to-r from-brand-pink via-brand-purple to-brand-cyan transition-[left] duration-150"
            style={{ width: `${thumb * 100}%`, left: `${progress * (1 - thumb) * 100}%` }}
          />
        </div>
        <button
          type="button"
          onClick={() => scrollPage(-1)}
          disabled={!canPrev}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors enabled:hover:border-brand-pink enabled:hover:bg-brand-pink disabled:opacity-30"
          aria-label="Voltar"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          type="button"
          onClick={() => scrollPage(1)}
          disabled={!canNext}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors enabled:hover:border-brand-pink enabled:hover:bg-brand-pink disabled:opacity-30"
          aria-label="Avançar"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default DragScroller;
