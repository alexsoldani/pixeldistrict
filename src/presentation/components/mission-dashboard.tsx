"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { useScrollReveal } from "@/presentation/hooks/use-scroll-reveal";
import { useCountUp } from "@/presentation/hooks/use-count-up";
import {
  arjGoals,
  baptismTenure,
  churches,
  demographicBuckets,
  districtHero,
  districtMetrics,
  executiveSignals,
  financialSnapshots,
  memberClassifications,
  monthlyChecklistItems,
  smartActions,
  swotQuadrants,
} from "@/infrastructure/static-mission-dashboard";

const toneClasses = {
  blue: "border-sky-400/45 text-sky-300",
  cyan: "border-cyan-300/45 text-cyan-300",
  gray: "border-slate-400/45 text-slate-300",
  green: "border-emerald-300/45 text-emerald-300",
  orange: "border-amber-300/45 text-amber-300",
  purple: "border-fuchsia-300/45 text-fuchsia-300",
  red: "border-rose-300/45 text-rose-300",
};

const barClasses = {
  cyan: "bg-cyan-300",
  green: "bg-emerald-300",
  orange: "bg-amber-300",
  purple: "bg-fuchsia-300",
  red: "bg-rose-300",
};

const statusLabels = {
  critico: "Crítico",
  "em-andamento": "Em andamento",
  planejado: "Planejado",
};

function SectionCard({
  children,
  className = "",
  id,
}: Readonly<{
  children: ReactNode;
  className?: string;
  id?: string;
}>) {
  return (
    <section
      id={id}
      className={`border border-[#21466f] bg-[#071d35]/88 p-4 shadow-[0_12px_0_rgb(0_0_0/0.18)] ${className}`}
    >
      {children}
    </section>
  );
}

function SectionTitle({
  icon,
  title,
}: Readonly<{
  icon: string;
  title: string;
}>) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <span className="grid size-8 place-items-center border border-[#2d5d8d] bg-[#08233f] text-lg">
        {icon}
      </span>
      <h2 className="font-display text-[0.75rem] uppercase tracking-[0.08em] text-slate-100">
        {title}
      </h2>
    </div>
  );
}

