import type {
  ChurchServiceEvent,
  NewsletterSubscriber,
  ServiceCategory,
  SiteContent,
} from "@/domain/church-service-event";
import type { Database } from "./database.types";

type AgendaRow = Database["public"]["Tables"]["agenda_items"]["Row"];
type AgendaInsert = Database["public"]["Tables"]["agenda_items"]["Insert"];
type SiteContentRow = Database["public"]["Tables"]["site_content"]["Row"];
type SiteContentInsert = Database["public"]["Tables"]["site_content"]["Insert"];
type SubscriberRow =
  Database["public"]["Tables"]["newsletter_subscribers"]["Row"];
type SubscriberInsert =
  Database["public"]["Tables"]["newsletter_subscribers"]["Insert"];

export function mapAgendaRowToEvent(row: AgendaRow): ChurchServiceEvent {
  return {
    id: row.id,
    title: row.title,
    category: row.category as ServiceCategory,
    isoDate: row.iso_date,
    displayDate: row.display_date,
    weekday: row.weekday,
    time: row.time,
    location: row.location,
    note: row.note ?? undefined,
  };
}

export function mapEventToAgendaInsert(
  event: ChurchServiceEvent,
): AgendaInsert {
  return {
    id: event.id,
    title: event.title,
    category: event.category,
    iso_date: event.isoDate,
    display_date: event.displayDate,
    weekday: event.weekday,
    time: event.time,
    location: event.location,
    note: event.note ?? null,
    updated_at: new Date().toISOString(),
  };
}

export function mapSiteContentRow(row: SiteContentRow): SiteContent {
  return {
    title: row.title,
    subtitle: row.subtitle,
    churchName: row.church_name,
    focusLabel: row.focus_label,
    focusText: row.focus_text,
    locationLabel: row.location_label,
    locationText: row.location_text,
    toneLabel: row.tone_label,
    toneText: row.tone_text,
    newsletterTitle: row.newsletter_title,
    newsletterDescription: row.newsletter_description,
  };
}

export function mapSiteContentToInsert(content: SiteContent): SiteContentInsert {
  return {
    id: "default",
    title: content.title,
    subtitle: content.subtitle,
    church_name: content.churchName,
    focus_label: content.focusLabel,
    focus_text: content.focusText,
    location_label: content.locationLabel,
    location_text: content.locationText,
    tone_label: content.toneLabel,
    tone_text: content.toneText,
    newsletter_title: content.newsletterTitle,
    newsletter_description: content.newsletterDescription,
    updated_at: new Date().toISOString(),
  };
}

export function mapSubscriberRow(row: SubscriberRow): NewsletterSubscriber {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    createdAt: row.created_at,
  };
}

export function mapSubscriberToInsert(
  subscriber: Omit<NewsletterSubscriber, "id" | "createdAt">,
): SubscriberInsert {
  return {
    name: subscriber.name.trim(),
    email: subscriber.email.trim().toLowerCase(),
  };
}
