import React from 'react';
import { Star, Quote, ExternalLink } from 'lucide-react';
import { TESTIMONIALS } from '../constants';
import type { Testimonial } from '../types';
import Button from './ui/Button';
import Marquee from './ui/Marquee';

const Testimonials: React.FC = () => {
  const googleReviewsLink = "https://www.google.com/search?sca_esv=89aaa52b873f06b6&rlz=1C1ONGR_enBR1153BR1153&sxsrf=ANbL-n71UKEpow04cUJNPcVJmLOmU27KqQ:1770322938442&si=AL3DRZEsmMGCryMMFSHJ3StBhOdZ2-6yYkXd_doETEE1OR-qOT23_PWVJ8BZ0JRW-9VYc_D8Fh20_FLX1xPKEvf4BCtHGgaqI-t8bdi2crnvLFprDlpFp3Ru8ZHh7Sdzm0UZ7gjizg-WbB9vqVzD6b5OMrcdLMVqpdowDc3lJI6vI-9R2mN_6_A%3D&q=Sal%C3%A3o+de+Beleza+Gramado+-+Beleza+Urbana+Coment%C3%A1rios&sa=X&ved=2ahUKEwj1n4jvlsOSAxWJqZUCHcEANBcQ0bkNegQIIxAH&biw=1536&bih=703&dpr=1.25";

  // Card de cada avaliação na faixa
  const renderReview = (testimonial: Testimonial) => (
    <figure className="relative flex w-[290px] shrink-0 flex-col border border-white/10 bg-[#150a1f] p-7 transition-colors duration-300 hover:border-brand-purple sm:w-[360px]">
      <Quote size={56} aria-hidden="true" className="absolute right-5 top-5 text-brand-purple/25" />

      <div className="mb-5 flex gap-1 text-brand-yellow" aria-label={`${testimonial.rating} de 5 estrelas`}>
        {Array.from({ length: testimonial.rating }, (_, i) => (
          <Star key={i} size={18} fill="currentColor" />
        ))}
      </div>

      <blockquote className="relative z-10 mb-6 flex-1 font-medium leading-relaxed text-gray-300">
        “{testimonial.content}”
      </blockquote>

      <figcaption className="flex items-center gap-4 border-t border-white/10 pt-5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-pink to-brand-purple text-lg font-black text-white">
          {testimonial.name.charAt(0)}
        </div>
        <div>
          <p className="font-bold uppercase text-white">{testimonial.name}</p>
          <p className="text-xs font-medium text-gray-500">Avaliação no Google</p>
        </div>
      </figcaption>
    </figure>
  );

  return (
    <section id="vibe" className="py-24 bg-[#08020D] relative overflow-hidden">
      {/* Neon Lines BG */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8303af20_1px,transparent_1px),linear-gradient(to_bottom,#8303af20_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>

      <div className="relative z-10 mx-auto mb-14 max-w-7xl px-6 text-center">
        <div className="mb-4 flex items-center justify-center gap-1 text-brand-yellow">
          {Array.from({ length: 5 }, (_, i) => (
            <Star key={i} size={16} fill="currentColor" />
          ))}
          <span className="ml-2 text-[10px] font-bold uppercase tracking-[0.25em] text-gray-400 sm:text-xs sm:tracking-[0.3em]">
            Avaliações no Google
          </span>
        </div>
        <h2 className="font-black text-4xl md:text-5xl text-white mb-4 uppercase">
          Quem vive a <span className="text-brand-cyan">Vibe</span>
        </h2>
        <div className="w-32 h-1 bg-gradient-to-r from-brand-pink via-brand-purple to-brand-cyan mx-auto"></div>
      </div>

      <div className="relative z-10">
        <Marquee
          items={TESTIMONIALS}
          renderItem={renderReview}
          speed={30}
          gap={24}
          ariaLabel="Avaliações de clientes no Google"
        />
      </div>

      <div className="relative z-10 mt-14 flex justify-center px-6">
        <a href={googleReviewsLink} target="_blank" rel="noopener noreferrer">
          <Button variant="outline" className="group border-white text-white hover:border-brand-yellow hover:text-brand-yellow">
            VER MAIS AVALIAÇÕES NO GOOGLE
            <ExternalLink size={16} className="ml-2 group-hover:scale-110 transition-transform" />
          </Button>
        </a>
      </div>
    </section>
  );
};

export default Testimonials;
