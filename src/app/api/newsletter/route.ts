import { NextResponse } from "next/server";
import { hasSupabaseConfig } from "@/infrastructure/supabase/config";
import { mapSubscriberToInsert } from "@/infrastructure/supabase/mappers";
import { createSupabaseServerClient } from "@/infrastructure/supabase/server";

export async function POST(request: Request) {
  if (!hasSupabaseConfig()) {
    return NextResponse.json(
      { error: "Supabase não está configurado." },
      { status: 501 },
    );
  }

  const body = (await request.json()) as { email?: string; name?: string };
  if (!body.name?.trim() || !body.email?.trim()) {
    return NextResponse.json(
      { error: "Nome e e-mail são obrigatórios." },
      { status: 400 },
    );
  }

  const supabase = await createSupabaseServerClient();
  const result = await supabase
    .from("newsletter_subscribers")
    .insert(mapSubscriberToInsert({ name: body.name, email: body.email }))
    .select("*")
    .single();

  if (result.error?.code === "23505") {
    return NextResponse.json({ duplicate: true });
  }

  if (result.error) {
    return NextResponse.json(
      { error: "Não foi possível salvar a inscrição." },
      { status: 500 },
    );
  }

  return NextResponse.json({ subscriber: result.data });
}
