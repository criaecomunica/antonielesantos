export type ServiceCategoryId = "unhas" | "sobrancelha" | "cilios";

export interface ServiceImage {
  src: string;
  alt: string;
}

export interface ServiceItem {
  id: string;
  category: ServiceCategoryId;
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  /** Opcional: adicione várias fotos por procedimento para o carrossel exibir */
  images?: ServiceImage[];
  whatsappMessage: string;
}

export const STUDIO_CATEGORIES: {
  id: ServiceCategoryId;
  label: string;
}[] = [
  { id: "unhas", label: "Unhas" },
  { id: "sobrancelha", label: "Sobrancelha" },
  { id: "cilios", label: "Cílios" },
];

export interface CourseModule {
  id: string;
  number: string;
  label: string;
  title: string;
  description: string;
  isEditable?: boolean;
}

/**
 * ============================================================================
 * CONFIGURAÇÃO CENTRAL DA LANDING PAGE — ANTONIELE SANTOS
 * Edite aqui telefone de WhatsApp, Instagram, endereço, horários, imagens e textos.
 * ============================================================================
 */
export const SITE_CONFIG = {
  brand: {
    name: "Antoniele Santos",
    tagline: "Studio & Formação Profissional",
    studioLabel: "Studio Antoniele Santos",
    courseLabel: "Curso Antoniele Santos",
  },

  /**
   * URL base do site publicado (pode ser sobrescrita via NEXT_PUBLIC_SITE_URL)
   */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://antonielesantos.com.br",

  /**
   * Preencha com apenas dígitos: 55 + DDD + número (ex.: "5511999999999").
   * Enquanto vazio, os botões continuam abrindo o WhatsApp com a mensagem pronta.
   */
  contact: {
    whatsappNumber: "5547996734296",
    whatsappDisplay: "(47) 99673-4296",
    whatsappDefaultMessage:
      "Olá, Antoniele! Gostaria de agendar um horário no Studio.",
    whatsappCourseMessage:
      "Olá, Antoniele! Gostaria de saber mais e me inscrever no Curso de Nail Designer.",
    /** Link externo de inscrição / checkout do curso */
    courseEnrollmentUrl: "https://pay.kiwify.com.br/F81tZoY",
    instagramHandle: "@neli.naildesigner",
    instagramUrl: "https://www.instagram.com/neli.naildesigner",
    addressLine: "Localização do Studio",
    cityLine: "Consulte a rota exata pelo Google Maps",
    hours:
      "Terça a sexta: 08h às 20h · Sábado: 09h às 17h · Domingo e segunda: Fechado",
    /** URL de incorporação (embed) do Google Maps */
    googleMapsEmbedUrl:
      "https://maps.google.com/maps?q=-27.0209174,-48.598695&z=16&output=embed",
    googleMapsLink: "https://maps.app.goo.gl/fhMRYKjBKMTKFpt87",
  },

  tracking: {
    gaId: process.env.NEXT_PUBLIC_GA_ID || "",
    metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID || "",
  },

  seo: {
    title: "Antoniele Santos · Nail Designer, Studio & Formação Profissional",
    description:
      "Antoniele Santos é Nail Designer e instrutora de cursos Nail. Conheça os cursos de formação em unhas e o studio com atendimentos em unhas, sobrancelhas, cílios e depilação facial.",
  },
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const digits = SITE_CONFIG.contact.whatsappNumber.replace(/\D/g, "");
  const text = encodeURIComponent(
    customMessage || SITE_CONFIG.contact.whatsappDefaultMessage
  );
  return digits
    ? `https://wa.me/${digits}?text=${text}`
    : `https://wa.me/?text=${text}`;
}

export function buildCourseEnrollmentUrl(): string {
  if (SITE_CONFIG.contact.courseEnrollmentUrl) {
    return SITE_CONFIG.contact.courseEnrollmentUrl;
  }
  return buildWhatsAppUrl(SITE_CONFIG.contact.whatsappCourseMessage);
}

export const HERO_CONTENT = {
  eyebrow: "NAIL DESIGNER · STUDIO & FORMAÇÃO PROFISSIONAL",
  brandTitle: "ANTONIELE SANTOS",
  headline: "Beleza, técnica e profissionalismo em cada detalhe.",
  supportingText:
    "Especialista em unhas e instrutora de cursos Nail, unindo técnica apurada no atendimento e formação para novas profissionais da área.",
  primaryCta: "CONHEÇA O STUDIO",
  secondaryCta: "CONHEÇA O CURSO",
  image: "/images/hero-antoniele-banner.jpg",
  imageAlt: "Antoniele Santos — Nail Designer e Instrutora",
};

