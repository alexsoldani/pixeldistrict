"use client";

import type {
  EditableSiteState,
  NewsletterSubscriber,
} from "@/domain/church-service-event";
import { defaultSiteContent } from "./default-site-content";
import { defaultEditableSiteState } from "./default-editable-site-state";

const STORAGE_KEY = "agenda-de-cultos-dashboard-state";

function isEditableSiteState(value: unknown): value is EditableSiteState {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as Partial<EditableSiteState>;
  return (
    Boolean(candidate.content) &&
    Array.isArray(candidate.events) &&
    Array.isArray(candidate.subscribers)
  );
}

export function readEditableSiteState(): EditableSiteState {
  if (typeof window === "undefined") {
    return defaultEditableSiteState;
  }

  try {
    const rawState = window.localStorage.getItem(STORAGE_KEY);
    if (!rawState) {
      return defaultEditableSiteState;
    }

    const parsedState: unknown = JSON.parse(rawState);
    if (!isEditableSiteState(parsedState)) {
      return defaultEditableSiteState;
    }

    return {
      content: {
        ...defaultSiteContent,
        ...parsedState.content,
      },
      events: parsedState.events,
      subscribers: parsedState.subscribers,
    };
  } catch {
    return defaultEditableSiteState;
  }
}

export function writeEditableSiteState(state: EditableSiteState) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  window.dispatchEvent(new Event("agenda-site-state-change"));
}

export function resetEditableSiteState() {
  window.localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new Event("agenda-site-state-change"));
}

export function addNewsletterSubscriber(
  subscriber: Omit<NewsletterSubscriber, "id" | "createdAt">,
): { subscriber: NewsletterSubscriber; wasCreated: boolean } {
  const state = readEditableSiteState();
  const normalizedEmail = subscriber.email.trim().toLowerCase();
  const existingSubscriber = state.subscribers.find(
    (item) => item.email.toLowerCase() === normalizedEmail,
  );

  if (existingSubscriber) {
    return { subscriber: existingSubscriber, wasCreated: false };
  }

  const nextSubscriber: NewsletterSubscriber = {
    id: crypto.randomUUID(),
    name: subscriber.name.trim(),
    email: normalizedEmail,
    createdAt: new Date().toISOString(),
  };

  writeEditableSiteState({
    ...state,
    subscribers: [...state.subscribers, nextSubscriber],
  });

  return { subscriber: nextSubscriber, wasCreated: true };
}

export async function loadEditableSiteState(): Promise<EditableSiteState> {
  try {
    const response = await fetch("/api/site-state", {
      cache: "no-store",
    });

    if (!response.ok) {
      return readEditableSiteState();
    }

    const payload = (await response.json()) as {
      mode: "local" | "supabase";
      state: EditableSiteState;
    };

    if (payload.mode === "supabase") {
      return payload.state;
    }

    return readEditableSiteState();
  } catch {
    return readEditableSiteState();
  }
}

export async function saveEditableSiteState(
  state: EditableSiteState,
): Promise<{ mode: "local" | "supabase" }> {
  try {
    const response = await fetch("/api/site-state", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(state),
    });

    if (response.ok) {
      window.dispatchEvent(new Event("agenda-site-state-change"));
      return { mode: "supabase" };
    }

    if (response.status !== 501) {
      throw new Error("remote-save-failed");
    }
  } catch (error) {
    if ((error as Error).message === "remote-save-failed") {
      throw error;
    }
  }

  writeEditableSiteState(state);
  return { mode: "local" };
}

export async function subscribeToNewsletter(
  subscriber: Omit<NewsletterSubscriber, "id" | "createdAt">,
): Promise<{ wasCreated: boolean }> {
  try {
    const response = await fetch("/api/newsletter", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(subscriber),
    });

    if (response.ok) {
      const payload = (await response.json()) as { duplicate?: boolean };
      window.dispatchEvent(new Event("agenda-site-state-change"));
      return { wasCreated: !payload.duplicate };
    }

    if (response.status !== 501) {
      throw new Error("remote-newsletter-failed");
    }
  } catch (error) {
    if ((error as Error).message === "remote-newsletter-failed") {
      throw error;
    }
  }

  const result = addNewsletterSubscriber(subscriber);
  return { wasCreated: result.wasCreated };
}
