import { Heart, Zap, Sparkles, Users } from 'lucide-react';
import { Service, Testimonial, Benefit, FaqItem } from './types';

// Updated Contact Info
export const WHATSAPP_NUMBER = "5554999541257"; 
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=Olá! Gostaria de agendar um horário e viver a experiência Beleza Urbana.`;
export const INSTAGRAM_LINK = "https://www.instagram.com/blzaurbana_/";
export const ADDRESS = "Avelino Alves de Moraes, 88 - Centro, Gramado - RS, 95670-000";
export const GOOGLE_MAPS_LINK = "https://www.google.com/maps/search/?api=1&query=Avelino+Alves+de+Moraes,+88+-+Centro,+Gramado+-+RS,+95670-000";

// Tema de Natal: mude para false para desligar todas as decorações natalinas depois das festas
export const CHRISTMAS_MODE = true;
export const CHRISTMAS_WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Olá! Quero me arrumar com vocês para as festas de fim de ano. Quais horários vocês têm disponíveis?')}`;

export const NAV_LINKS = [
  { name: 'SERVIÇOS', href: '#servicos' },
  { name: 'PORTFÓLIO', href: '#galeria' },
  { name: 'CONTATO', href: '#contato' },
];

export const BENEFITS: Benefit[] = [
  {
    id: 1,
    title: "Quebra de Padrões",
    description: "Beleza sem regras, do seu jeito.",
    icon: Zap,
  },
  {
    id: 2,
    title: "Autoestima",
    description: "Se amar do jeito que é.",
    icon: Heart,
  },
  {
    id: 3,
    title: "Interior e Exterior",
    description: "Sentir-se bem e se expressar.",
    icon: Sparkles,
  },
  {
    id: 4,
    title: "Dinamismo & União",
    description: "Plural, diverso e em movimento.",
    icon: Users,
  },
];