export const ABOUT_CONTENT = {
  eyebrow: "SOBRE A PROFISSIONAL",
  title: "Muito além da beleza, uma paixão por transformar.",
  video: "/videos/antoniele-sobre.mp4",
  /** Texto editável — biografia profissional da Antoniele Santos */
  bioParagraphs: [
    "Antoniele Santos é Nail Designer e instrutora de cursos Nail, atuando com olhar estético apurado, precisão técnica e atendimento acolhedor para valorizar a beleza natural de cada cliente.",
    "No studio e no curso, seu trabalho é pautado pela atenção aos detalhes, biossegurança, domínio técnico em unhas e dedicação contínua ao aperfeiçoamento profissional.",
  ],
  differentials: [
    {
      title: "Técnica e naturalidade",
      text: "Cada atendimento em unhas respeita o formato das mãos, a saúde da lâmina e a personalização de cada cliente.",
    },
    {
      title: "Cuidado e biossegurança",
      text: "Protocolos organizados, preparo cuidadoso e materiais selecionados com rigor profissional.",
    },
    {
      title: "Acabamento refinado",
      text: "Resultados harmônicos, resistentes e pensados para valorizar suas unhas com elegância.",
    },
  ],
};

export const STUDIO_CONTENT: {
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  services: ServiceItem[];
} = {
  eyebrow: "STUDIO ANTONIELE SANTOS",
  title: "Beleza nos detalhes. Confiança em cada escolha.",
  subtitle:
    "Atendimentos especializados em unhas como foco principal do studio, além de procedimentos complementares em sobrancelhas, cílios e depilação facial.",
  ctaLabel: "AGENDAR HORÁRIO",
  services: [
    {
      id: "alongamento",
      category: "unhas",
      number: "01",
      title: "Alongamento",
      description:
        "Alongamento estruturado com naturalidade, resistência e acabamento impecável.",
      image: "/images/servicos/nail-01-alongamento.jpg",
      imageAlt: "Alongamento de unhas — Studio Antoniele Santos",
      whatsappMessage:
        "Olá, Antoniele! Gostaria de agendar um horário para Alongamento de unhas.",
    },
    {
      id: "alinhamento-lamina",
      category: "unhas",
      number: "02",
      title: "Alinhamento de lâmina",
      description:
        "Nivelamento e proteção da lâmina natural para unhas fortes, uniformes e saudáveis.",
      image: "/images/servicos/nail-02-alinhamento.jpg",
      imageAlt: "Alinhamento de lâmina — Studio Antoniele Santos",
      whatsappMessage:
        "Olá, Antoniele! Gostaria de agendar um horário para Alinhamento de lâmina.",
    },
    {
      id: "esmaltacao-gel",
      category: "unhas",
      number: "03",
      title: "Esmaltação em gel Manicure e pedicure",
      description:
        "Brilho prolongado e esmaltação em gel com acabamento uniforme para mãos e pés.",
      image: "/images/servicos/nail-03-esmaltacao-gel-1.jpg",
      imageAlt:
        "Esmaltação em gel Manicure e pedicure — Studio Antoniele Santos",
      images: [
        {
          src: "/images/servicos/nail-03-esmaltacao-gel-1.jpg",
          alt: "Esmaltação em gel em tom marrom — Studio Antoniele Santos",
        },
        {
          src: "/images/servicos/nail-03-esmaltacao-gel-2.jpg",
          alt: "Esmaltação em gel em tom lilás — Studio Antoniele Santos",
        },
      ],
      whatsappMessage:
        "Olá, Antoniele! Gostaria de agendar um horário para Esmaltação em gel Manicure e pedicure.",
    },
    {
      id: "manicure-pedicure-tradicional",
      category: "unhas",
      number: "04",
      title: "Manicure e pedicure Tradicional",
      description:
        "Cuidado completo com cuticulagem delicada, higienização e esmaltação tradicional.",
      image: "/images/servicos/nail-04-tradicional.jpg",
      imageAlt: "Manicure e pedicure Tradicional — Studio Antoniele Santos",
      whatsappMessage:
        "Olá, Antoniele! Gostaria de agendar um horário para Manicure e pedicure Tradicional.",
    },
    {
      id: "design-sobrancelhas",
      category: "sobrancelha",
      number: "05",
      title: "Design de sobrancelhas",
      description:
        "Valorização do formato natural do rosto através de um design personalizado.",
      image: "/images/servicos/01-design-sobrancelhas.jpg",
      imageAlt: "Design de sobrancelhas — Studio Antoniele Santos",
      whatsappMessage:
        "Olá, Antoniele! Gostaria de agendar um horário para Design de sobrancelhas.",
    },
    {
      id: "design-henna",
      category: "sobrancelha",
      number: "06",
      title: "Design de sobrancelhas com henna",
      description:
        "Definição e preenchimento das sobrancelhas com henna.",
      image: "/images/servicos/02-design-henna.jpg",
      imageAlt: "Design de sobrancelhas com henna — Studio Antoniele Santos",
      whatsappMessage:
        "Olá, Antoniele! Gostaria de agendar um horário para Design de sobrancelhas com henna.",
    },
    {
      id: "design-tintura",
      category: "sobrancelha",
      number: "07",
      title: "Design de sobrancelhas com tintura",
      description:
        "Realce dos fios com coloração específica para sobrancelhas.",
      image: "/images/servicos/01-design-sobrancelhas.jpg",
      imageAlt: "Design de sobrancelhas com tintura — Studio Antoniele Santos",
      whatsappMessage:
        "Olá, Antoniele! Gostaria de agendar um horário para Design de sobrancelhas com tintura.",
    },
    {
      id: "brow-lamination",
      category: "sobrancelha",
      number: "08",
      title: "Brow Lamination",
      description:
        "Técnica que alinha e proporciona um efeito de sobrancelhas mais preenchidas e organizadas.",
      image: "/images/servicos/04-brow-lamination.jpg",
      imageAlt: "Brow Lamination — Studio Antoniele Santos",
      whatsappMessage:
        "Olá, Antoniele! Gostaria de agendar um horário para Brow Lamination.",
    },
    {
      id: "lash-lifting",
      category: "cilios",
      number: "09",
      title: "Lash Lifting",
      description:
        "Realce da curvatura natural dos cílios, proporcionando um olhar mais destacado.",
      image: "/images/servicos/05-lash-lifting.jpg",
      imageAlt: "Lash Lifting — Studio Antoniele Santos",
      whatsappMessage:
        "Olá, Antoniele! Gostaria de agendar um horário para Lash Lifting.",
    },
    {
      id: "depilacao-buco",
      category: "sobrancelha",
      number: "10",
      title: "Depilação de buço com cera quente",
      description: "Remoção dos pelos da região do buço.",
      image: "/images/servicos/06-depilacao-buco.jpg",
      imageAlt: "Depilação de buço com cera quente — Studio Antoniele Santos",
      whatsappMessage:
        "Olá, Antoniele! Gostaria de agendar um horário para Depilação de buço com cera quente.",
    },
    {
      id: "depilacao-facial",
      category: "sobrancelha",
      number: "11",
      title: "Depilação facial com cera quente",
      description:
        "Remoção dos pelos faciais com cuidado e precisão.",
      image: "/images/servicos/07-depilacao-facial.jpg",
      imageAlt: "Depilação facial com cera quente — Studio Antoniele Santos",
      whatsappMessage:
        "Olá, Antoniele! Gostaria de agendar um horário para Depilação facial com cera quente.",
    },
    {
      id: "extensao-cilios",
      category: "cilios",
      number: "12",
      title: "Extensão de cílios",
      description:
        "Realce do olhar através da aplicação de extensões de cílios.",
      image: "/images/servicos/08-extensao-cilios.jpg",
      imageAlt: "Extensão de cílios — Studio Antoniele Santos",
      whatsappMessage:
        "Olá, Antoniele! Gostaria de agendar um horário para Extensão de cílios.",
    },
  ],
};

