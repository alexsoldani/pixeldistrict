import { describe, expect, it } from "vitest";
import {
  createAppAdminsSql,
  findInvalidAdminEmails,
  normalizeAdminEmails,
} from "./supabase-admin-sql.mjs";

describe("Supabase app_admins SQL generator", () => {
  it("normalizes and deduplicates admin emails", () => {
    expect(
      normalizeAdminEmails(" Admin@Example.com, segundo@example.com,admin@example.com "),
    ).toEqual(["admin@example.com", "segundo@example.com"]);
  });

  it("generates idempotent app_admins insert SQL", () => {
    expect(createAppAdminsSql(["Admin@Example.com", "segundo@example.com"]))
      .toMatchInlineSnapshot(`
        "-- Generated from ADMIN_EMAILS. Run after supabase/schema.sql.
        -- Keep this list synchronized with the Vercel ADMIN_EMAILS variable.
        insert into public.app_admins (email)
        values
          ('admin@example.com'),
          ('segundo@example.com')
        on conflict (email) do nothing;"
      `);
  });

  it("rejects invalid admin email input", () => {
    expect(findInvalidAdminEmails("valid@example.com,not-an-email")).toEqual([
      "not-an-email",
    ]);

    expect(() => createAppAdminsSql("not-an-email")).toThrow(
      "Invalid admin email(s): not-an-email",
    );
  });

  it("requires at least one admin email", () => {
    expect(() => createAppAdminsSql("")).toThrow(
      "ADMIN_EMAILS is empty. Add at least one admin email first.",
    );
  });
});
