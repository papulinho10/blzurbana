import React from 'react';

// Gorro de Papai Noel para colocar sobre o logo
const SantaHat: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 64 56" className={className} aria-hidden="true">
    {/* Corpo vermelho, caindo para a direita */}
    <path d="M10 40 C12 22 24 8 40 8 C52 8 58 18 58 30 C54 24 48 22 44 26 C46 30 48 36 48 40 Z" fill="#D7263D" />
    {/* Sombra da dobra */}
    <path d="M40 8 C52 8 58 18 58 30 C54 24 48 22 44 26 C42 18 40 12 40 8 Z" fill="#000000" opacity="0.18" />
    {/* Pompom */}
    <circle cx="57" cy="33" r="6.5" fill="#ffffff" />
    {/* Barra de pelúcia */}
    <rect x="4" y="37" width="48" height="13" rx="6.5" fill="#ffffff" />
  </svg>
);

export default SantaHat;