export const COURSE_CONTENT = {
  eyebrow: "CURSO ANTONIELE SANTOS · FORMAÇÃO NAIL",
  title: "TRANSFORME SUA HABILIDADE EM UMA PROFISSÃO.",
  subtitle:
    "Aprenda técnicas profissionais de Nail Design com um método organizado, conhecimento técnico e prática para desenvolver sua carreira na área das unhas.",
  ctaLabel: "QUERO ACESSAR O CURSO",
  heroImage: "/images/antoniele-curso.png",
  heroImageAlt: "Antoniele Santos — Nail Designer e Instrutora",
  presentation:
    "Uma formação estruturada do zero ao acabamento final, pensada para ensinar não apenas o passo a passo da mesa Nail, mas a segurança necessária para atender com excelência.",
  differentials: [
    "Método didático e organizado por etapas claras",
    "Foco em biossegurança, preparação da lâmina e precisão estrutural",
    "Atenção ao lixamento técnico, curvatura e acabamento impecável",
  ],
  targetAudience: [
    "Quem deseja iniciar na área Nail com uma base técnica sólida",
    "Manicures e Nail Designers que buscam organizar seu método e aprimorar o acabamento",
    "Pessoas apaixonadas por estética que desejam construir carreira com unhas",
  ],
  modulesSectionTitle: "O que você vai aprender?",
  modules: [
    {
      id: "mod-01",
      number: "01",
      label: "MÓDULO 01",
      title: "Boas-vindas",
      description:
        "Seja bem-vinda ao Manicure Perfeita! Aqui a Antoniele apresenta os módulos do curso e deixa um recado importante: não desista. Assista e pratique quantas vezes for preciso, porque cada repetição deixa você mais perto da manicure perfeita.",
    },
    {
      id: "mod-02",
      number: "02",
      label: "MÓDULO 02",
      title: "Materiais e Biossegurança",
      description:
        "Neste módulo a Antoniele mostra os materiais que usa no dia a dia do estúdio e conta como cuida da biossegurança em cada atendimento. É uma conversa sobre a importância da higiene e dos cuidados que garantem segurança para a cliente e para a profissional.",
    },
    {
      id: "mod-03",
      number: "03",
      label: "MÓDULO 03",
      title: "Preparação e Lixamento",
      description:
        "Aqui você vê como a Antoniele prepara a unha antes de qualquer aplicação: o formato, o lixamento na medida certa e a remoção do brilho sem afinar a lâmina. Uma boa preparação é o que garante aderência e durabilidade em todo o resto do trabalho.",
    },
    {
      id: "mod-04",
      number: "04",
      label: "MÓDULO 04",
      title: "Cutícula Russa",
      description:
        "Nesta etapa a Antoniele mostra, passo a passo, como faz a cutilagem russa com a broca: o movimento certo, a delicadeza ao redor da unha e o cuidado para não agredir a pele. O resultado é uma cutícula limpa e alinhada, que deixa a esmaltação perfeita e com acabamento de estúdio.",
    },
    {
      id: "mod-05",
      number: "05",
      label: "MÓDULO 05",
      title: "Aplicação do Alinhamento",
      description:
        "Aqui a Antoniele mostra como aplica o alinhamento de lâmina: a quantidade certa de produto, como posicionar e nivelar a unha e como construir a curvatura ideal. O resultado é uma unha mais resistente, uniforme e pronta para receber a esmaltação com um acabamento impecável.",
    },
    {
      id: "mod-06",
      number: "06",
      label: "MÓDULO 06",
      title: "Esmaltação em Gel e Acabamento",
      description:
        "Nesta etapa você acompanha a esmaltação em gel do início ao fim — camadas finas, rente à cutícula, sem escorrer para a pele e com a cura certa na cabine — junto aos detalhes de acabamento que fazem a diferença: camada de top, limpeza ao redor da unha e finalização com óleo para deixar o trabalho com cara de estúdio e fazer a cliente voltar.",
    },
    {
      id: "mod-07",
      number: "07",
      label: "MÓDULO 07",
      title: "Bônus: Estilo de Fotografia",
      description:
        "Um trabalho bonito merece uma foto à altura. Neste bônus a Antoniele mostra como fotografa as unhas para o Instagram, com dicas de luz, posição da mão e enquadramento para valorizar seu trabalho e atrair novas clientes.",
    },
  ] satisfies CourseModule[],
  conversionBanner: {
    title: "Seu próximo passo na área Nail começa aqui.",
    text: "Conheça o curso da Antoniele Santos e dê o primeiro passo para desenvolver suas habilidades e construir novas oportunidades profissionais.",
    ctaLabel: "QUERO ACESSAR O CURSO",
  },
  methodology: {
    paragraphs: [
      "Nem sempre uma única explicação é suficiente para assimilar uma técnica.",
      "Por isso, o Manicure Perfeita foi desenvolvido com aulas exclusivas que você pode assistir novamente quando precisar, respeitando as condições de acesso do curso.",
      "Observe, pratique, retome os conteúdos e utilize o conhecimento adquirido como parte da sua jornada profissional.",
    ],
    cards: [
      {
        number: "01",
        icon: "video" as const,
        title: "AULAS EXCLUSIVAS",
        description:
          "Conteúdos preparados passo a passo para ensinar preparação, cutilagem russa, alinhamento e acabamento.",
        footer: "MANICURE PERFEITA",
      },
      {
        number: "02",
        icon: "laptop" as const,
        title: "ACESSO ONLINE",
        description:
          "Estude de onde estiver, utilizando um dispositivo compatível com a plataforma do curso.",
        footer: "MANICURE PERFEITA",
      },
      {
        number: "03",
        icon: "refresh" as const,
        title: "POSSIBILIDADE DE REVISÃO",
        description:
          "Reveja as aulas disponíveis sempre que precisar para reforçar o aprendizado e retomar explicações importantes.",
        footer: "MANICURE PERFEITA",
      },
    ],
    ctaLabel: "QUERO ACESSAR O CURSO",
  },
};

export const CONTACT_CONTENT = {
  eyebrow: "CONTATO & LOCALIZAÇÃO",
  title: "Vamos conversar sobre o seu horário ou sua formação.",
  subtitle:
    "Escolha a frente ideal para o seu momento e fale diretamente pelo WhatsApp ou acompanhe nosso trabalho no Instagram.",
  studioCta: "AGENDAR MEU HORÁRIO",
  courseCta: "QUERO CONHECER O CURSO",
};
