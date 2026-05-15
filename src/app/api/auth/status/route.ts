import { NextResponse } from "next/server";
import {
  getSupabaseEnvironmentStatus,
  hasSupabaseConfig,
  isAllowedAdminEmail,
} from "@/infrastructure/supabase/config";
import { createSupabaseServerClient } from "@/infrastructure/supabase/server";

export async function GET() {
  const environment = getSupabaseEnvironmentStatus();

  if (!hasSupabaseConfig()) {
    return NextResponse.json({
      isConfigured: false,
      isAuthenticated: true,
      email: null,
      environment,
    });
  }

  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const email = user?.email?.toLowerCase() ?? null;

  return NextResponse.json({
    isConfigured: true,
    isAuthenticated: isAllowedAdminEmail(email),
    email,
    environment,
  });
}
