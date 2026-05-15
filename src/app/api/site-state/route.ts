import { NextResponse } from "next/server";
import type { EditableSiteState } from "@/domain/church-service-event";
import { defaultEditableSiteState } from "@/infrastructure/default-editable-site-state";
import {
  hasSupabaseConfig,
  isAllowedAdminEmail,
} from "@/infrastructure/supabase/config";
import {
  mapAgendaRowToEvent,
  mapEventToAgendaInsert,
  mapSiteContentRow,
  mapSiteContentToInsert,
  mapSubscriberRow,
} from "@/infrastructure/supabase/mappers";
import { createSupabaseServerClient } from "@/infrastructure/supabase/server";

export async function GET() {
  if (!hasSupabaseConfig()) {
    return NextResponse.json({
      mode: "local",
      state: defaultEditableSiteState,
    });
  }

  const supabase = await createSupabaseServerClient();
  const [contentResult, eventsResult, subscribersResult] = await Promise.all([
    supabase.from("site_content").select("*").eq("id", "default").maybeSingle(),
    supabase.from("agenda_items").select("*").order("iso_date"),
    supabase.from("newsletter_subscribers").select("*").order("created_at"),
  ]);

  if (contentResult.error || eventsResult.error || subscribersResult.error) {
    return NextResponse.json(
      {
        error: "Não foi possível carregar os dados do Supabase.",
      },
      { status: 500 },
    );
  }

  const state: EditableSiteState = {
    content: contentResult.data
      ? mapSiteContentRow(contentResult.data)
      : defaultEditableSiteState.content,
    events: eventsResult.data?.map(mapAgendaRowToEvent) ?? [],
    subscribers: subscribersResult.data?.map(mapSubscriberRow) ?? [],
  };

  return NextResponse.json({ mode: "supabase", state });
}

export async function PUT(request: Request) {
  if (!hasSupabaseConfig()) {
    return NextResponse.json(
      { error: "Supabase não está configurado." },
      { status: 501 },
    );
  }

  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  if (!isAllowedAdminEmail(user.email)) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 403 });
  }

  const state = (await request.json()) as EditableSiteState;
  const contentResult = await supabase
    .from("site_content")
    .upsert(mapSiteContentToInsert(state.content));

  if (contentResult.error) {
    return NextResponse.json(
      { error: "Não foi possível salvar os textos do site." },
      { status: 500 },
    );
  }

  const currentEvents = await supabase.from("agenda_items").select("id");
  if (currentEvents.error) {
    return NextResponse.json(
      { error: "Não foi possível comparar a agenda atual." },
      { status: 500 },
    );
  }

  const nextEventIds = new Set(state.events.map((event) => event.id));
  const deletedIds = currentEvents.data
    .map((event) => event.id)
    .filter((id) => !nextEventIds.has(id));

  if (deletedIds.length > 0) {
    const deleteResult = await supabase
      .from("agenda_items")
      .delete()
      .in("id", deletedIds);

    if (deleteResult.error) {
      return NextResponse.json(
        { error: "Não foi possível remover cultos." },
        { status: 500 },
      );
    }
  }

  if (state.events.length > 0) {
    const eventsResult = await supabase
      .from("agenda_items")
      .upsert(state.events.map(mapEventToAgendaInsert));

    if (eventsResult.error) {
      return NextResponse.json(
        { error: "Não foi possível salvar a agenda." },
        { status: 500 },
      );
    }
  }

  return NextResponse.json({ ok: true });
}
