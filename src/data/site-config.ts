export interface ServiceImage {
  src: string;
  alt: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  /** Opcional: adicione várias fotos por procedimento para o carrossel exibir */
  images?: ServiceImage[];
  whatsappMessage: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Antes e Depois" | "Brow Lamination" | "Lash Lifting" | "Extensão de Cílios" | "Atendimentos";
  caption: string;
  image: string;
  imageAlt: string;
  aspect?: "portrait" | "square";
}

export interface CourseModule {
  id: string;
  number: string;
  label: string;
  title: string;
  description: string;
  isEditable?: boolean;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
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
    whatsappNumber: "",
    whatsappDisplay: "WhatsApp a configurar",
    whatsappDefaultMessage:
      "Olá, Antoniele! Gostaria de agendar um horário no Studio.",
    whatsappCourseMessage:
      "Olá, Antoniele! Gostaria de saber mais e me inscrever no Curso de Design de Sobrancelhas.",
    /** Link externo de inscrição (opcional). Se vazio, direciona para o WhatsApp do curso. */
    courseEnrollmentUrl: "",
    instagramHandle: "@antonielesantos",
    instagramUrl: "",
    addressLine: "Endereço do studio a informar",
    cityLine: "Cidade / Estado a informar",
    hours: "Horários de atendimento a informar",
    /** Cole aqui a URL de incorporação (embed) do Google Maps quando disponível */
    googleMapsEmbedUrl: "",
    googleMapsLink: "",
  },

  tracking: {
    gaId: process.env.NEXT_PUBLIC_GA_ID || "",
    metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID || "",
  },

  seo: {
    title: "Antoniele Santos · Studio de Beleza & Formação Profissional",
    description:
      "Studio especializado em sobrancelhas, cílios e depilação facial, além de formação profissional em design de sobrancelhas por Antoniele Santos.",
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
  eyebrow: "STUDIO DE BELEZA & FORMAÇÃO PROFISSIONAL",
  brandTitle: "ANTONIELE SANTOS",
  headline: "Beleza, técnica e profissionalismo em cada detalhe.",
  supportingText:
    "Realçando a beleza através de técnicas especializadas e compartilhando conhecimento para formar novas profissionais da área da beleza.",
  primaryCta: "CONHEÇA O STUDIO",
  secondaryCta: "CONHEÇA O CURSO",
  image: "/images/antoniele-hero.jpg",
  imageAlt: "Antoniele Santos em seu studio de beleza",
};

