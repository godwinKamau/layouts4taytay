"use client";

import { Phone, Activity, CheckCircle2 } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Logo } from "@/components/shared/Logo";
import { ApplyForm } from "@/components/shared/ApplyForm";
import { FadeIn } from "@/components/shared/FadeIn";
import { PillarIcon } from "@/components/shared/PillarIcon";
import { FormattedText } from "@/components/shared/FormattedText";
import { content } from "@/lib/content";

/** Design 5 — The Data-Driven Coach: systems-forward, timeline, progress visuals */
export function DesignFive() {
  const reduce = useReducedMotion();

  return (
    <div
      className="min-h-screen bg-[#0c1528] text-ivory"
      style={{ fontFamily: "var(--font-manrope), system-ui, sans-serif" }}
    >
      <header className="sticky top-10 z-50 border-b border-white/10 bg-[#0c1528]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a href="#top" className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold">
            <Logo variant="light" size="sm" />
          </a>
          <nav
            className="hidden items-center gap-5 text-xs font-semibold uppercase tracking-wider text-ivory/60 lg:flex"
            aria-label="Primary"
          >
            {content.nav.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a
              href={`tel:${content.brand.phone}`}
              className="hidden items-center gap-1.5 font-mono text-xs text-gold sm:inline-flex"
              style={{ fontFamily: "var(--font-jetbrains), monospace" }}
            >
              <Phone className="size-3.5" aria-hidden />
              {content.brand.phone}
            </a>
            <a
              href="#apply"
              className="inline-flex h-10 items-center rounded-md bg-gold px-4 text-sm font-bold text-navy transition hover:bg-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              {content.nav.cta}
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Massive typographic hook */}
        <section className="relative overflow-hidden border-b border-white/10">
          {/* TODO: swap media — systems / data overlay background */}
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(#c9a227 1px, transparent 1px), linear-gradient(90deg, #c9a227 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
            aria-hidden
          />
          <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
            <FadeIn>
              <p
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-laurel-light"
                style={{ fontFamily: "var(--font-jetbrains), monospace" }}
              >
                <Activity className="size-3.5" aria-hidden />
                SYSTEM_STATUS: ACTIVE · {content.brand.system}
              </p>
              <h1 className="mt-6 text-[clamp(2.5rem,8vw,5.5rem)] font-black leading-[0.95] tracking-tighter">
                <span className="block text-ivory/40">
                  {content.hero.hookLine1}
                </span>
                <span className="mt-2 block text-gold">
                  {content.hero.hookLine2}
                </span>
              </h1>
              <p className="mt-8 max-w-2xl text-lg text-ivory/70">
                {content.hero.reassurance}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#apply"
                  className="inline-flex h-12 items-center rounded-md bg-gold px-8 text-sm font-bold text-navy hover:bg-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  {content.hero.cta}
                </a>
                <span
                  className="font-mono text-xs text-ivory/40"
                  style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                  aria-label={content.hero.mediaAlt}
                >
                  {"// lead_gen.priority = HIGH"}
                </span>
              </div>
            </FadeIn>

            {/* Progress dramatization */}
            <FadeIn delay={0.15} className="mt-16 grid gap-4 sm:grid-cols-3">
              {[
                { label: "Deadline coverage", value: 94 },
                { label: "Study-log completion", value: 88 },
                { label: "Parent calm index", value: 97 },
              ].map((m) => (
                <div
                  key={m.label}
                  className="rounded-lg border border-white/10 bg-white/5 p-4"
                >
                  <div className="flex items-baseline justify-between">
                    <p className="text-xs uppercase tracking-wider text-ivory/50">
                      {m.label}
                    </p>
                    <p
                      className="font-mono text-lg font-bold text-gold"
                      style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                    >
                      {m.value}%
                    </p>
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-laurel to-gold"
                      initial={reduce ? false : { width: 0 }}
                      whileInView={reduce ? undefined : { width: `${m.value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.1, ease: "easeOut" }}
                    />
                  </div>
                </div>
              ))}
            </FadeIn>
          </div>
        </section>

        <div className="bg-gold px-4 py-3 text-center font-mono text-xs font-bold uppercase tracking-wider text-navy sm:text-sm"
          style={{ fontFamily: "var(--font-jetbrains), monospace" }}
        >
          ⚠ {content.urgency.banner}
        </div>

        {/* Pillars */}
        <section id="pillars" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <FadeIn>
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
              {content.pillars.title}
            </h2>
            <p
              className="mt-2 font-mono text-xs text-gold"
              style={{ fontFamily: "var(--font-jetbrains), monospace" }}
            >
              {content.pillars.subtitle}
            </p>
          </FadeIn>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {content.pillars.items.map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.05} as="li">
                <article className="flex h-full flex-col rounded-lg border border-white/10 bg-[#142038] p-4">
                  <span
                    className="font-mono text-[10px] text-gold/70"
                    style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                  >
                    0{i + 1}
                  </span>
                  <span className="mt-3 text-gold">
                    <PillarIcon name={item.icon} />
                  </span>
                  <h3 className="mt-3 text-sm font-bold leading-snug">
                    {item.title}
                  </h3>
                  <FormattedText className="mt-2 flex-1 text-xs leading-relaxed text-ivory/55">
                    {item.description}
                  </FormattedText>
                </article>
              </FadeIn>
            ))}
          </ul>
        </section>

        {/* Ideal student */}
        <section id="ideal-student" className="border-y border-white/10 bg-[#101c34]">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <FadeIn>
              <h2 className="text-3xl font-black sm:text-4xl">
                {content.idealStudent.title}
              </h2>
              <p className="mt-2 text-ivory/60">{content.idealStudent.intro}</p>
            </FadeIn>
            <ul className="mt-10 grid gap-2 sm:grid-cols-2">
              {content.idealStudent.bullets.map((b, i) => (
                <FadeIn key={b} delay={i * 0.03} as="li">
                  <div className="flex gap-3 rounded-md border border-white/8 bg-white/[0.03] px-4 py-3 text-sm text-ivory/75">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-laurel-light" aria-hidden />
                    {b}
                  </div>
                </FadeIn>
              ))}
            </ul>
          </div>
        </section>

        {/* Framework — vertical timeline / stepper */}
        <section id="framework" className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
          <FadeIn>
            <h2 className="text-3xl font-black sm:text-4xl">
              {content.framework.title}
            </h2>
            <p className="mt-2 text-ivory/55">{content.framework.subtitle}</p>
          </FadeIn>
          <ol className="relative mt-12 space-y-0">
            <div
              className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-gold via-laurel to-gold/30"
              aria-hidden
            />
            {content.framework.deliverables.map((d, i) => (
              <FadeIn key={d.title} delay={i * 0.1} as="li">
                <div className="relative flex gap-6 pb-12 last:pb-0">
                  <div className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-gold bg-[#0c1528] font-mono text-sm font-bold text-gold"
                    style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                  >
                    {i + 1}
                  </div>
                  <div className="flex-1 rounded-lg border border-white/10 bg-[#142038] p-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-bold">{d.title}</h3>
                      <span
                        className="rounded bg-laurel/20 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-laurel-light"
                        style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                      >
                        {d.cadence}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-ivory/60">
                      {d.description}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </ol>
        </section>

        {/* Guarantee */}
        <section id="guarantee" className="px-4 py-16 sm:px-6">
          <FadeIn className="mx-auto max-w-3xl rounded-xl border-2 border-gold/40 bg-[#142038] p-8 sm:p-12">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <p
                className="font-mono text-[10px] font-bold uppercase tracking-[0.3em] text-gold"
                style={{ fontFamily: "var(--font-jetbrains), monospace" }}
              >
                {content.guarantee.sealText}
              </p>
              <span
                className="font-mono text-[10px] text-laurel-light"
                style={{ fontFamily: "var(--font-jetbrains), monospace" }}
              >
                COMMITMENT.lock = true
              </span>
            </div>
            <h2 className="mt-4 text-2xl font-black sm:text-3xl">
              {content.guarantee.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ivory/70">
              {content.guarantee.body}
            </p>
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {content.guarantee.expectations.map((e) => (
                <li
                  key={e}
                  className="flex gap-2 rounded-md bg-white/5 px-3 py-2 text-xs text-ivory/65"
                >
                  <CheckCircle2 className="size-3.5 shrink-0 text-gold" aria-hidden />
                  {e}
                </li>
              ))}
            </ul>
          </FadeIn>
        </section>

        <div className="border-y border-white/10 px-4 py-10 text-center">
          <p className="text-xl font-black tracking-tight text-gold sm:text-3xl">
            {content.urgency.tagline}
          </p>
        </div>

        <section id="apply" className="mx-auto max-w-2xl px-4 py-20 sm:px-6">
          <FadeIn className="text-center">
            <h2 className="text-3xl font-black sm:text-4xl">
              {content.apply.title}
            </h2>
            <p className="mt-2 text-ivory/55">{content.apply.subtitle}</p>
          </FadeIn>
          <FadeIn delay={0.1} className="mt-8">
            <ApplyForm variant="dark" />
          </FadeIn>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#080e1a]">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <Logo variant="light" size="sm" />
            <p className="mt-3 text-sm text-ivory/45">{content.brand.address}</p>
            <p
              className="mt-1 font-mono text-sm font-bold text-gold"
              style={{ fontFamily: "var(--font-jetbrains), monospace" }}
            >
              {content.brand.phone}
            </p>
            <p className="text-sm text-ivory/45">{content.brand.email}</p>
          </div>
          <a
            href="#apply"
            className="inline-flex h-12 items-center justify-center rounded-md bg-gold px-8 text-sm font-bold text-navy hover:bg-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            {content.footer.ctaLabel}
          </a>
        </div>
        <div className="border-t border-white/5 py-4 text-center font-mono text-[10px] text-ivory/30"
          style={{ fontFamily: "var(--font-jetbrains), monospace" }}
        >
          {content.footer.copyright}
        </div>
      </footer>
    </div>
  );
}