export function MissionDashboard() {
  const metricReveal = useScrollReveal();
  const sectionReveal = useScrollReveal();

  return (
    <main className="min-h-screen overflow-hidden bg-[#020b18] text-slate-100 scanline-overlay">
      <nav className="sticky top-0 z-40 border-b border-[#17365b] bg-[#041224]/95 px-4 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1536px] flex-wrap items-center justify-between gap-3 py-3 md:flex-nowrap md:gap-4">
          <div className="flex items-center gap-3 border border-[#1d436d] bg-[#071b32] px-3 py-2">
            <span className="grid size-9 place-items-center text-2xl text-amber-300">
              ⛪
            </span>
            <div>
              <p className="font-display text-[0.68rem] uppercase text-amber-300">
                IASD
              </p>
              <p className="font-display text-[0.78rem] text-white">Itatiaia</p>
            </div>
          </div>

          <div className="hidden items-center gap-8 text-sm font-semibold text-slate-300 md:flex">
            <a className="nav-scan text-amber-300" href="#inicio">
              Início
            </a>
            <a className="nav-scan" href="#diagnostico">Diagnóstico</a>
            <a className="nav-scan" href="#metas">Metas</a>
            <a className="nav-scan" href="#smart">Plano SMART</a>
            <a className="nav-scan" href="#fofa">Relatórios</a>
          </div>

          <div className="order-3 grid w-full grid-cols-4 gap-2 border-t border-[#17365b] pt-3 text-center text-[0.68rem] font-semibold text-slate-300 md:hidden">
            <a className="shrink-0 text-amber-300" href="#inicio">
              Início
            </a>
            <a className="shrink-0" href="#diagnostico">
              Diag.
            </a>
            <a className="shrink-0" href="#metas">
              Metas
            </a>
            <a className="shrink-0" href="#smart">
              SMART
            </a>
          </div>

          <Link
            href="/login"
            className="flex items-center gap-3 border border-[#1d436d] bg-[#071b32] px-3 py-2 transition-colors hover:border-amber-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300 md:order-none"
            aria-label="Entrar no painel do pastor"
          >
            <span className="grid size-9 place-items-center border border-[#2d5d8d] bg-[#0f2744] text-xl">
              👨🏾‍💼
            </span>
            <span className="font-display text-[0.62rem] uppercase text-amber-300 sm:hidden">
              Entrar
            </span>
            <div className="hidden min-w-48 sm:block">
              <p className="text-sm font-semibold text-white">
                {districtHero.pastor}
              </p>
              <div className="mt-1 h-1.5 bg-[#17365b]">
                <div className="h-full w-2/3 bg-emerald-300" />
              </div>
            </div>
          </Link>
        </div>
      </nav>

      <section id="inicio" className="relative border-b border-[#17365b]">
        <div className="absolute inset-0">
          <Image
            src={districtHero.mobileImageSrc}
            alt={districtHero.imageAlt}
            fill
            priority
            sizes="(max-width: 639px) 100vw, 0vw"
            className="object-cover object-center sm:hidden"
          />
          <Image
            src={districtHero.desktopImageSrc}
            alt=""
            fill
            priority
            sizes="(min-width: 640px) 100vw, 0vw"
            className="hidden object-cover object-center sm:block"
          />
          <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
            {[
              { left: "10%", delay: "0s", size: "2px", color: "#FF8A00" },
              { left: "25%", delay: "3s", size: "3px", color: "#00F5A0" },
              { left: "45%", delay: "6s", size: "2px", color: "#C6FF00" },
              { left: "60%", delay: "2s", size: "2px", color: "#FF8A00" },
              { left: "75%", delay: "5s", size: "3px", color: "#00F5A0" },
              { left: "88%", delay: "8s", size: "2px", color: "#C6FF00" },
            ].map((particle, i) => (
              <div
                key={i}
                className="particle"
                style={{
                  left: particle.left,
                  bottom: "0",
                  width: particle.size,
                  height: particle.size,
                  backgroundColor: particle.color,
                  animationDelay: particle.delay,
                }}
              />
            ))}
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-[#031125]/15 via-[#031125]/20 to-[#020b18]" />
        </div>

        <div className="relative mx-auto flex min-h-[520px] max-w-[1536px] flex-col justify-between px-4 pb-5 pt-16 sm:px-8 lg:min-h-[590px]">
          <div className="mx-auto w-full max-w-7xl text-center">
            <h1 className="mx-auto max-w-[20rem] break-words font-display text-[1.45rem] leading-tight text-[#f7ead8] drop-shadow-[5px_5px_0_rgb(21_37_63/0.9)] sm:max-w-none sm:text-5xl lg:text-6xl">
              <span className="block sm:inline">Distrito de</span>{" "}
              <span className="block sm:inline">Itatiaia</span>
            </h1>
            <p className="mx-auto mt-3 max-w-[20rem] font-display text-[0.68rem] uppercase leading-relaxed text-amber-300 sm:max-w-none sm:text-2xl">
              <span className="block sm:inline">Duque de Caxias</span>{" "}
              <span className="block sm:inline">- ARJ</span>
            </p>
            <p className="mx-auto mt-4 max-w-[20rem] text-sm font-semibold text-slate-200 sm:max-w-none sm:text-lg">
              {districtHero.tagline}
            </p>

            <div ref={metricReveal.ref as React.RefObject<HTMLDivElement>} className="mission-metrics-grid mx-auto mt-6 grid w-full max-w-3xl gap-3">
              {districtMetrics.map((metric) => (
                <div
                  key={metric.id}
                  className={`min-w-0 border bg-[#071b32]/80 p-3 ${toneClasses[metric.tone]}`}
                >
                  <p className="font-display text-xl text-white pulse-metric">
                    {/^\d+$/.test(metric.value) ? (
                      <MetricValue end={parseInt(metric.value)} shouldStart={metricReveal.isRevealed} />
                    ) : (
                      metric.value
                    )}
                  </p>
                  <p className="mt-1 text-xs font-semibold uppercase">
                    {metric.label}
                  </p>
                  <p className="mt-1 text-[0.68rem] text-slate-300">
                    {metric.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid w-full gap-3 md:grid-cols-4">
            {churches.map((church) => (
              <article
                key={church.id}
                className={`pixel-lift flex items-center gap-3 border bg-[#06182f]/92 p-3 ${toneClasses[church.accent]}`}
              >
                <div className="relative size-16 shrink-0 overflow-hidden border border-current bg-[#031125]">
                  <Image
                    src={church.cardImageSrc}
                    alt={church.imageAlt}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="font-display text-[0.68rem] uppercase text-white">
                    {church.name}
                  </h2>
                  <p className="mt-1 text-xs text-slate-300">
                    {church.subtitle}
                  </p>
                  <p className="mt-1 text-[0.68rem] font-semibold uppercase">
                    {church.role}
                  </p>
                </div>
                <span aria-hidden="true" className="text-xl">
                  →
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div ref={sectionReveal.ref as React.RefObject<HTMLDivElement>} className="mx-auto grid max-w-[1536px] gap-4 px-4 py-4 sm:px-8 lg:grid-cols-12">
        <section className="lg:col-span-12">
          <div className="grid gap-3 md:grid-cols-3">
            {executiveSignals.map((signal, index) => (
              <article
                key={signal.id}
                className={`border border-[#21466f] bg-[#071d35]/88 p-4 ${
                  sectionReveal.isRevealed ? "slide-up" : "opacity-0 translate-y-4"
                }`}
                style={{ animationDelay: `${index * 60}ms` }}
              >
                <p className="font-display text-[0.62rem] uppercase text-amber-300">
                  {signal.label}
                </p>
                <h2 className="mt-2 font-display text-base leading-relaxed text-white">
                  {signal.value}
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  {signal.detail}
                </p>
              </article>
            ))}
          </div>
        </section>

        <SectionCard className="lg:col-span-3" id="diagnostico">
          <SectionTitle icon="📊" title="Classificação GER" />
          <div className="space-y-3">
            {memberClassifications.map((item, index) => (
              <div key={item.id}>
                <div className="mb-1 flex items-center justify-between gap-3 text-sm">
                  <span className={toneClasses[item.tone]}>{item.label}</span>
                  <span className="font-display text-[0.68rem] text-white">
                    {item.value} · {item.percentage}
                  </span>
                </div>
                <div className="h-2 border border-[#17365b] bg-[#031125]">
                  <div
                    className={`h-full ${
                      item.tone === "gray"
                        ? "bg-slate-400"
                        : barClasses[
                            item.tone === "blue" ? "cyan" : item.tone
                          ]
                    } ${sectionReveal.isRevealed ? "bar-fill" : ""}`}
                    style={{
                      width: sectionReveal.isRevealed ? item.percentage : "0%",
                      animationDelay: `${index * 80}ms`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard className="lg:col-span-3">
          <SectionTitle icon="🧭" title="Prioridades Pastorais" />
          <div className="space-y-3">
            {monthlyChecklistItems.map((item) => (
              <div
                key={item.id}
                className="border border-[#17365b] bg-[#04162b] p-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-sm font-semibold text-white">
                    {item.title}
                  </h3>
                  <span className="shrink-0 text-[0.65rem] uppercase text-amber-300">
                    {statusLabels[item.status]}
                  </span>
                </div>
                <p className="mt-2 text-xs text-slate-400">{item.cadence}</p>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard className="lg:col-span-3" id="smart">
          <SectionTitle icon="🗓️" title="Plano SMART" />
          <div className="space-y-3">
            {smartActions.map((action) => (
              <article
                key={action.id}
                className="border border-[#17365b] bg-[#04162b] p-3"
              >
                <p className="font-display text-[0.62rem] uppercase text-emerald-300">
                  {action.area}
                </p>
                <h3 className="mt-2 text-sm font-semibold text-white">
                  {action.title}
                </h3>
                <p className="mt-2 text-xs text-slate-400">{action.timing}</p>
                <p className="mt-1 text-xs font-semibold text-amber-300">
                  {action.target}
                </p>
              </article>
            ))}
          </div>
        </SectionCard>

        <SectionCard className="lg:col-span-3" id="metas">
          <SectionTitle icon="🎯" title="Metas Missionárias" />
          <div className="space-y-3">
            {arjGoals.map((goal, index) => (
              <div key={goal.id} className="border border-[#17365b] bg-[#04162b] p-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      {goal.label}
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">
                      Base: {goal.baseline}
                    </p>
                  </div>
                  <span className={`font-display text-[0.62rem] ${toneClasses[goal.tone]}`}>
                    {goal.target}
                  </span>
                </div>
                <div className="mt-3 h-2 border border-[#17365b] bg-[#031125]">
                  <div
                    className={`h-full ${barClasses[goal.tone]} ${sectionReveal.isRevealed ? "bar-fill" : ""}`}
                    style={{
                      width: sectionReveal.isRevealed ? `${goal.progress}%` : "0%",
                      animationDelay: `${index * 80}ms`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard className="lg:col-span-4">
          <SectionTitle icon="👥" title="Perfil Demográfico" />
          <div className="grid gap-4 sm:grid-cols-2">
            <MetricBars title="Faixa Etária" data={demographicBuckets} />
            <MetricBars title="Tempo de Batismo" data={baptismTenure} />
          </div>
        </SectionCard>

        <SectionCard className="lg:col-span-4">
          <SectionTitle icon="💚" title="Fidelidade Financeira" />
          <div className="grid gap-3">
            {financialSnapshots.map((snapshot) => (
              <div
                key={snapshot.id}
                className="border border-[#17365b] bg-[#04162b] p-4"
              >
                <p className="text-sm font-semibold text-slate-300">
                  {snapshot.label}
                </p>
                <div className="mt-3 flex flex-wrap items-end gap-3">
                  <span className="text-sm text-slate-500 line-through">
                    {snapshot.previous}
                  </span>
                  <span className="font-display text-xl text-white">
                    {snapshot.current}
                  </span>
                  <span className="font-display text-[0.7rem] text-emerald-300">
                    ▲ {snapshot.growth}
                  </span>
                </div>
                <p className="mt-2 text-xs text-slate-400">{snapshot.note}</p>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard className="lg:col-span-4" id="fofa">
          <SectionTitle icon="🧩" title="FOFA Distrital" />
          <div className="grid gap-3 sm:grid-cols-2">
            {swotQuadrants.map((quadrant) => (
              <article
                key={quadrant.id}
                className={`border bg-[#04162b] p-3 ${toneClasses[quadrant.tone]}`}
              >
                <h3 className="font-display text-[0.62rem] uppercase text-white">
                  {quadrant.title}
                </h3>
                <ul className="mt-3 space-y-2 text-xs leading-5 text-slate-300">
                  {quadrant.items.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </SectionCard>
      </div>
    </main>
  );
}

function MetricValue({ end, shouldStart }: { end: number; shouldStart: boolean }) {
  const value = useCountUp(end, 800, shouldStart);
  return <>{value}</>;
}

function MetricBars({
  data,
  title,
}: Readonly<{
  data: { id: string; label: string; percentage: string; value: number }[];
  title: string;
}>) {
  return (
    <div>
      <h3 className="mb-3 font-display text-[0.65rem] uppercase text-amber-300">
        {title}
      </h3>
      <div className="space-y-3">
        {data.map((item) => (
          <div key={item.id}>
            <div className="mb-1 flex items-center justify-between gap-3 text-xs">
              <span className="text-slate-300">{item.label}</span>
              <span className="font-semibold text-white">
                {item.value} · {item.percentage}
              </span>
            </div>
            <div className="h-2 border border-[#17365b] bg-[#031125]">
              <div className="h-full bg-amber-300" style={{ width: item.percentage }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
