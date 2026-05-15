import nextEnv from "@next/env";

nextEnv.loadEnvConfig(process.cwd());

const requiredForSupabase = [
  "NEXT_PUBLIC_SUPABASE_URL",
  "NEXT_PUBLIC_SUPABASE_ANON_KEY",
  "ADMIN_EMAILS",
];

const placeholderValues = new Set([
  "admin@example.com",
  "anon-key",
  "your-anon-key",
  "your-project-url",
]);

function value(name) {
  return process.env[name]?.trim() ?? "";
}

function isPlaceholder(candidate) {
  const normalized = candidate.toLowerCase();
  return (
    placeholderValues.has(normalized) ||
    normalized.includes("your-") ||
    normalized.includes("<") ||
    normalized.includes(">")
  );
}

function isLikelySupabaseUrl(candidate) {
  try {
    const url = new URL(candidate);
    return url.protocol === "https:" && url.hostname.endsWith(".supabase.co");
  } catch {
    return false;
  }
}

const missing = requiredForSupabase.filter((name) => !value(name));
const warnings = [];

const supabaseUrl = value("NEXT_PUBLIC_SUPABASE_URL");
const supabaseAnonKey = value("NEXT_PUBLIC_SUPABASE_ANON_KEY");
const adminEmails = value("ADMIN_EMAILS")
  .split(",")
  .map((email) => email.trim().toLowerCase())
  .filter(Boolean);

if (supabaseUrl && !isLikelySupabaseUrl(supabaseUrl)) {
  warnings.push("NEXT_PUBLIC_SUPABASE_URL should be an https://*.supabase.co URL.");
}

if (supabaseUrl && isPlaceholder(supabaseUrl)) {
  warnings.push("NEXT_PUBLIC_SUPABASE_URL still looks like a placeholder.");
}

if (supabaseAnonKey && isPlaceholder(supabaseAnonKey)) {
  warnings.push("NEXT_PUBLIC_SUPABASE_ANON_KEY still looks like a placeholder.");
}

if (adminEmails.some(isPlaceholder)) {
  warnings.push("ADMIN_EMAILS still contains an example address.");
}

const mode = supabaseUrl && supabaseAnonKey ? "supabase" : "local";

console.log(`Environment mode: ${mode}`);

if (missing.length > 0) {
  console.log(`Missing for production Supabase mode: ${missing.join(", ")}`);
}

if (warnings.length > 0) {
  console.log("Warnings:");
  warnings.forEach((warning) => console.log(`- ${warning}`));
}

if (mode === "local") {
  console.log("Local fallback is expected until Supabase credentials are provided.");
  process.exit(0);
}

if (missing.length > 0 || warnings.length > 0) {
  process.exit(1);
}

console.log("Supabase/Vercel environment shape looks ready.");
