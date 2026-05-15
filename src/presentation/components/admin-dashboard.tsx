"use client";

import { ChangeEvent, FormEvent, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type {
  ChurchServiceEvent,
  EditableSiteState,
  ServiceCategory,
  SiteContent,
} from "@/domain/church-service-event";
import {
  formatDisplayDate,
  formatWeekday,
} from "@/application/event-date-formatting";
import {
  defaultEditableSiteState,
} from "@/infrastructure/default-editable-site-state";
import {
  loadEditableSiteState,
  resetEditableSiteState,
  saveEditableSiteState,
} from "@/infrastructure/local-site-storage";

type EventDraft = Omit<ChurchServiceEvent, "id" | "displayDate" | "weekday">;
type EnvironmentStatus = {
  missing: string[];
  warnings: string[];
  isAdminAllowlistConfigured: boolean;
};

const emptyEventDraft: EventDraft = {
  title: "Culto de Oração",
  category: "prayer",
  isoDate: "",
  time: "19h30",
  location: "Templo principal",
  note: "",
};

const categoryLabels: Record<ServiceCategory, string> = {
  worship: "Culto",
  prayer: "Oração",
  "sabbath-school": "Escola Sabatina",
  youth: "Jovem",
  special: "Especial",
};

function createEventFromDraft(draft: EventDraft): ChurchServiceEvent {
  return {
    ...draft,
    id: crypto.randomUUID(),
    displayDate: formatDisplayDate(draft.isoDate),
    weekday: formatWeekday(draft.isoDate),
    note: draft.note?.trim() || undefined,
  };
}

function replaceEventDate(event: ChurchServiceEvent, isoDate: string) {
  return {
    ...event,
    isoDate,
    displayDate: formatDisplayDate(isoDate),
    weekday: formatWeekday(isoDate),
  };
}

export function AdminDashboard() {
  const [siteState, setSiteState] = useState<EditableSiteState>(
    defaultEditableSiteState,
  );
  const [draft, setDraft] = useState<EventDraft>(emptyEventDraft);
  const [savedMessage, setSavedMessage] = useState("");
  const [isSupabaseMode, setIsSupabaseMode] = useState(false);
  const [adminEmail, setAdminEmail] = useState<string | null>(null);
  const [environmentStatus, setEnvironmentStatus] =
    useState<EnvironmentStatus | null>(null);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      void loadEditableSiteState().then(setSiteState);
      void fetch("/api/auth/status")
        .then((response) => response.json())
        .then(
          (status: {
            email: string | null;
            isConfigured: boolean;
            environment?: EnvironmentStatus;
          }) => {
          setIsSupabaseMode(status.isConfigured);
          setAdminEmail(status.email);
          setEnvironmentStatus(status.environment ?? null);
        },
      );
    }, 0);

    return () => window.clearTimeout(timeout);
  }, []);

  const sortedEvents = useMemo(
    () =>
      [...siteState.events].sort((first, second) =>
        first.isoDate.localeCompare(second.isoDate),
      ),
    [siteState.events],
  );

  function persist(nextState: EditableSiteState, message: string) {
    setSiteState(nextState);
    void saveEditableSiteState(nextState)
      .then(({ mode }) => {
        setSavedMessage(
          mode === "supabase" ? `${message} Dados salvos no Supabase.` : message,
        );
      })
      .catch(() => {
        setSavedMessage("Entre no admin para salvar dados de produção.");
      });
  }

  function updateContent<Field extends keyof SiteContent>(
    field: Field,
    value: SiteContent[Field],
  ) {
    persist(
      {
        ...siteState,
        content: {
          ...siteState.content,
          [field]: value,
        },
      },
      "Textos atualizados.",
    );
  }

  function handleDraftChange(
    field: keyof EventDraft,
    value: string | ServiceCategory,
  ) {
    setDraft((currentDraft) => ({
      ...currentDraft,
      [field]: value,
    }));
  }

  function handleAddEvent(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextEvent = createEventFromDraft(draft);

    persist(
      {
        ...siteState,
        events: [...siteState.events, nextEvent],
      },
      "Culto adicionado à agenda.",
    );
    setDraft(emptyEventDraft);
  }

  function updateEvent(
    eventId: string,
    field: keyof ChurchServiceEvent,
    value: string,
  ) {
    const nextEvents = siteState.events.map((event) => {
      if (event.id !== eventId) {
        return event;
      }

      if (field === "isoDate") {
        return replaceEventDate(event, value);
      }

      return {
        ...event,
        [field]: field === "note" && !value.trim() ? undefined : value,
      };
    }) as ChurchServiceEvent[];

    persist(
      {
        ...siteState,
        events: nextEvents,
      },
      "Agenda atualizada.",
    );
  }

  function updateEventCategory(
    eventId: string,
    event: ChangeEvent<HTMLSelectElement>,
  ) {
    updateEvent(eventId, "category", event.target.value as ServiceCategory);
  }

  function removeEvent(eventId: string) {
    persist(
      {
        ...siteState,
        events: siteState.events.filter((event) => event.id !== eventId),
      },
      "Culto removido.",
    );
  }

  function handleReset() {
    resetEditableSiteState();
    setSiteState(defaultEditableSiteState);
    setSavedMessage("Dados restaurados para o padrão.");
  }

  function handleLogout() {
    void fetch("/api/auth/logout", { method: "POST" }).finally(() => {
      window.location.href = "/";
    });
  }

  return (
    <main className="min-h-screen bg-dashboard-bg px-5 py-6 text-ink-light sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-dashboard-border pb-6">
          <div>
            <p className="font-display text-[0.68rem] uppercase text-accent-green">
              Painel local
            </p>
            <h1 className="mt-3 font-display text-3xl leading-tight sm:text-4xl">
              Admin da Agenda
            </h1>
            <p className="mt-3 max-w-2xl text-ink-muted">
              Edite cultos, textos principais e acompanhe a newsletter pastoral.
            </p>
          </div>
          <Link
            href="/"
            className="border-2 border-accent-orange px-4 py-3 font-display text-[0.68rem] text-accent-orange hover:border-accent-lime hover:text-accent-lime focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-lime"
          >
            Ver site
          </Link>
          {isSupabaseMode ? (
            <button
              type="button"
              onClick={handleLogout}
              className="border-2 border-dashboard-border px-4 py-3 font-display text-[0.68rem] text-ink-muted hover:border-accent-orange hover:text-accent-orange"
            >
              Sair
            </button>
          ) : null}
        </div>

        <div className="mt-5 border-2 border-dashboard-border bg-dashboard-panel p-4">
          <p className="font-display text-[0.62rem] uppercase text-accent-green">
            Status do ambiente
          </p>
          <p className="mt-2 text-sm leading-6 text-ink-muted">
            {isSupabaseMode
              ? `Supabase conectado${adminEmail ? ` · ${adminEmail}` : ""}. As alterações são salvas no banco de dados.`
              : "Modo local ativo. As alterações ficam apenas neste navegador até configurar Supabase e Vercel."}
          </p>
          {environmentStatus &&
          (environmentStatus.missing.length > 0 ||
            environmentStatus.warnings.length > 0) ? (
            <ul className="mt-3 list-disc space-y-1 pl-5 text-xs leading-5 text-accent-orange">
              {environmentStatus.missing.map((item) => (
                <li key={`missing-${item}`}>Configuração pendente: {item}</li>
              ))}
              {environmentStatus.warnings.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
        </div>

        {savedMessage ? (
          <p className="mt-5 border border-accent-green bg-accent-green/10 px-4 py-3 text-sm font-semibold text-accent-green">
            {savedMessage}
          </p>
        ) : null}

        <div className="mt-6 grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
          <section className="space-y-4 border-2 border-dashboard-border bg-dashboard-panel p-5">
            <h2 className="text-2xl font-black">Detalhes do site</h2>
            <AdminInput
              label="Título"
              value={siteState.content.title}
              onChange={(value) => updateContent("title", value)}
            />
            <AdminInput
              label="Subtítulo"
              value={siteState.content.subtitle}
              onChange={(value) => updateContent("subtitle", value)}
            />
            <AdminInput
              label="Nome da igreja"
              value={siteState.content.churchName}
              onChange={(value) => updateContent("churchName", value)}
            />
            <div className="grid gap-3 2xl:grid-cols-3">
              <AdminInput
                label="Bloco 1"
                value={siteState.content.focusText}
                onChange={(value) => updateContent("focusText", value)}
              />
              <AdminInput
                label="Bloco 2"
                value={siteState.content.locationText}
                onChange={(value) => updateContent("locationText", value)}
              />
              <AdminInput
                label="Bloco 3"
                value={siteState.content.toneText}
                onChange={(value) => updateContent("toneText", value)}
              />
            </div>
            <AdminInput
              label="Título da newsletter"
              value={siteState.content.newsletterTitle}
              onChange={(value) => updateContent("newsletterTitle", value)}
            />
            <AdminTextArea
              label="Texto da newsletter"
              value={siteState.content.newsletterDescription}
              onChange={(value) => updateContent("newsletterDescription", value)}
            />
          </section>

          <section className="space-y-4 border-2 border-dashboard-border bg-dashboard-panel p-5">
            <h2 className="text-2xl font-black">Adicionar culto</h2>
            <form className="grid gap-3 sm:grid-cols-2" onSubmit={handleAddEvent}>
              <AdminInput
                label="Título do culto"
                value={draft.title}
                onChange={(value) => handleDraftChange("title", value)}
              />
              <label className="grid min-w-0 gap-2 text-sm font-semibold text-ink-muted">
                Categoria
                <select
                  value={draft.category}
                  onChange={(event) =>
                    handleDraftChange(
                      "category",
                      event.target.value as ServiceCategory,
                    )
                  }
                  className="min-h-12 w-full border-2 border-dashboard-border bg-dashboard-bg px-3 text-ink-light outline-none focus:border-accent-lime"
                >
                  {Object.entries(categoryLabels).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
              <AdminInput
                label="Data"
                type="date"
                value={draft.isoDate}
                onChange={(value) => handleDraftChange("isoDate", value)}
              />
              <AdminInput
                label="Horário"
                value={draft.time}
                onChange={(value) => handleDraftChange("time", value)}
              />
              <AdminInput
                label="Local"
                value={draft.location}
                onChange={(value) => handleDraftChange("location", value)}
              />
              <AdminInput
                label="Observação"
                required={false}
                value={draft.note ?? ""}
                onChange={(value) => handleDraftChange("note", value)}
              />
              <button
                type="submit"
                className="min-h-12 border-2 border-accent-orange bg-accent-orange px-4 font-display text-[0.68rem] text-dashboard-bg hover:bg-accent-lime focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-lime sm:col-span-2"
              >
                Adicionar agenda
              </button>
            </form>
          </section>
        </div>

        <section className="mt-6 space-y-4 border-2 border-dashboard-border bg-dashboard-panel p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-black">Cultos cadastrados</h2>
            <button
              type="button"
              onClick={handleReset}
              className="border border-dashboard-border px-3 py-2 text-sm font-semibold text-ink-muted hover:border-accent-orange hover:text-accent-orange"
            >
              Restaurar padrão
            </button>
          </div>

          <div className="grid gap-3">
            {sortedEvents.map((event) => (
              <article
                key={event.id}
                className="grid gap-3 border border-dashboard-border bg-dashboard-bg p-4 lg:grid-cols-[1fr_10rem_7rem_auto]"
              >
                <AdminInput
                  label={`${event.displayDate} · ${event.weekday}`}
                  value={event.title}
                  onChange={(value) => updateEvent(event.id, "title", value)}
                />
                <AdminInput
                  label="Data"
                  type="date"
                  value={event.isoDate}
                  onChange={(value) => updateEvent(event.id, "isoDate", value)}
                />
                <AdminInput
                  label="Horário"
                  value={event.time}
                  onChange={(value) => updateEvent(event.id, "time", value)}
                />
                <button
                  type="button"
                  onClick={() => removeEvent(event.id)}
                  className="min-h-12 self-end border-2 border-accent-orange px-3 font-display text-[0.62rem] text-accent-orange hover:bg-accent-orange hover:text-dashboard-bg"
                >
                  Remover
                </button>
                <AdminInput
                  label="Local"
                  value={event.location}
                  onChange={(value) => updateEvent(event.id, "location", value)}
                />
                <label className="grid min-w-0 gap-2 text-sm font-semibold text-ink-muted">
                  Categoria
                  <select
                    value={event.category}
                    onChange={(changeEvent) =>
                      updateEventCategory(event.id, changeEvent)
                    }
                    className="min-h-12 w-full border-2 border-dashboard-border bg-dashboard-panel px-3 text-ink-light outline-none focus:border-accent-lime"
                  >
                    {Object.entries(categoryLabels).map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                </label>
                <div className="lg:col-span-2">
                  <AdminInput
                    label="Observação"
                    required={false}
                    value={event.note ?? ""}
                    onChange={(value) => updateEvent(event.id, "note", value)}
                  />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-6 border-2 border-dashboard-border bg-dashboard-panel p-5">
          <h2 className="text-2xl font-black">Newsletter pastoral</h2>
          <p className="mt-2 text-ink-muted">
            {siteState.subscribers.length} inscritos salvos neste navegador.
          </p>
          <div className="mt-4 grid gap-2">
            {siteState.subscribers.length > 0 ? (
              siteState.subscribers.map((subscriber) => (
                <p
                  key={subscriber.id}
                  className="border border-dashboard-border bg-dashboard-bg px-3 py-2 text-sm text-ink-muted"
                >
                  <span className="font-semibold text-ink-light">
                    {subscriber.name}
                  </span>{" "}
                  · {subscriber.email}
                </p>
              ))
            ) : (
              <p className="border border-dashboard-border bg-dashboard-bg px-3 py-2 text-sm text-ink-muted">
                Nenhum inscrito ainda.
              </p>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}

interface AdminInputProps {
  label: string;
  onChange: (value: string) => void;
  required?: boolean;
  type?: string;
  value: string;
}

function AdminInput({
  label,
  onChange,
  required = true,
  type = "text",
  value,
}: AdminInputProps) {
  return (
    <label className="grid min-w-0 gap-2 text-sm font-semibold text-ink-muted">
      {label}
      <input
        required={required}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="min-h-12 w-full border-2 border-dashboard-border bg-dashboard-bg px-3 text-ink-light outline-none focus:border-accent-lime"
      />
    </label>
  );
}

interface AdminTextAreaProps {
  label: string;
  onChange: (value: string) => void;
  value: string;
}

function AdminTextArea({ label, onChange, value }: AdminTextAreaProps) {
  return (
    <label className="grid min-w-0 gap-2 text-sm font-semibold text-ink-muted">
      {label}
      <textarea
        required
        rows={4}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full border-2 border-dashboard-border bg-dashboard-bg px-3 py-3 text-ink-light outline-none focus:border-accent-lime"
      />
    </label>
  );
}