export const ABOUT_CONTENT = {
  eyebrow: "SOBRE A PROFISSIONAL",
  title: "Muito além da beleza, uma paixão por transformar.",
  image: "/images/antoniele-sobre.jpg",
  imageAlt: "Retrato profissional de Antoniele Santos",
  /** Texto provisório editável — substitua pela biografia oficial da Antoniele */
  bioParagraphs: [
    "Antoniele Santos atua unindo olhar estético apurado, precisão técnica e atendimento acolhedor para valorizar a beleza natural de cada cliente.",
    "No studio e em sala de aula, seu trabalho é pautado pela atenção aos detalhes, respeito à individualidade de cada rosto e dedicação contínua ao aperfeiçoamento profissional.",
  ],
  experienceLabel: "Trajetória & Experiência",
  experienceValue: "Atuação dedicada à beleza e formação (editável)",
  specializations: [
    "Design de Sobrancelhas",
    "Brow Lamination & Lash Lifting",
    "Extensão de Cílios & Depilação Facial",
    "Ensino e Formação Profissional",
  ],
  differentials: [
    {
      title: "Visagismo individualizado",
      text: "Cada procedimento respeita as linhas, simetria e expressão natural de cada cliente.",
    },
    {
      title: "Cuidado e biossegurança",
      text: "Protocolos organizados, preparo cuidadoso da pele e materiais selecionados.",
    },
    {
      title: "Acabamento refinado",
      text: "Resultados harmônicos, naturais e pensados para valorizar o olhar sem exageros.",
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
    "Procedimentos realizados com técnica, cuidado e atenção à individualidade de cada cliente.",
  ctaLabel: "AGENDAR HORÁRIO",
  services: [
    {
      id: "design-sobrancelhas",
      number: "01",
      title: "Design de sobrancelhas",
      description:
        "Valorização do formato natural do rosto através de um design personalizado.",
      image: "/images/servicos/01-design-sobrancelhas.svg",
      imageAlt: "Design de sobrancelhas — Studio Antoniele Santos",
      whatsappMessage:
        "Olá, Antoniele! Gostaria de agendar um horário para Design de sobrancelhas.",
    },
    {
      id: "design-henna",
      number: "02",
      title: "Design de sobrancelhas com henna",
      description:
        "Definição e preenchimento das sobrancelhas com henna.",
      image: "/images/servicos/02-design-henna.svg",
      imageAlt: "Design de sobrancelhas com henna — Studio Antoniele Santos",
      whatsappMessage:
        "Olá, Antoniele! Gostaria de agendar um horário para Design de sobrancelhas com henna.",
    },
    {
      id: "design-tintura",
      number: "03",
      title: "Design de sobrancelhas com tintura",
      description:
        "Realce dos fios com coloração específica para sobrancelhas.",
      image: "/images/servicos/03-design-tintura.svg",
      imageAlt: "Design de sobrancelhas com tintura — Studio Antoniele Santos",
      whatsappMessage:
        "Olá, Antoniele! Gostaria de agendar um horário para Design de sobrancelhas com tintura.",
    },
    {
      id: "brow-lamination",
      number: "04",
      title: "Brow Lamination",
      description:
        "Técnica que alinha e proporciona um efeito de sobrancelhas mais preenchidas e organizadas.",
      image: "/images/servicos/04-brow-lamination.svg",
      imageAlt: "Brow Lamination — Studio Antoniele Santos",
      whatsappMessage:
        "Olá, Antoniele! Gostaria de agendar um horário para Brow Lamination.",
    },
    {
      id: "lash-lifting",
      number: "05",
      title: "Lash Lifting",
      description:
        "Realce da curvatura natural dos cílios, proporcionando um olhar mais destacado.",
      image: "/images/servicos/05-lash-lifting.svg",
      imageAlt: "Lash Lifting — Studio Antoniele Santos",
      whatsappMessage:
        "Olá, Antoniele! Gostaria de agendar um horário para Lash Lifting.",
    },
    {
      id: "depilacao-buco",
      number: "06",
      title: "Depilação de buço com cera quente",
      description: "Remoção dos pelos da região do buço.",
      image: "/images/servicos/06-depilacao-buco.svg",
      imageAlt: "Depilação de buço com cera quente — Studio Antoniele Santos",
      whatsappMessage:
        "Olá, Antoniele! Gostaria de agendar um horário para Depilação de buço com cera quente.",
    },
    {
      id: "depilacao-facial",
      number: "07",
      title: "Depilação facial com cera quente",
      description:
        "Remoção dos pelos faciais com cuidado e precisão.",
      image: "/images/servicos/07-depilacao-facial.svg",
      imageAlt: "Depilação facial com cera quente — Studio Antoniele Santos",
      whatsappMessage:
        "Olá, Antoniele! Gostaria de agendar um horário para Depilação facial com cera quente.",
    },
    {
      id: "extensao-cilios",
      number: "08",
      title: "Extensão de cílios",
      description:
        "Realce do olhar através da aplicação de extensões de cílios.",
      image: "/images/servicos/08-extensao-cilios.svg",
      imageAlt: "Extensão de cílios — Studio Antoniele Santos",
      whatsappMessage:
        "Olá, Antoniele! Gostaria de agendar um horário para Extensão de cílios.",
    },
  ],
};

export const GALLERY_CONTENT = {
  eyebrow: "PORTFÓLIO & RESULTADOS",
  title: "Resultados que expressam técnica e naturalidade.",
  subtitle:
    "Espaço preparado para fotografias reais de atendimentos. Clique em qualquer imagem para ampliar.",
  items: [
    {
      id: "res-antes-depois",
      title: "Antes e Depois de Sobrancelhas",
      category: "Antes e Depois",
      caption: "Mapeamento personalizado respeitando a harmonia facial.",
      image: "/images/galeria/01-antes-depois-sobrancelhas.svg",
      imageAlt: "Antes e depois de Design de Sobrancelhas — espaço para foto real",
      aspect: "portrait",
    },
    {
      id: "res-brow-lamination",
      title: "Brow Lamination",
      category: "Brow Lamination",
      caption: "Fios alinhados, textura natural e preenchimento sutil.",
      image: "/images/galeria/02-brow-lamination.svg",
      imageAlt: "Resultado de Brow Lamination — espaço para foto real",
      aspect: "portrait",
    },
    {
      id: "res-lash-lifting",
      title: "Lash Lifting",
      category: "Lash Lifting",
      caption: "Curvatura natural dos cílios para um olhar leve e definido.",
      image: "/images/galeria/03-lash-lifting.svg",
      imageAlt: "Resultado de Lash Lifting — espaço para foto real",
      aspect: "portrait",
    },
    {
      id: "res-extensao-cilios",
      title: "Extensão de Cílios",
      category: "Extensão de Cílios",
      caption: "Aplicação precisa com leveza e acabamento elegante.",
      image: "/images/galeria/04-extensao-cilios.svg",
      imageAlt: "Resultado de Extensão de Cílios — espaço para foto real",
      aspect: "portrait",
    },
    {
      id: "res-design-henna",
      title: "Design com Henna & Tintura",
      category: "Atendimentos",
      caption: "Definição equilibrada para realçar a expressão do olhar.",
      image: "/images/galeria/05-atendimentos-henna.svg",
      imageAlt: "Atendimento de Design com Henna — espaço para foto real",
      aspect: "portrait",
    },
    {
      id: "res-atendimento-studio",
      title: "Atendimento no Studio",
      category: "Atendimentos",
      caption: "Cuidado individualizado em ambiente acolhedor.",
      image: "/images/galeria/06-atendimento-studio.svg",
      imageAlt: "Atendimento no Studio Antoniele Santos — espaço para foto real",
      aspect: "portrait",
    },
  ] satisfies GalleryItem[],
};

export const COURSE_CONTENT = {
  eyebrow: "CURSO ANTONIELE SANTOS · FORMAÇÃO PROFISSIONAL",
  title: "TRANSFORME SUA HABILIDADE EM UMA PROFISSÃO.",
  subtitle:
    "Aprenda técnicas de design de sobrancelhas com um método organizado, conhecimento técnico e prática para desenvolver sua carreira na área da beleza.",
  ctaLabel: "QUERO ME INSCREVER",
  heroImage: "/images/antoniele-hero.jpg",
  heroImageAlt: "Antoniele Santos — Instrutora do Curso de Design de Sobrancelhas",
  materialsImage: "/images/curso/materiais-procedimentos.svg",
  materialsImageAlt: "Materiais e procedimentos do Curso Antoniele Santos",
  presentation:
    "Uma formação estruturada do zero ao acabamento final, pensada para ensinar não apenas o passo a passo técnico, mas a segurança necessária para atender com excelência.",
  differentials: [
    "Método didático e organizado por etapas claras",
    "Foco em biossegurança, preparação e precisão de alinhamento",
    "Atenção aos detalhes que elevam o padrão do acabamento final",
  ],
  targetAudience: [
    "Quem deseja iniciar na área da beleza com uma base técnica sólida",
    "Profissionais que buscam organizar seu método e aprimorar o acabamento",
    "Pessoas apaixonadas por estética e cuidado personalizado com o olhar",
  ],
  modulesSectionTitle: "O que você vai aprender?",
  modules: [
    {
      id: "mod-01",
      number: "01",
      label: "MÓDULO 01",
      title: "BOAS-VINDAS",
      description: "Apresentação e introdução à formação.",
    },
    {
      id: "mod-02",
      number: "02",
      label: "MÓDULO 02",
      title: "MATERIAIS E BIOSSEGURANÇA",
      description:
        "Conheça os materiais necessários e os principais cuidados relacionados à biossegurança.",
    },
    {
      id: "mod-03",
      number: "03",
      label: "MÓDULO 03",
      title: "PREPARAÇÃO",
      description:
        "Aprenda sobre a preparação necessária antes de iniciar o procedimento.",
    },
    {
      id: "mod-04",
      number: "04",
      label: "MÓDULO 04",
      title: "APLICAÇÃO E ALINHAMENTO",
      description: "Conheça as técnicas de aplicação e alinhamento.",
    },
    {
      id: "mod-05",
      number: "05",
      label: "MÓDULO 05",
      title: "ACABAMENTO",
      description:
        "Aprenda os detalhes que fazem a diferença no resultado final.",
    },
    {
      id: "mod-06",
      number: "06",
      label: "MÓDULO 06",
      title: "BÔNUS",
      description:
        "Espaço reservado para os conteúdos extras disponibilizados pela Antoniele. (Conteúdo editável conforme disponibilidade da turma.)",
      isEditable: true,
    },
  ] satisfies CourseModule[],
  instructor: {
    eyebrow: "SUA INSTRUTORA",
    title: "Aprenda com quem vive a profissão.",
    image: "/images/antoniele-sobre.jpg",
    imageAlt: "Antoniele Santos em papel de instrutora",
    pillars: [
      {
        title: "Experiência prática de studio",
        text: "Conhecimento construído no atendimento real de clientes, trazendo segurança para situações do dia a dia profissional.",
      },
      {
        title: "Paixão pela área da beleza",
        text: "Dedicação genuína a cada procedimento e ao impacto positivo que um trabalho bem feito gera na autoestima.",
      },
      {
        title: "Metodologia de ensino clara",
        text: "Conteúdo organizado em etapas progressivas para facilitar a compreensão e a aplicação prática.",
      },
      {
        title: "Compromisso com novas profissionais",
        text: "Direcionamento pensado para apoiar quem deseja desenvolver suas habilidades com ética, postura e qualidade.",
      },
    ],
    /**
     * Espaço preparado para depoimentos reais de alunas.
     * Adicione objetos no array abaixo quando os depoimentos forem disponibilizados.
     */
    testimonials: [] as TestimonialItem[],
  },
  conversionBanner: {
    title: "Seu próximo passo na área da beleza começa aqui.",
    text: "Conheça o curso da Antoniele Santos e dê o primeiro passo para desenvolver suas habilidades e construir novas oportunidades profissionais.",
    ctaLabel: "QUERO ME INSCREVER",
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
