import nextEnv from "@next/env";
import { pathToFileURL } from "node:url";

const emailPattern = /^[^\s@']+@[^\s@']+\.[^\s@']+$/;

export function normalizeAdminEmails(rawEmails) {
  const emailList = Array.isArray(rawEmails)
    ? rawEmails
    : String(rawEmails ?? "").split(",");

  return [...new Set(
    emailList
      .map((email) => String(email).trim().toLowerCase())
      .filter(Boolean),
  )];
}

export function findInvalidAdminEmails(emails) {
  return normalizeAdminEmails(emails).filter((email) => !emailPattern.test(email));
}

export function createAppAdminsSql(rawEmails) {
  const emails = normalizeAdminEmails(rawEmails);
  const invalidEmails = findInvalidAdminEmails(emails);

  if (emails.length === 0) {
    throw new Error("ADMIN_EMAILS is empty. Add at least one admin email first.");
  }

  if (invalidEmails.length > 0) {
    throw new Error(`Invalid admin email(s): ${invalidEmails.join(", ")}`);
  }

  const values = emails.map((email) => `  ('${email}')`).join(",\n");

  return [
    "-- Generated from ADMIN_EMAILS. Run after supabase/schema.sql.",
    "-- Keep this list synchronized with the Vercel ADMIN_EMAILS variable.",
    "insert into public.app_admins (email)",
    "values",
    values,
    "on conflict (email) do nothing;",
  ].join("\n");
}

function runCli() {
  nextEnv.loadEnvConfig(process.cwd());

  const cliEmails = process.argv.slice(2);
  const emailSource =
    cliEmails.length > 0 ? cliEmails : process.env.ADMIN_EMAILS ?? "";

  try {
    console.log(createAppAdminsSql(emailSource));
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    process.exit(1);
  }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  runCli();
}
