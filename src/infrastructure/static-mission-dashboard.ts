import type {
  ArjGoal,
  Church,
  DemographicBucket,
  DistrictMetric,
  FinancialSnapshot,
  MemberClassification,
  MonthlyChecklistItem,
  SmartAction,
  SwotQuadrant,
} from "@/domain/mission-dashboard";

export const districtHero = {
  title: "Distrito de Itatiaia",
  location: "Duque de Caxias - ARJ",
  pastor: "Pr. Alexandre Soldani",
  tagline: "Cidade que acolhe, fé que transforma",
  imageSrc: "/district/hero-distrito-itatiaia.png",
  desktopImageSrc: "/district/hero-distrito-desktop.webp",
  mobileImageSrc: "/district/hero-distrito-mobile.webp",
  imageAlt:
    "Arte em pixel art com quatro igrejas do Distrito de Itatiaia em Duque de Caxias ao entardecer.",
};

export const districtMetrics: DistrictMetric[] = [
  {
    id: "members",
    label: "Membros",
    value: "496",
    detail: "Rol ACMS Mar/2026",
    tone: "green",
  },
  {
    id: "churches",
    label: "Igrejas",
    value: "4",
    detail: "Congregações no distrito",
    tone: "orange",
  },
  {
    id: "active",
    label: "Frequentes",
    value: "239",
    detail: "48,2% do total",
    tone: "blue",
  },
  {
    id: "goals",
    label: "Metas ARJ",
    value: "15",
    detail: "Plano 2026",
    tone: "purple",
  },
];

export const executiveSignals = [
  {
    id: "rescue",
    label: "Desafio central",
    value: "188 membros a resgatar",
    detail: "Potencial de recompor a base ativa sem depender apenas de novos batismos.",
  },
  {
    id: "youth",
    label: "Oportunidade",
    value: "121 novas gerações",
    detail: "Crianças e jovens podem sustentar liderança, comunhão e missão no ciclo 2026.",
  },
  {
    id: "plan",
    label: "Resposta pastoral",
    value: "Plano SMART 2026",
    detail: "Identidade, liderança, novas gerações e discipulado com acompanhamento mensal.",
  },
];

export const churches: Church[] = [
  {
    id: "itatiaia",
    name: "Itatiaia",
    subtitle: "Congregação sede",
    role: "Base distrital",
    accent: "green",
    imageSrc: "/district/igreja-itatiaia.png",
    cardImageSrc: "/district/igreja-itatiaia-card.webp",
    imageAlt: "Igreja Itatiaia em estilo pixel art.",
  },
  {
    id: "sarapui",
    name: "Sarapuí",
    subtitle: "Congregação veterana",
    role: "Mentoria e tradição",
    accent: "blue",
    imageSrc: "/district/igreja-sarapui.png",
    cardImageSrc: "/district/igreja-sarapui-card.webp",
    imageAlt: "Igreja Sarapuí em estilo pixel art.",
  },
  {
    id: "copacabana-dc",
    name: "Copacabana DC",
    subtitle: "Igreja em crescimento",
    role: "Alcance urbano",
    accent: "orange",
    imageSrc: "/district/igreja-copacabana-dc.png",
    cardImageSrc: "/district/igreja-copacabana-dc-card.webp",
    imageAlt: "Igreja Copacabana DC em estilo pixel art.",
  },
  {
    id: "dr-laureano",
    name: "Dr. Laureano",
    subtitle: "Frente de expansão",
    role: "Potencial local",
    accent: "purple",
    imageSrc: "/district/igreja-dr-laureano.png",
    cardImageSrc: "/district/igreja-dr-laureano-card.webp",
    imageAlt: "Igreja Dr. Laureano em estilo pixel art.",
  },
];

export const memberClassifications: MemberClassification[] = [
  {
    id: "frequente",
    label: "Frequente",
    value: 239,
    percentage: "48,2%",
    tone: "green",
  },
  {
    id: "a-resgatar",
    label: "A resgatar",
    value: 188,
    percentage: "37,9%",
    tone: "red",
  },
  {
    id: "nao-frequente",
    label: "Não frequente",
    value: 46,
    percentage: "9,3%",
    tone: "orange",
  },
  {
    id: "a-transferir",
    label: "A transferir",
    value: 20,
    percentage: "4,0%",
    tone: "blue",
  },
  {
    id: "outros",
    label: "Outros",
    value: 3,
    percentage: "0,6%",
    tone: "gray",
  },
];

