"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";

export function LoginPanel() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Entrando...");

    void fetch("/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    })
      .then(async (response) => {
        if (!response.ok) {
          const payload = (await response.json()) as { error?: string };
          throw new Error(payload.error ?? "Não foi possível entrar.");
        }

        window.location.href = "/admin";
      })
      .catch((error: Error) => {
        setMessage(error.message);
      });
  }

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-[#020b18] px-5 py-8 text-ink-light">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[url('/district/hero-distrito-desktop.webp')] bg-cover bg-center opacity-55"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#020b18]/70 via-[#020b18]/82 to-[#020b18]"
      />
      <section className="relative w-full max-w-md border-2 border-[#21466f] bg-[#071d35]/92 p-6 shadow-[10px_10px_0_rgb(0_0_0/0.35)]">
        <p className="font-display text-[0.68rem] uppercase text-accent-green">
          Painel do pastor
        </p>
        <h1 className="mt-3 font-display text-3xl leading-tight">
          Distrito de Itatiaia
        </h1>
        <p className="mt-4 text-sm leading-6 text-ink-muted">
          Entrada reservada para acompanhamento missionário, metas ARJ e
          preparação de relatórios pastorais.
        </p>
        <div className="mt-5 border border-[#21466f] bg-[#04162b] p-3">
          <p className="font-display text-[0.58rem] uppercase text-amber-300">
            Apresentação executiva
          </p>
          <p className="mt-2 text-xs leading-5 text-ink-muted">
            A visão pública permanece navegável; a área interna exige ambiente
            Supabase configurado.
          </p>
        </div>

        <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
          <label className="grid gap-2 text-sm font-semibold text-ink-muted">
            E-mail
            <input
              required
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="min-h-12 border-2 border-dashboard-border bg-dashboard-bg px-3 text-ink-light outline-none focus:border-accent-lime"
            />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-ink-muted">
            Senha
            <input
              required
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="min-h-12 border-2 border-dashboard-border bg-dashboard-bg px-3 text-ink-light outline-none focus:border-accent-lime"
            />
          </label>
          <button
            type="submit"
            className="min-h-12 border-2 border-accent-orange bg-accent-orange px-5 font-display text-[0.68rem] text-dashboard-bg hover:bg-accent-lime focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-lime"
          >
            Acessar painel
          </button>
        </form>

        {message ? (
          <p className="mt-4 text-sm font-semibold text-accent-orange">
            {message}
          </p>
        ) : null}

        <Link
          href="/"
          className="mt-6 inline-flex text-sm font-semibold text-accent-green hover:text-accent-lime"
        >
          Voltar para a apresentação
        </Link>
      </section>
    </main>
  );
}
