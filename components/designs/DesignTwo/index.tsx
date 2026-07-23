"use client";

import { Phone, BarChart3, ShieldCheck } from "lucide-react";
import { Logo } from "@/components/shared/Logo";
import { ApplyForm } from "@/components/shared/ApplyForm";
import { FadeIn } from "@/components/shared/FadeIn";
import { PillarIcon } from "@/components/shared/PillarIcon";
import { FormattedText } from "@/components/shared/FormattedText";
import { content } from "@/lib/content";

/** Design 2 — The Modern Institution: crisp sans, navy grid, dashboard cards */
export function DesignTwo() {
  return (
    <div
      className="min-h-screen bg-white text-navy"
      style={{ fontFamily: "var(--font-manrope), system-ui, sans-serif" }}
    >
      <header className="sticky top-10 z-50 border-b border-navy/10 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a href="#top" className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold">
            <Logo variant="dark" size="sm" />
          </a>
          <nav className="hidden items-center gap-5 text-sm font-medium text-navy/70 lg:flex" aria-label="Primary">
            {content.nav.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a
              href={`tel:${content.brand.phone}`}
              className="hidden items-center gap-1.5 rounded-md border border-navy/15 px-3 py-1.5 text-xs font-bold sm:inline-flex"
            >
              <Phone className="size-3.5 text-gold" aria-hidden />
              {content.brand.phone}
            </a>
            <a
              href="#apply"
              className="inline-flex h-10 items-center rounded-md bg-gold px-4 text-sm font-bold text-navy shadow-sm transition hover:bg-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
            >
              {content.nav.cta}
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero — structured split */}
        <section className="bg-navy text-ivory">
          <div className="mx-auto grid max-w-6xl lg:grid-cols-12">
            <div className="px-4 py-16 sm:px-6 lg:col-span-7 lg:py-24">
              <FadeIn>
                <span className="inline-flex items-center gap-2 rounded-full bg-navy-light px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold">
                  <BarChart3 className="size-3.5" aria-hidden />
                  {content.brand.system}
                </span>
                <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
                  <span className="block text-gold-light">
                    {content.hero.hookLine1}
                  </span>
                  <span className="mt-2 block">
                    {content.hero.hookLine2}
                  </span>
                </h1>
                <p className="mt-6 max-w-lg text-lg text-ivory/80">
                  {content.hero.reassurance}
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href="#apply"
                    className="inline-flex h-12 items-center rounded-md bg-gold px-7 text-sm font-bold text-navy hover:bg-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light"
                  >
                    {content.hero.cta}
                  </a>
                  <a
                    href="#framework"
                    className="inline-flex h-12 items-center rounded-md border border-ivory/30 px-7 text-sm font-semibold text-ivory hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    See the framework
                  </a>
                </div>
              </FadeIn>
            </div>
            {/* TODO: swap media — institutional dashboard visual */}
            <div
              className="relative min-h-[280px] lg:col-span-5"
              aria-label={content.hero.mediaAlt}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-navy-light via-[#243a6e] to-laurel" />
              <div className="relative grid h-full place-content-center gap-3 p-8">
                {[
                  { label: "Assignments tracked", value: "100%" },
                  { label: "Weekly check-ins", value: "On schedule" },
                  { label: "Parent stress", value: "↓ Managed" },
                ].map((stat, i) => (
                  <FadeIn key={stat.label} delay={0.1 * i}>
                    <div className="rounded-lg border border-white/15 bg-white/10 px-5 py-3 backdrop-blur">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-gold-light">
                        {stat.label}
                      </p>
                      <p className="text-xl font-bold">{stat.value}</p>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </div>
          </div>
        </section>

        <div className="bg-gold px-4 py-3 text-center text-sm font-bold text-navy">
          {content.urgency.banner}
        </div>

        {/* Pillars — grid cards */}
        <section id="pillars" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <FadeIn>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              {content.pillars.title}
            </h2>
            <p className="mt-2 text-navy/60">{content.pillars.subtitle}</p>
          </FadeIn>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {content.pillars.items.map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.05} as="li">
                <article className="h-full rounded-xl border border-navy/10 bg-ivory p-6 transition hover:border-gold/50 hover:shadow-md">
                  <span className="flex size-11 items-center justify-center rounded-lg bg-navy text-gold">
                    <PillarIcon name={item.icon} />
                  </span>
                  <h3 className="mt-4 text-lg font-bold">{item.title}</h3>
                  <FormattedText className="mt-2 text-sm leading-relaxed text-navy/65">
                    {item.description}
                  </FormattedText>
                </article>
              </FadeIn>
            ))}
          </ul>
        </section>

        {/* Ideal student */}
        <section id="ideal-student" className="bg-navy text-ivory">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <FadeIn>
              <h2 className="text-3xl font-extrabold sm:text-4xl">
                {content.idealStudent.title}
              </h2>
              <p className="mt-2 text-ivory/70">{content.idealStudent.intro}</p>
            </FadeIn>
            <ul className="mt-10 grid gap-3 sm:grid-cols-2">
              {content.idealStudent.bullets.map((b, i) => (
                <FadeIn key={b} delay={i * 0.04} as="li">
                  <div className="flex gap-3 rounded-lg border border-white/10 bg-navy-light/50 p-4 text-sm leading-relaxed">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-gold text-[10px] font-bold text-navy">
                      {i + 1}
                    </span>
                    {b}
                  </div>
                </FadeIn>
              ))}
            </ul>
          </div>
        </section>

        {/* Framework — dashboard cards */}
        <section id="framework" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <FadeIn>
            <h2 className="text-3xl font-extrabold sm:text-4xl">
              {content.framework.title}
            </h2>
            <p className="mt-2 text-navy/60">{content.framework.subtitle}</p>
          </FadeIn>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {content.framework.deliverables.map((d, i) => (
              <FadeIn key={d.title} delay={i * 0.08}>
                <article className="overflow-hidden rounded-xl border border-navy/10 bg-white shadow-sm">
                  <div className="flex items-center justify-between bg-navy px-5 py-3 text-ivory">
                    <h3 className="font-bold">{d.title}</h3>
                    <span className="rounded bg-gold px-2 py-0.5 text-[10px] font-bold uppercase text-navy">
                      {d.cadence}
                    </span>
                  </div>
                  <div className="space-y-3 p-5">
                    <p className="text-sm leading-relaxed text-navy/70">
                      {d.description}
                    </p>
                    <div className="h-2 overflow-hidden rounded-full bg-ivory-dark">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-gold to-laurel"
                        style={{ width: `${70 + i * 12}%` }}
                        aria-hidden
                      />
                    </div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-navy/40">
                      Accountability metric
                    </p>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* Guarantee */}
        <section id="guarantee" className="bg-ivory px-4 py-20 sm:px-6">
          <FadeIn className="mx-auto max-w-3xl rounded-2xl border-2 border-navy bg-white p-8 shadow-lg sm:p-12">
            <div className="flex items-start gap-4">
              <ShieldCheck className="size-12 shrink-0 text-gold" aria-hidden />
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
                  {content.guarantee.sealText}
                </p>
                <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
                  {content.guarantee.title}
                </h2>
                <p className="mt-4 text-navy/75 leading-relaxed">
                  {content.guarantee.body}
                </p>
                <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                  {content.guarantee.expectations.map((e) => (
                    <li
                      key={e}
                      className="rounded-md bg-ivory px-3 py-2 text-xs font-medium text-navy/80"
                    >
                      {e}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </FadeIn>
        </section>

        <div className="bg-navy px-4 py-8 text-center">
          <p className="text-xl font-bold text-gold sm:text-2xl">
            {content.urgency.tagline}
          </p>
        </div>

        <section id="apply" className="mx-auto max-w-2xl px-4 py-20 sm:px-6">
          <FadeIn className="text-center">
            <h2 className="text-3xl font-extrabold sm:text-4xl">
              {content.apply.title}
            </h2>
            <p className="mt-2 text-navy/60">{content.apply.subtitle}</p>
          </FadeIn>
          <FadeIn delay={0.1} className="mt-8">
            <ApplyForm variant="minimal" />
          </FadeIn>
        </section>
      </main>

      <footer className="bg-navy text-ivory">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 px-4 py-12 sm:flex-row sm:items-center sm:px-6">
          <div>
            <Logo variant="light" size="sm" />
            <p className="mt-3 text-sm text-ivory/60">{content.brand.address}</p>
            <p className="mt-1 text-sm font-bold text-gold">{content.brand.phone}</p>
            <p className="text-sm text-ivory/60">{content.brand.email}</p>
          </div>
          <a
            href="#apply"
            className="inline-flex h-12 items-center justify-center rounded-md bg-gold px-8 text-sm font-bold text-navy hover:bg-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            {content.footer.ctaLabel}
          </a>
        </div>
        <div className="border-t border-white/10 py-4 text-center text-xs text-ivory/40">
          {content.footer.copyright}
        </div>
      </footer>
    </div>
  );
}
