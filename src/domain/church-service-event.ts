export type ServiceCategory =
  | "worship"
  | "prayer"
  | "sabbath-school"
  | "youth"
  | "special";

export interface ChurchServiceEvent {
  id: string;
  title: string;
  category: ServiceCategory;
  isoDate: string;
  displayDate: string;
  weekday: string;
  time: string;
  location: string;
  note?: string;
}

export interface ChurchServiceCalendar {
  title: "Agenda de Cultos";
  subtitle: "Pr. Alexandre Soldani";
  churchName: "Igreja Adventista do Sétimo Dia de Itatiaia";
  events: ChurchServiceEvent[];
}

export interface SiteContent {
  title: string;
  subtitle: string;
  churchName: string;
  focusLabel: string;
  focusText: string;
  locationLabel: string;
  locationText: string;
  toneLabel: string;
  toneText: string;
  newsletterTitle: string;
  newsletterDescription: string;
}

export interface NewsletterSubscriber {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface EditableSiteState {
  content: SiteContent;
  events: ChurchServiceEvent[];
  subscribers: NewsletterSubscriber[];
}
