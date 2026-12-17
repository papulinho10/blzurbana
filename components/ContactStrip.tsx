import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Instagram, MapPin, ArrowUpRight, LucideIcon } from 'lucide-react';
import { WHATSAPP_LINK, INSTAGRAM_LINK, GOOGLE_MAPS_LINK } from '../constants';

interface Contact {
  href: string;
  icon: LucideIcon;
  title: string;
  detail: string;
  color: string;
  iconBg: string;
  iconHover: string;
  pulse?: string;
}

const CONTACTS: Contact[] = [
  {
    href: WHATSAPP_LINK,
    icon: MessageCircle,
    title: 'Agende pelo WhatsApp',
    detail: '(54) 99954-1257',
    color: 'text-[#25D366]',
    iconBg: 'bg-[#25D366]/10 group-hover:bg-[#25D366]',
    iconHover: 'group-hover:text-black',
    pulse: 'bg-[#25D366]/30',
  },
  {
    href: INSTAGRAM_LINK,
    icon: Instagram,
    title: 'Siga o movimento',
    detail: '@blzaurbana_',
    color: 'text-brand-pink',
    iconBg: 'bg-brand-pink/10 group-hover:bg-brand-pink',
    iconHover: 'group-hover:text-white',
  },
  {
    href: GOOGLE_MAPS_LINK,
    icon: MapPin,
    title: 'Visite o espaço',
    detail: 'Avelino Alves de Moraes, 88 · Centro',
    color: 'text-brand-cyan',
    iconBg: 'bg-brand-cyan/10 group-hover:bg-brand-cyan',
    iconHover: 'group-hover:text-black',
  },
];

// Faixa de contato compacta: WhatsApp, Instagram e endereço numa barra só
const ContactStrip: React.FC = () => {
  return (
    <section id="contato" className="relative bg-brand-darker py-10 md:py-12">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-brand-pink via-brand-purple to-brand-cyan p-px shadow-[0_0_40px_rgba(131,3,175,0.25)]"
        >
          <div className="grid grid-cols-1 divide-y divide-white/10 bg-[#120819] md:grid-cols-3 md:divide-x md:divide-y-0">
            {CONTACTS.map(({ href, icon: Icon, title, detail, color, iconBg, iconHover, pulse }) => (
              <a
                key={title}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 px-5 py-4 transition-colors duration-300 hover:bg-white/[0.04] md:px-6 md:py-5"
              >
                <span className="relative flex h-12 w-12 shrink-0 items-center justify-center">
                  {pulse && (
                    <span
                      aria-hidden="true"
                      className={`absolute inset-0 rounded-full motion-safe:animate-ping ${pulse}`}
                      style={{ animationDuration: '2.4s' }}
                    />
                  )}
                  <span className={`relative flex h-12 w-12 items-center justify-center rounded-full transition-colors duration-300 ${iconBg}`}>
                    <Icon size={22} className={`transition-colors duration-300 ${color} ${iconHover}`} />
                  </span>
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-black uppercase tracking-wide text-white">{title}</span>
                  <span className="block text-sm font-medium leading-snug text-gray-400">{detail}</span>
                </span>

                <ArrowUpRight
                  size={20}
                  className={`shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${color}`}
                />
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactStrip;