export const demographicBuckets: DemographicBucket[] = [
  { id: "0-14", label: "0-14 anos", value: 46, percentage: "9,3%" },
  { id: "15-25", label: "15-25 anos", value: 75, percentage: "15,1%" },
  { id: "26-35", label: "26-35 anos", value: 70, percentage: "14,1%" },
  { id: "36-50", label: "36-50 anos", value: 114, percentage: "23,0%" },
  { id: "51-plus", label: "51+ anos", value: 191, percentage: "38,5%" },
];

export const baptismTenure: DemographicBucket[] = [
  { id: "0-1", label: "0-1 ano", value: 6, percentage: "1,3%" },
  { id: "2-5", label: "2-5 anos", value: 133, percentage: "27,8%" },
  { id: "6-10", label: "6-10 anos", value: 74, percentage: "15,5%" },
  { id: "11-20", label: "11-20 anos", value: 138, percentage: "28,9%" },
  { id: "21-60", label: "21-60 anos", value: 127, percentage: "26,6%" },
];

export const financialSnapshots: FinancialSnapshot[] = [
  {
    id: "tithe",
    label: "Dízimos Jan-Mar",
    previous: "R$ 22.074",
    current: "R$ 25.302",
    growth: "+14,6%",
    note: "Comparativo 2021 -> 2026",
  },
  {
    id: "offering",
    label: "Ofertas Jan-Mar",
    previous: "R$ 714",
    current: "R$ 874",
    growth: "+22,3%",
    note: "Agrupamento Sarapuí/Itatiaia",
  },
];

export const swotQuadrants: SwotQuadrant[] = [
  {
    id: "strengths",
    title: "Forças",
    tone: "green",
    items: [
      "Crescimento financeiro consistente",
      "265 membros veteranos",
      "121 jovens entre 0-25 anos",
    ],
  },
  {
    id: "opportunities",
    title: "Oportunidades",
    tone: "blue",
    items: [
      "188 membros a resgatar",
      "75 jovens para liderança",
      "Pós-batismal reduz evasão",
    ],
  },
  {
    id: "weaknesses",
    title: "Fraquezas",
    tone: "orange",
    items: [
      "Só 48,2% de membros frequentes",
      "Baselines ARJ incompletos",
      "Dados financeiros parciais",
    ],
  },
  {
    id: "threats",
    title: "Ameaças",
    tone: "red",
    items: [
      "38,5% com 51+ anos",
      "Baixa conversão recente",
      "Metas institucionais ambiciosas",
    ],
  },
];

export const arjGoals: ArjGoal[] = [
  {
    id: "identity",
    label: "Programas de identidade",
    baseline: "A levantar",
    target: "25%",
    progress: 18,
    tone: "green",
  },
  {
    id: "post-baptismal",
    label: "Pós-batismal",
    baseline: "0 de 4",
    target: "2 igrejas",
    progress: 8,
    tone: "cyan",
  },
  {
    id: "leaders",
    label: "Líderes treinados",
    baseline: "A levantar",
    target: "20%",
    progress: 22,
    tone: "orange",
  },
  {
    id: "youth",
    label: "Jovens em missão",
    baseline: "A levantar",
    target: "20%",
    progress: 16,
    tone: "purple",
  },
  {
    id: "rescue",
    label: "Visitação e resgate",
    baseline: "188 nomes",
    target: "100%",
    progress: 12,
    tone: "red",
  },
];

export const smartActions: SmartAction[] = [
  {
    id: "prophecies",
    area: "Identidade",
    title: "Semana de Ênfase em Profecias Bíblicas",
    timing: "Mar-Abr / Ago-Set",
    target: "60 participantes por semana",
  },
  {
    id: "post-baptismal",
    area: "Discipulado",
    title: "Programa pós-batismal Crescendo na Fé",
    timing: "Mai-Out",
    target: "2 congregações",
  },
  {
    id: "leaders",
    area: "Liderança",
    title: "Seminário trimestral de capacitação",
    timing: "Mai, Jul, Set, Nov",
    target: "20% dos líderes",
  },
  {
    id: "word",
    area: "Discipulado",
    title: "Campanha 40 Dias com a Palavra",
    timing: "Mai-Jun / Set-Out",
    target: "+24 membros",
  },
];

export const monthlyChecklistItems: MonthlyChecklistItem[] = [
  {
    id: "baselines",
    title: "Levantamento de baselines faltantes",
    cadence: "Abril 2026",
    status: "critico",
  },
  {
    id: "visitation",
    title: "Programa de visitação e resgate",
    cadence: "Semanal",
    status: "em-andamento",
  },
  {
    id: "welcome",
    title: "Evento boas-vindas para novos membros",
    cadence: "Trimestral",
    status: "planejado",
  },
  {
    id: "gifts",
    title: "Seminário Descobrindo Seus Dons",
    cadence: "Junho e Agosto",
    status: "planejado",
  },
];
