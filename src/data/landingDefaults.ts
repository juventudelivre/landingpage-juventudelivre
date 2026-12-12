export interface LandingSEOConfig {
  title: string
  description: string
  og_image: string
}

export interface LandingNavbarConfig {
  logo_url: string
  cta_text: string
  cta_mobile_text: string
  cta_link: string
}

export interface LandingHeroConfig {
  eyebrow: string
  title: string
  subtitle: string
  media_type: "video" | "image"
  media_url: string
  webm_url: string
  poster_url: string
  cta_text: string
  cta_link: string
}

export interface LandingAboutStat {
  id: string
  value: string
  suffix: string
  animated: boolean
  label: string
}

export interface LandingAboutPerson {
  id: string
  name: string
  img: string
  bio: string
}

export interface LandingAboutConfig {
  eyebrow: string
  title_line1: string
  title_highlight: string
  p1: string
  p2: string
  stats: LandingAboutStat[]
  people: LandingAboutPerson[]
}

export interface LandingPilarItem {
  id: string
  number: string
  title: string
  desc: string
  img: string
  highlighted?: boolean
}

export interface LandingPilaresConfig {
  eyebrow: string
  title_line1: string
  title_highlight: string
  title_suffix: string
  items: LandingPilarItem[]
}

export interface LandingDirectorMember {
  id: string
  pos: string
  role: string
  name: string
  img: string
  desc: string
}

export interface LandingMesaConfig {
  eyebrow: string
  title_prefix: string
  title_highlight: string
  gestao_subtitle: string
  gestao_title: string
  gestao_p1: string
  gestao_p2: string
  president: {
    role: string
    name: string
    img: string
    desc: string
  }
  members: LandingDirectorMember[]
}

export interface LandingPlenaConfig {
  eyebrow: string
  title_prefix: string
  title_highlight: string
  description: string
  members: LandingDirectorMember[]
}

export interface LandingMilestone {
  id: string
  year: string
  title: string
  description: string
  image: string
}

export interface LandingHistoryConfig {
  eyebrow: string
  title_prefix: string
  title_highlight: string
  milestones: LandingMilestone[]
}

export interface LandingPresenceState {
  uf: string
  name: string
  active: boolean
  logo: string
  left: string
  top: string
  noInvert?: boolean
}

export interface LandingPresenceConfig {
  eyebrow: string
  title_prefix: string
  title_highlight: string
  description: string
  states: LandingPresenceState[]
}

export interface LandingBentoCard {
  id: string
  value: string
  label: string
}

export interface LandingTransparencyConfig {
  eyebrow: string
  title: string
  lead: string
  badge_title: string
  badge_subtitle: string
  cards: LandingBentoCard[]
}

export interface LandingContribuaConfig {
  eyebrow: string
  heading: string
  lead: string
  bg_image: string
  card_label: string
  card_helper: string
  button_text: string
  whatsapp_number: string
  disclaimer: string
}

export interface LandingFooterConfig {
  logo_url: string
  tagline: string
  location: string
  copyright_note: string
  instagram: string
  youtube: string
  twitter: string
  telegram: string
  email: string
}

export interface LandingContent {
  seo: LandingSEOConfig
  navbar: LandingNavbarConfig
  hero: LandingHeroConfig
  about: LandingAboutConfig
  pilares: LandingPilaresConfig
  mesa: LandingMesaConfig
  plena: LandingPlenaConfig
  history: LandingHistoryConfig
  presence: LandingPresenceConfig
  transparency: LandingTransparencyConfig
  contribua: LandingContribuaConfig
  footer: LandingFooterConfig
}

