import { afterEach, describe, expect, it } from "vitest";
import {
  getAdminEmails,
  getSupabaseEnvironmentStatus,
  hasSupabaseConfig,
  isAllowedAdminEmail,
} from "./config";

describe("Supabase admin config", () => {
  const originalAdminEmails = process.env.ADMIN_EMAILS;
  const originalSupabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const originalSupabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  afterEach(() => {
    process.env.ADMIN_EMAILS = originalAdminEmails;
    process.env.NEXT_PUBLIC_SUPABASE_URL = originalSupabaseUrl;
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = originalSupabaseAnonKey;
  });

  it("normalizes the configured admin allowlist", () => {
    process.env.ADMIN_EMAILS = " Admin@Example.com, segundo@example.com ";

    expect(getAdminEmails()).toEqual(["admin@example.com", "segundo@example.com"]);
  });

  it("requires the user email to be listed explicitly", () => {
    process.env.ADMIN_EMAILS = "admin@example.com";

    expect(isAllowedAdminEmail("Admin@Example.com")).toBe(true);
    expect(isAllowedAdminEmail("visitante@example.com")).toBe(false);
  });

  it("does not allow admin access when the allowlist is empty", () => {
    process.env.ADMIN_EMAILS = "";

    expect(isAllowedAdminEmail("admin@example.com")).toBe(false);
    expect(isAllowedAdminEmail(null)).toBe(false);
  });

  it("reports local mode when Supabase URL and anon key are missing", () => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = "";
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "";
    process.env.ADMIN_EMAILS = "";

    expect(getSupabaseEnvironmentStatus()).toEqual({
      mode: "local",
      isSupabaseConfigured: false,
      isAdminAllowlistConfigured: false,
      missing: [
        "NEXT_PUBLIC_SUPABASE_URL",
        "NEXT_PUBLIC_SUPABASE_ANON_KEY",
        "ADMIN_EMAILS",
      ],
      warnings: [],
    });
    expect(hasSupabaseConfig()).toBe(false);
  });

  it("reports Supabase mode while flagging missing admin allowlist", () => {
    process.env.NEXT_PUBLIC_SUPABASE_URL =
      "https://example-project.supabase.co";
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "ey-example-anon-key";
    process.env.ADMIN_EMAILS = "";

    expect(getSupabaseEnvironmentStatus()).toMatchObject({
      mode: "supabase",
      isSupabaseConfigured: true,
      isAdminAllowlistConfigured: false,
      missing: ["ADMIN_EMAILS"],
    });
    expect(hasSupabaseConfig()).toBe(true);
  });

  it("warns about placeholders and invalid Supabase URLs", () => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = "http://localhost:54321";
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "your-anon-key";
    process.env.ADMIN_EMAILS = "admin@example.com";

    expect(getSupabaseEnvironmentStatus().warnings).toEqual([
      "NEXT_PUBLIC_SUPABASE_URL deve ser uma URL https://*.supabase.co.",
      "NEXT_PUBLIC_SUPABASE_ANON_KEY ainda parece um placeholder.",
      "ADMIN_EMAILS ainda contém e-mail de exemplo.",
    ]);
  });
});
