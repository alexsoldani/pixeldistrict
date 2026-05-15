export interface Church {
  id: string;
  name: string;
  subtitle: string;
  role: string;
  accent: "green" | "blue" | "orange" | "purple";
  imageSrc: string;
  cardImageSrc: string;
  imageAlt: string;
}

export interface DistrictMetric {
  id: string;
  label: string;
  value: string;
  detail: string;
  tone: "green" | "orange" | "blue" | "purple" | "red";
}

export interface MemberClassification {
  id: string;
  label: string;
  value: number;
  percentage: string;
  tone: "green" | "orange" | "blue" | "red" | "gray";
}

export interface DemographicBucket {
  id: string;
  label: string;
  value: number;
  percentage: string;
}

export interface FinancialSnapshot {
  id: string;
  label: string;
  previous: string;
  current: string;
  growth: string;
  note: string;
}

export interface SwotQuadrant {
  id: string;
  title: string;
  tone: "green" | "blue" | "orange" | "red";
  items: string[];
}

export interface ArjGoal {
  id: string;
  label: string;
  baseline: string;
  target: string;
  progress: number;
  tone: "green" | "cyan" | "orange" | "purple" | "red";
}

export interface SmartAction {
  id: string;
  area: string;
  title: string;
  timing: string;
  target: string;
}

export interface MonthlyChecklistItem {
  id: string;
  title: string;
  cadence: string;
  status: "planejado" | "em-andamento" | "critico";
}