export const DEFAULT_PRESENCE_STATES: LandingPresenceState[] = [
  { uf: "AC", name: "Acre", active: true, logo: "/assets/logos/Logo_Juventude_ACRE.webp", left: "7.9%", top: "35.3%" },
  { uf: "AL", name: "Alagoas", active: true, logo: "/assets/logos/Logo_Juventude_AL.webp", left: "95.5%", top: "39.5%" },
  { uf: "AM", name: "Amazonas", active: false, logo: "/logo-jl-branca.webp", left: "23.2%", top: "22.5%" },
  { uf: "AP", name: "Amapá", active: false, logo: "/logo-jl-branca.webp", left: "55.2%", top: "9.0%" },
  { uf: "BA", name: "Bahia", active: true, logo: "/assets/logos/Logo_Juventude_BA.webp", left: "83.4%", top: "46.2%" },
  { uf: "CE", name: "Ceará", active: true, logo: "/assets/logos/Logo_Juventude_Livre_CE.webp", left: "87.0%", top: "22.0%" },
  { uf: "DF", name: "Distrito Federal", active: true, logo: "/assets/logos/Logo_juventude_Livre_DF.webp", left: "67.3%", top: "50.8%" },
  { uf: "ES", name: "Espírito Santo", active: false, logo: "/logo-jl-branca.webp", left: "85.0%", top: "61.2%" },
  { uf: "GO", name: "Goiás", active: false, logo: "/logo-jl-branca.webp", left: "62.4%", top: "51.7%" },
  { uf: "MA", name: "Maranhão", active: true, logo: "/assets/logos/Logo_Juventude_MA.webp", left: "72.9%", top: "26.6%" },
  { uf: "MG", name: "Minas Gerais", active: true, logo: "/assets/logos/Logo_Juventude_Livre_MG.webp", left: "74.9%", top: "58.5%" },
  { uf: "MS", name: "Mato Grosso do Sul", active: true, logo: "/assets/logos/Logo_Juventude_MS.webp", left: "49.5%", top: "63.9%" },
  { uf: "MT", name: "Mato Grosso", active: false, logo: "/logo-jl-branca.webp", left: "46.9%", top: "45.7%" },
  { uf: "PA", name: "Pará", active: true, logo: "/assets/logos/Logo_Juventude_Livre_PA.webp", left: "55.1%", top: "24.5%", noInvert: true },
  { uf: "PB", name: "Paraíba", active: false, logo: "/logo-jl-branca.webp", left: "94.8%", top: "29.8%" },
  { uf: "PE", name: "Pernambuco", active: true, logo: "/assets/logos/Logo_Juventude_Livre_PE.webp", left: "91.0%", top: "32.6%" },
  { uf: "PI", name: "Piauí", active: false, logo: "/logo-jl-branca.webp", left: "78.6%", top: "29.2%" },
  { uf: "PR", name: "Paraná", active: true, logo: "/assets/logos/Logo_Juventude_PR.webp", left: "58.8%", top: "74.0%" },
  { uf: "RJ", name: "Rio de Janeiro", active: true, logo: "/assets/logos/Logo_Juventude_Livre_RJ.webp", left: "79.7%", top: "68.0%" },
  { uf: "RN", name: "Rio Grande do Norte", active: true, logo: "/assets/logos/Logo_Juventude_Livre_RN.webp", left: "96.0%", top: "25.0%" },
  { uf: "RO", name: "Rondônia", active: false, logo: "/logo-jl-branca.webp", left: "29.4%", top: "39.1%" },
  { uf: "RR", name: "Roraima", active: false, logo: "/logo-jl-branca.webp", left: "31.4%", top: "8.0%" },
  { uf: "RS", name: "Rio Grande do Sul", active: true, logo: "/assets/logos/Logo_Juventude_Livre_RS.webp", left: "52.3%", top: "89.7%" },
  { uf: "SC", name: "Santa Catarina", active: true, logo: "/assets/logos/Logo_Juventude_Livre_SC.webp", left: "58.8%", top: "82.1%" },
  { uf: "SE", name: "Sergipe", active: false, logo: "/logo-jl-branca.webp", left: "93.7%", top: "38.2%" },
  { uf: "SP", name: "São Paulo", active: false, logo: "/logo-jl-branca.webp", left: "64.5%", top: "69.0%" },
  { uf: "TO", name: "Tocantins", active: false, logo: "/logo-jl-branca.webp", left: "65.8%", top: "35.5%" },
]

