import { NextResponse } from "next/server";
import {
  getSupabaseEnvironmentStatus,
  hasSupabaseConfig,
  isAllowedAdminEmail,
} from "@/infrastructure/supabase/config";
import { createSupabaseServerClient } from "@/infrastructure/supabase/server";

export async function POST(request: Request) {
  if (!hasSupabaseConfig()) {
    return NextResponse.json({ ok: true, mode: "local" });
  }

  const environment = getSupabaseEnvironmentStatus();
  if (!environment.isAdminAllowlistConfigured) {
    return NextResponse.json(
      {
        error:
          "ADMIN_EMAILS precisa ser configurado antes de habilitar o login de produção.",
      },
      { status: 503 },
    );
  }

  const body = (await request.json()) as { email?: string; password?: string };
  if (!body.email || !body.password) {
    return NextResponse.json(
      { error: "E-mail e senha são obrigatórios." },
      { status: 400 },
    );
  }

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email: body.email,
    password: body.password,
  });

  if (error) {
    return NextResponse.json(
      { error: "Não foi possível entrar com estes dados." },
      { status: 401 },
    );
  }

  if (!isAllowedAdminEmail(data.user.email)) {
    await supabase.auth.signOut();

    return NextResponse.json(
      { error: "Este e-mail não está autorizado como admin." },
      { status: 403 },
    );
  }

  return NextResponse.json({ ok: true });
}
