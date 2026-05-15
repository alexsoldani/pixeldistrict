const placeholderValues = new Set([
  "admin@example.com",
  "anon-key",
  "your-anon-key",
  "your-project-url",
]);

export interface SupabaseEnvironmentStatus {
  mode: "local" | "supabase";
  isSupabaseConfigured: boolean;
  isAdminAllowlistConfigured: boolean;
  missing: string[];
  warnings: string[];
}

function getTrimmedEnvValue(name: string) {
  return process.env[name]?.trim() ?? "";
}

function isPlaceholderValue(value: string) {
  const normalizedValue = value.trim().toLowerCase();

  return (
    placeholderValues.has(normalizedValue) ||
    normalizedValue.includes("your-") ||
    normalizedValue.includes("<") ||
    normalizedValue.includes(">")
  );
}

function isLikelySupabaseUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname.endsWith(".supabase.co");
  } catch {
    return false;
  }
}

export function getSupabaseEnvironmentStatus(): SupabaseEnvironmentStatus {
  const supabaseUrl = getTrimmedEnvValue("NEXT_PUBLIC_SUPABASE_URL");
  const supabaseAnonKey = getTrimmedEnvValue("NEXT_PUBLIC_SUPABASE_ANON_KEY");
  const adminEmails = getAdminEmails();
  const missing: string[] = [];
  const warnings: string[] = [];

  if (!supabaseUrl) {
    missing.push("NEXT_PUBLIC_SUPABASE_URL");
  }

  if (!supabaseAnonKey) {
    missing.push("NEXT_PUBLIC_SUPABASE_ANON_KEY");
  }

  if (supabaseUrl && !isLikelySupabaseUrl(supabaseUrl)) {
    warnings.push("NEXT_PUBLIC_SUPABASE_URL deve ser uma URL https://*.supabase.co.");
  }

  if (supabaseUrl && isPlaceholderValue(supabaseUrl)) {
    warnings.push("NEXT_PUBLIC_SUPABASE_URL ainda parece um placeholder.");
  }

  if (supabaseAnonKey && isPlaceholderValue(supabaseAnonKey)) {
    warnings.push("NEXT_PUBLIC_SUPABASE_ANON_KEY ainda parece um placeholder.");
  }

  if (adminEmails.length === 0) {
    missing.push("ADMIN_EMAILS");
  }

  if (adminEmails.some(isPlaceholderValue)) {
    warnings.push("ADMIN_EMAILS ainda contém e-mail de exemplo.");
  }

  const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);
  const isAdminAllowlistConfigured = adminEmails.length > 0;

  return {
    mode: isSupabaseConfigured ? "supabase" : "local",
    isSupabaseConfigured,
    isAdminAllowlistConfigured,
    missing,
    warnings,
  };
}

export function hasSupabaseConfig() {
  return getSupabaseEnvironmentStatus().isSupabaseConfigured;
}

export function getAdminEmails() {
  return (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

export function isAllowedAdminEmail(email: string | null | undefined) {
  const normalizedEmail = email?.trim().toLowerCase();

  if (!normalizedEmail) {
    return false;
  }

  return getAdminEmails().includes(normalizedEmail);
}