export const DEFAULT_LANDING_CONTENT: LandingContent = {
  seo: {
    title: "Juventude Livre — Faremos História!",
    description:
      "Juventude Livre (JL) é o principal movimento político estudantil liberal do Brasil, lutando por liberdade e representatividade dentro das escolas e universidades.",
    og_image: "https://juventudelivre.com.br/og-image.webp",
  },
  navbar: {
    logo_url: "/logo-jl.webp",
    cta_text: "Junte-se",
    cta_mobile_text: "Junte-se a nós",
    cta_link: "https://gestao-juventudelivre.pages.dev/cadastro",
  },
  hero: {
    eyebrow: "Movimento Estudantil Liberal",
    title: "FAREMOS HISTÓRIA!",
    subtitle:
      "Somos a Juventude Livre. O maior movimento de juventude liberal do Brasil, lutando por liberdade e representatividade dentro das escolas e universidades.",
    media_type: "video",
    media_url:
      "https://github.com/juventudelivre/landingpage-juventudelivre/releases/download/media-v1/hero-video.mp4",
    webm_url: "/hero-video.webm",
    poster_url: "/hero-poster.webp",
    cta_text: "Faça parte dos mais de 6 mil membros",
    cta_link: "https://gestao-juventudelivre.pages.dev/cadastro",
  },
  about: {
    eyebrow: "O Movimento",
    title_line1: "A ÚNICA FORÇA",
    title_highlight: "FORA DA BOLHA",
    p1: "Fundada em **4 de julho de 2020**, a JL é a resistência ao movimento estudantil tradicional. Disputamos com coragem espaços de representação nas maiores entidades do país, como a **União Nacional dos Estudantes (UNE)** e a **União Brasileira dos Estudantes Secundaristas (UBES)**, desafiando o monopólio da extrema-esquerda e levando os ideais pró-liberdade adiante.",
    p2: "Hoje, nossos membros atuam voluntariamente e de forma independente em diversos setores da sociedade: lideramos **Diretórios Centrais de Estudantes (DCEs), Centros Acadêmicos (CAs), Grêmios Estudantis** e Conselhos de Juventude, impulsionando ações sociais de impacto real e promovendo o desenvolvimento acadêmico, intelectual e político de jovens lideranças.",
    stats: [
      { id: "stat-1", value: "6000", suffix: "+", animated: true, label: "Membros" },
      { id: "stat-2", value: "26", suffix: "", animated: true, label: "Estados" },
      { id: "stat-3", value: "2020", suffix: "", animated: false, label: "Fundação" },
    ],
    people: [
      {
        id: "person-1",
        name: "Gabriele Benini",
        img: "/gabriele-benini.webp",
        bio: "Liderança estudantil da Juventude Livre, atuando na mobilização universitária e na defesa intransigente da liberdade acadêmica.",
      },
      {
        id: "person-2",
        name: "João Pedro Porto",
        img: "/joao-pedro-porto.webp",
        bio: "Ativista pela liberdade estudantil, presente nas assembleias, congressos e na articulação de novas lideranças pelo Brasil.",
      },
      {
        id: "person-3",
        name: "Ramon Schuindt",
        img: "/ramon-schuindt.webp",
        bio: "Tesoureiro Nacional da Juventude Livre, comprometido com a responsabilidade financeira, transparência e expansão do movimento.",
      },
    ],
  },
  pilares: {
    eyebrow: "Nossos Compromissos",
    title_line1: "SE VOCÊ DEFENDE ESSES CINCO ITENS,",
    title_highlight: "JUVENTUDE LIVRE",
    title_suffix: "É A SUA CASA!",
    items: [
      {
        id: "pilar-1",
        number: "01",
        title: "LIBERDADE DE EXPRESSÃO",
        desc: "Somos contra qualquer limitação ou censura de natureza política, ideológica, artística, religiosa ou de expressão do pensamento.",
        img: "/pilares-liberdade.webp",
        highlighted: false,
      },
      {
        id: "pilar-2",
        number: "02",
        title: "DIGNIDADE HUMANA",
        desc: "Defendemos a soberania, a cidadania, a dignidade da pessoa humana, os valores sociais do trabalho e da livre iniciativa e o pluralismo político, bem como descritos na Constituição de 1988. Entendemos como direitos fundamentais: direito à vida, à propriedade privada, à liberdade, à saúde e à vida digna.",
        img: "/pilares-lgbt.webp",
        highlighted: true,
      },
      {
        id: "pilar-3",
        number: "03",
        title: "ESTADO DE DIREITO & LIBERDADES CIVIS",
        desc: "Entendemos que assim é possível a existência do respeito às liberdades civis através de um sistema judiciário que atenda aos interesses da população, inibindo a tirania dos agentes estatais.",
        img: "/pilares-justica.webp",
        highlighted: false,
      },
      {
        id: "pilar-4",
        number: "04",
        title: "LIBERDADE ECONÔMICA & TRANSPARÊNCIA PÚBLICA",
        desc: "Defendemos a livre iniciativa, a concorrência de mercado e o incentivo ao empreendedorismo como os melhores instrumentos para gerar prosperidade e autonomia aos jovens brasileiros. Do mesmo modo que o cidadão deve ser livre para produzir, o Estado deve ser obrigado a prestar contas: exigimos transparência de entes estatais e autoridades, para que ilegalidades e abusos de poder sejam prevenidos e punidos.",
        img: "/pilar_4_novo.jpeg",
        highlighted: true,
      },
      {
        id: "pilar-5",
        number: "05",
        title: "ASSISTÊNCIA ESTUDANTIL",
        desc: "Temos como objetivo defender as bolsas e assistências estudantis já conquistadas pelos alunos e ampliar as mesmas, através de incentivos fiscais para empresas privadas financiarem estudantes em situação de vulnerabilidade.",
        img: "/pilares-assistencia.webp",
        highlighted: false,
      },
    ],
  },
  mesa: {
    eyebrow: "GESTÃO 2025–2026",
    title_prefix: "MESA",
    title_highlight: "DIRETORA",
    gestao_subtitle: "Compromisso & Liderança",
    gestao_title: "A FORÇA DA MESA DIRETORA NA GESTÃO 2025–2026",
    gestao_p1:
      "A Mesa Diretora da Juventude Livre assume o compromisso de liderar a renovação estudantil com coragem e independência. Sob a presidência de Bruno Sperancetta, nossa missão é descentralizar o debate, formar novas lideranças e assegurar uma representação pautada pela liberdade individual, transparência e seriedade intelectual.",
    gestao_p2:
      "Nesta nova gestão, atuamos incansavelmente para democratizar as decisões, defender a excelência educacional e construir caminhos livres de amarras tradicionais, pavimentando um futuro de autonomia e conquistas reais para os estudantes de todo o país.",
    president: {
      role: "Presidente",
      name: "Bruno Sperancetta",
      img: "/imgpessoas/mesaDiretora/Bruno_Sperancetta_Presidente.webp",
      desc: "Líder da gestão 2025-2026, coordena a estratégia nacional e o avanço de pautas de liberdade estudantil e excelência nos conselhos de educação.",
    },
    members: [
      {
        id: "mesa-2",
        pos: "02",
        role: "Vice-Presidente",
        name: "Rafael Nunes",
        img: "/imgpessoas/mesaDiretora/Rafael_Nunes_Vice_Presidente.webp",
        desc: "Responsável pela articulação política e expansão de novos núcleos no país.",
      },
      {
        id: "mesa-3",
        pos: "03",
        role: "Secretária-Geral",
        name: "Beatriz Vaz",
        img: "/imgpessoas/mesaDiretora/Beatriz_Vaz_Secretaria_Geral.webp",
        desc: "Coordena a administração, conformidade e fluxo de comunicação interna.",
      },
      {
        id: "mesa-4",
        pos: "04",
        role: "Tesoureiro",
        name: "Ramon Schuindt",
        img: "/imgpessoas/mesaDiretora/Ramon_Tesoureiro.webp",
        desc: "Garante a saúde financeira e transparência na alocação de recursos.",
      },
      {
        id: "mesa-5",
        pos: "05",
        role: "1ª Secretária",
        name: "Sara Eduarda Almeida",
        img: "/imgpessoas/mesaDiretora/Sara_Eduarda_Almeida_1_Secretaria.webp",
        desc: "Ponte de comunicação entre os núcleos regionais e a executiva nacional.",
      },
    ],
  },
  plena: {
    eyebrow: "GESTÃO 2025/2026",
    title_prefix: "DIRETORIA",
    title_highlight: "PLENA",
    description:
      "A Diretoria Plena é o corpo executivo responsável por operacionalizar as estratégias da Juventude Livre em todo o território nacional. Através de lideranças dedicadas, coordenamos a expansão nas escolas e universidades, garantindo a solidez da formação política, a eficiência operacional e o impacto da nossa comunicação na defesa incansável da liberdade.",
    members: [
      {
        id: "plena-1",
        pos: "01",
        role: "Diretor de Operações",
        name: "Ivson Filho",
        img: "/Diretoria-Plena/Ivson-Filho-Diretor-de-Operações.webp",
        desc: "Coordena a estrutura operacional nacional, garantindo a eficiência das ações e o alinhamento logístico da Juventude Livre em todo o país.",
      },
      {
        id: "plena-2",
        pos: "02",
        role: "Líder Nacional Universitário",
        name: "Arthur Sarrassini",
        img: "/Diretoria-Plena/Arthur-Sarrassini-Diretor-Nacional-Secundarista.webp",
        desc: "Representa, articula e mobiliza os estudantes de ensino superior, defendendo a liberdade e a autonomia estudantil nas universidades, coordenando as disputas de C.As, D.As e DCEs.",
      },
      {
        id: "plena-3",
        pos: "03",
        role: "Diretor de Formação Política",
        name: "Yan Chagas",
        img: "/Diretoria-Plena/Yan-Chagas-Diretor-de-Formação-Política.webp",
        desc: "Desenvolve o programa de capacitação contínua, garantindo a solidez teórica e preparando as novas lideranças do movimento.",
      },
      {
        id: "plena-4",
        pos: "04",
        role: "Diretor de Comunicações",
        name: "Vitor Braga",
        img: "/Diretoria-Plena/Diretor-de-Comunicação-Vitor-Braga.webp",
        desc: "Lidera a estratégia de comunicação digital, produzindo conteúdos que expõem a hipocrisia da extrema-esquerda dentro do movimento estudantil brasileiro.",
      },
    ],
  },
  history: {
    eyebrow: "Nossa Trajetória",
    title_prefix: "COMO",
    title_highlight: "COMEÇAMOS",
    milestones: [
      {
        id: "hist-1",
        year: "2019",
        title: "A Semente",
        description:
          "A ideia nasce dentro do Students For Liberty Brasil (SFL) como um projeto para disputar espaços no movimento estudantil tradicionalmente dominado pela esquerda.",
        image: "/img/history/4f163615-a1a9-4f75-8ece-3b722ffde128.webp",
      },
      {
        id: "hist-2",
        year: "2020",
        title: "Fundação & Missão",
        description:
          "Em 4 de julho de 2020, o movimento surge com a missão de combater as injustiças no movimento estudantil tradicional e acabar com o monopólio histórico do PCdoB na União Nacional dos Estudantes (UNE).",
        image: "/img/history/5e00117d-9fde-4411-bd2d-25cf148a775f.webp",
      },
      {
        id: "hist-3",
        year: "2021",
        title: "Frente pela Liberdade",
        description:
          'As chapas da "Frente pela Liberdade" marcam presença corajosa no 58º Congresso da UNE, desafiando o status quo e levando as ideias de liberdade ao maior congresso estudantil do país.',
        image: "/img/history/7df6521a-ba72-470b-aff8-292fd209f4aa.webp",
      },
      {
        id: "hist-4",
        year: "2022+",
        title: "Juventude Livre",
        description:
          "O movimento evolui para Juventude Livre (JL), consolidando-se como a principal força liberal estudantil do Brasil, com mais de 6 mil membros em todo o território nacional.",
        image: "/img/history/IMG_9972.webp",
      },
    ],
  },
  presence: {
    eyebrow: "PRESENÇA NACIONAL",
    title_prefix: "NOSSA",
    title_highlight: "PRESENÇA",
    description:
      "A Juventude Livre expande sua presença de forma exponencial por todo o território nacional, consolidando uma rede vibrante de protagonismo jovem e engajamento cívico. Hoje, atuamos fortemente em diversos estados de norte a sul do país, unindo forças em capítulos locais integrados que crescem a um ritmo acelerado para descentralizar o impacto e construir, de forma coletiva, o amanhã.",
    states: DEFAULT_PRESENCE_STATES,
  },
  transparency: {
    eyebrow: "Transparência",
    title: "100% INDEPENDENTES",
    lead: "Não usamos dinheiro público ou partidário. Nossa força vem do apoio voluntário de indivíduos e parceiros nacionais que acreditam na livre iniciativa e na liberdade de expressão, como a Buser, Instituto Liberal e a Atlas Network.",
    badge_title: "Selo de Auditoria",
    badge_subtitle: "Livre de verbas estatais ou partidárias",
    cards: [
      { id: "tr-1", value: "R$ 0", label: "Dinheiro Público" },
      { id: "tr-2", value: "100%", label: "Voluntário" },
      { id: "tr-3", value: "Global", label: "Rede Internacional" },
      { id: "tr-4", value: "Aberta", label: "Prestação de Contas" },
    ],
  },
  contribua: {
    eyebrow: "Apoie o Movimento",
    heading: "FAÇA PARTE DA MUDANÇA",
    lead: "A Juventude Livre é um movimento 100% voluntário e independente. Cada doação financia materiais, eventos e a expansão da liberdade por todo o Brasil.",
    bg_image: "/bandeirajl.webp",
    card_label: "Valor da contribuição",
    card_helper: "Você escolhe quanto quer contribuir para fortalecer a Juventude Livre.",
    button_text: "Quero Contribuir",
    whatsapp_number: "554192898401",
    disclaimer:
      "Pagamento seguro via Pix, cartão ou boleto. Movimento apartidário e sem fins lucrativos.",
  },
  footer: {
    logo_url: "/logo-juventude-livre-branca.webp",
    tagline: "O maior movimento estudantil liberal do Brasil. A única força fora da bolha.",
    location: "Sede em Brasília, Brasil",
    copyright_note: "pela juventude que acredita na liberdade.",
    instagram: "https://www.instagram.com/juventudelivrebr",
    youtube: "https://youtube.com/@JuventudeLivre",
    twitter: "",
    telegram: "",
    email: "",
  },
}