export const SERVICES: Service[] = [
  {
    id: 1,
    title: "Cor e Corte",
    tagline: "Saúde, brilho e movimento para todos os tipos de fios.",
    highlights: ["Especialistas em tricologia", "Produtos de alta performance", "Todos os tipos de fios"],
    description: "Tratamentos capilares e cuidados completos para realçar sua beleza natural.",
    fullDescription: "Não é apenas tratar o cabelo, é revitalizar sua identidade. Nossos especialistas em tricologia oferecem cronogramas capilares completos e tratamentos profundos. Utilizamos produtos de alta performance que garantem saúde, brilho e movimento para todos os tipos de fios.",
    features: [
      "Terapia Capilar",
      "Hidratação Profunda",
      "Cronograma Capilar",
      "Finalização Premium"
    ],
    image: "/img/servicos/cor-e-corte-capa.webp",
    galleryImages: [
      "/img/servicos/cor-e-corte-1.webp",
      "/img/servicos/cor-e-corte-2.webp",
      "/img/servicos/cor-e-corte-3.webp"
    ],
    collaborators: [
      {
        id: 1,
        name: "David Andrade",
        role: "Hair Stylist",
        image: "/img/equipe/capilares-1.webp",
        instagramHandle: "@dwandrade",
        instagramLink: "https://instagram.com/dwandrade/"
      },
      {
        id: 2,
        name: "Mari Melo",
        role: "Hair Stylist",
        image: "/img/equipe/capilares-2.webp",
        instagramHandle: "@eumarimelo",
        instagramLink: "https://www.instagram.com/eumarimelo/"
      }
    ]
  },
  {
    id: 2,
    title: "Maquiagem Profissional",
    tagline: "Do natural glow ao artístico, com acabamento perfeito.",
    highlights: ["Marcas internacionais", "Longa duração", "Casamentos, formaturas e eventos"],
    description: "Maquiagem para eventos especiais, noivas, festas e produção completa com produtos premium.",
    fullDescription: "Realce seus traços com técnicas de maquiagem que variam do natural glow ao artístico impactante. Trabalhamos com marcas internacionais para garantir durabilidade e acabamento perfeito, seja para o seu casamento, formatura ou um evento exclusivo em Gramado.",
    features: [
      "Maquiagem Social e Artística",
      "Pacotes para Noivas",
      "Pele Blindada",
      "Aplicação de Cílios"
    ],
    image: "/img/servicos/maquiagem-capa.webp",
    imagePosition: "center 40%",
    galleryImages: [
      "/img/servicos/maquiagem-1.webp",
      "/img/servicos/maquiagem-2.webp",
      "/img/servicos/maquiagem-3.webp",
      "/img/portfolio/trabalho-01.webp",
      "/img/servicos/maquiagem-5.webp"
    ],
    collaborators: [
      {
        id: 4,
        name: "Junior Maciel",
        role: "Makeup Artist",
        image: "/img/equipe/maquiagem-2.webp",
        instagramHandle: "@jrmacieel",
        instagramLink: "https://www.instagram.com/jrmacieel/"
      },
      {
        id: 5,
        name: "Manuela Duarte",
        role: "Makeup Artist",
        image: "/img/equipe/maquiagem-1.webp",
        instagramHandle: "@manueladuartemakeup",
        instagramLink: "https://www.instagram.com/manueladuartemakeup/"
      },
      {
        id: 6,
        name: "David Andrade",
        role: "Makeup Artist",
        image: "/img/equipe/capilares-1.webp",
        instagramHandle: "@dwandrade",
        instagramLink: "https://instagram.com/dwandrade/"
      },
      {
        id: 9,
        name: "Diened",
        role: "Makeup Artist",
        image: "/img/equipe/maquiagem-3.webp",
        instagramHandle: "@distudierbeauty",
        instagramLink: "https://www.instagram.com/distudierbeauty?igsh=MXVwc3hmYnM0anR6bg%3D%3D"
      }
    ]
  },
  {
    id: 3,
    title: "Nail Design",
    tagline: "Suas unhas são a tela. A arte é por nossa conta.",
    highlights: ["Materiais esterilizados", "Esmaltes hipoalergênicos", "Longa duração"],
    description: "Cuidados completos para mãos e pés, nail art personalizada e esmaltação profissional.",
    fullDescription: "Suas unhas são telas em branco e nós somos os artistas. Oferecemos desde a manicure clássica impecável até alongamentos em acrílico com nail arts exclusivas. Utilizamos materiais esterilizados e esmaltes hipoalergênicos de longa duração.",
    features: [
      "Manicure e Pedicure",
      "Alongamento em Acrílico",
      "Nail Art Personalizada",
      "Spa dos Pés"
    ],
    image: "/img/servicos/nail-1.webp",
    galleryImages: [
      "/img/servicos/nail-1.webp",
      "/img/servicos/nail-2.webp",
      "/img/servicos/nail-3.webp"
    ],
    collaborators: [
      {
        id: 7,
        name: "Karen Berti",
        role: "Nail Designer",
        image: "/img/equipe/nail-karen.webp",
        instagramHandle: "@karenberti_nails",
        instagramLink: "https://www.instagram.com/karenberti_nails/"
      }
    ]
  },
  {
    id: 4,
    title: "Limpeza de Pele",
    tagline: "Pele renovada, hidratada e cheia de luminosidade.",
    highlights: ["Protocolo personalizado", "Para cada tipo de pele", "Renovação celular"],
    description: "Limpeza de pele profunda, tratamentos de limpeza facial e cuidados especializados para seu rosto.",
    fullDescription: "Renove o viço e a saúde da sua pele. Nossa limpeza de pele profunda remove impurezas, células mortas e cravos, promovendo a renovação celular. Protocolos personalizados para cada tipo de pele, garantindo hidratação e luminosidade.",
    features: [
      "Limpeza Profunda com Extração",
      "Peeling de Diamante",
      "Hidratação Profunda",
      "Massagem Facial Relaxante"
    ],
    image: "/img/servicos/limpeza-de-pele-1.webp",
    galleryImages: [
      "/img/servicos/limpeza-de-pele-1.webp",
      "/img/servicos/limpeza-de-pele-2.webp"
    ],
    collaborators: [
      {
        id: 8,
        name: "Natiele",
        role: "Esteticista",
        image: "/img/equipe/limpeza-de-pele.webp",
        instagramHandle: "@limpezadepele_nf",
        instagramLink: "https://www.instagram.com/limpezadepele_nf/"
      }
    ]
  },
  {
    id: 5,
    title: "Sobrancelhas & Cílios",
    tagline: "Um olhar marcante, com técnicas modernas.",
    highlights: ["Cílios naturais curvados", "Sobrancelhas alinhadas", "Design para o seu rosto"],
    description: "Realce seu olhar com design de sobrancelhas, lash lifting e brow lamination.",
    fullDescription: "Especialistas em valorizar o seu olhar. Oferecemos técnicas modernas como Lash Lifting para curvar e alongar os cílios naturais, e Brow Lamination para sobrancelhas volumosas e alinhadas, além do design clássico perfeito para o seu rosto.",
    features: [
      "Design de Sobrancelha",
      "Lash Lifting",
      "Brow Lamination",
      "Coloração de Fios"
    ],
    image: "/img/servicos/sobrancelhas-capa.webp",
    galleryImages: [
      "/img/servicos/sobrancelhas-1.webp"
    ],
    collaborators: []
  },
  {
    id: 6,
    title: "Barbearia",
    tagline: "Estilo, precisão e acabamento impecável.",
    highlights: ["Cortes modernos e clássicos", "Toalha quente", "Produtos premium"],
    description: "Cortes masculinos, barba e cuidados com estilo e precisão.",
    fullDescription: "Um espaço dedicado ao estilo masculino. Oferecemos cortes modernos e clássicos, além de design de barba com toalha quente e produtos premium para um acabamento impecável.",
    features: [
      "Corte Masculino",
      "Design de Barba",
      "Acabamento com Toalha Quente",
      "Hidratação Capilar"
    ],
    image: "/img/servicos/barbearia-1.webp",
    galleryImages: [
      "/img/servicos/barbearia-1.webp",
      "/img/servicos/barbearia-2.webp",
      "/img/servicos/barbearia-3.webp",
      "/img/servicos/barbearia-4.webp"
    ],
    collaborators: [
      {
        id: 10,
        name: "Otávio",
        role: "Barber",
        image: "https://picsum.photos/seed/otavio/400/400",
        instagramHandle: "@otaviorigol_",
        instagramLink: "https://www.instagram.com/otaviorigol_/"
      },
      {
        id: 11,
        name: "Davi",
        role: "Barber",
        image: "https://picsum.photos/seed/davi/400/400",
        instagramHandle: "@odavi_moraes",
        instagramLink: "https://www.instagram.com/odavi_moraes/"
      },
      {
        id: 12,
        name: "Angélica",
        role: "Barber",
        image: "https://picsum.photos/seed/angelica/400/400",
        instagramHandle: "@angell.barber_",
        instagramLink: "https://www.instagram.com/angell.barber_/"
      }
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Tayná Azevedo",
    role: "",
    content: "Amei o atendimento, funcionários super simpáticos e qualificados. Minha maquiagem e penteado ficaram perfeitos, fez exatamente do jeito que eu pedi.",
    rating: 5,
  },
  {
    id: 2,
    name: "Mariana Ribas",
    role: "",
    content: "Melhor salão de Gramado! Profissionais capacitados e rápidos! Todas as vezes muito bem atendida em um ambiente muito descolado e aconchegante! Perfeito para atender eventos e produções diversas, além de conter um café maravilhoso com bebidas, drinks e petiscos! Amooooo",
    rating: 5,
  },
  {
    id: 3,
    name: "Mariana Gomes",
    role: "",
    content: "Salão impecável em todos os sentidos. Lindo, convidativo e repleto de profissionais maravilhosos. Os resultados são sempre impecáveis, sou apaixonada! Recomendo sempre.",
    rating: 5,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 1,
    question: "É necessário agendar horário com antecedência?",
    answer: "Para garantir que você viva a experiência Beleza Urbana completa, trabalhamos preferencialmente com horários agendados. Isso nos permite preparar o ambiente, personalizar seu atendimento e dedicar 100% da nossa atenção à sua transformação, sem pressa e com a exclusividade que você merece.",
  },
  {
    id: 3,
    question: "O que torna o Beleza Urbana diferente de um salão tradicional?",
    answer: "Não somos apenas um salão, somos um movimento. Enquanto o tradicional foca em padrões, nós focamos na sua essência. Unimos técnica de alto padrão, visagismo e um ambiente cosmopolita com bar e arte. É o lugar para quem busca estilo, modernidade e se sentir bem na própria pele, longe dos julgamentos.",
  },
  {
    id: 4,
    question: "Quais marcas e produtos vocês utilizam?",
    answer: "A excelência é inegociável. Trabalhamos exclusivamente com linhas premium mundialmente reconhecidas e produtos de alta performance que aliam tecnologia e sustentabilidade. Garantimos durabilidade no resultado e, acima de tudo, a saúde integral do seu cabelo e da sua pele.",
  },
   {
    id: 5,
    question: "Onde vocês estão localizados em Gramado?",
    answer: "Estamos no coração da cidade, na Rua Avelino Alves de Moraes, 88 - Centro. Uma localização privilegiada e de fácil acesso, mas projetada para ser seu refúgio urbano. Além do visual incrível do espaço, contamos com uma vista privilegiada do pôr do sol para tornar sua visita ainda mais especial.",
  },
];