export function mergeLandingContent(raw?: Partial<LandingContent> | null): LandingContent {
  if (!raw || typeof raw !== "object") {
    return structuredClone(DEFAULT_LANDING_CONTENT)
  }

  const d = DEFAULT_LANDING_CONTENT

  const rawStatesMap = new Map(
    Array.isArray(raw.presence?.states)
      ? raw.presence!.states.map((s) => [s.uf, s])
      : []
  )
  const mergedStates = d.presence.states.map((defState) => {
    const custom = rawStatesMap.get(defState.uf)
    if (!custom) return { ...defState }
    return {
      ...defState,
      active: typeof custom.active === "boolean" ? custom.active : defState.active,
      logo: custom.logo || defState.logo,
      name: custom.name || defState.name,
      noInvert: typeof custom.noInvert === "boolean" ? custom.noInvert : defState.noInvert,
    }
  })

  return {
    seo: { ...d.seo, ...(raw.seo || {}) },
    navbar: { ...d.navbar, ...(raw.navbar || {}) },
    hero: { ...d.hero, ...(raw.hero || {}) },
    about: {
      ...d.about,
      ...(raw.about || {}),
      stats:
        Array.isArray(raw.about?.stats) && raw.about!.stats.length === 3
          ? raw.about!.stats.map((s, i) => ({ ...d.about.stats[i], ...s }))
          : structuredClone(d.about.stats),
      people:
        Array.isArray(raw.about?.people) && raw.about!.people.length === 3
          ? raw.about!.people.map((p, i) => ({ ...d.about.people[i], ...p }))
          : structuredClone(d.about.people),
    },
    pilares: {
      ...d.pilares,
      ...(raw.pilares || {}),
      items:
        Array.isArray(raw.pilares?.items) && raw.pilares!.items.length === 5
          ? raw.pilares!.items.map((item, i) => ({ ...d.pilares.items[i], ...item }))
          : structuredClone(d.pilares.items),
    },
    mesa: {
      ...d.mesa,
      ...(raw.mesa || {}),
      president: { ...d.mesa.president, ...(raw.mesa?.president || {}) },
      members:
        Array.isArray(raw.mesa?.members)
          ? raw.mesa!.members
          : structuredClone(d.mesa.members),
    },
    plena: {
      ...d.plena,
      ...(raw.plena || {}),
      members:
        Array.isArray(raw.plena?.members)
          ? raw.plena!.members
          : structuredClone(d.plena.members),
    },
    history: {
      ...d.history,
      ...(raw.history || {}),
      milestones:
        Array.isArray(raw.history?.milestones)
          ? raw.history!.milestones
          : structuredClone(d.history.milestones),
    },
    presence: {
      ...d.presence,
      ...(raw.presence || {}),
      states: mergedStates,
    },
    transparency: {
      ...d.transparency,
      ...(raw.transparency || {}),
      cards:
        Array.isArray(raw.transparency?.cards) && raw.transparency!.cards.length > 0
          ? raw.transparency!.cards
          : structuredClone(d.transparency.cards),
    },
    contribua: { ...d.contribua, ...(raw.contribua || {}) },
    footer: { ...d.footer, ...(raw.footer || {}) },
  }
}

export function formatInlineMarkdown(text: string): string {
  if (!text) return ""
  const escaped = text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
  return escaped
    .replace(/\*\*(.+?)\*\*/g, '<strong class="text-white font-medium">$1</strong>')
    .replace(/\n/g, "<br />")
}
