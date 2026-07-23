"use client";

import { Phone, Shield } from "lucide-react";
import { Logo } from "@/components/shared/Logo";
import { ApplyForm } from "@/components/shared/ApplyForm";
import { FadeIn } from "@/components/shared/FadeIn";
import { PillarIcon } from "@/components/shared/PillarIcon";
import { FormattedText } from "@/components/shared/FormattedText";
import { content } from "@/lib/content";
import { cn } from "@/lib/utils";

/** Design 1 — The Ivy Editorial: prep-school magazine feel */
export function DesignOne() {
  return (
    <div
      className="min-h-screen bg-ivory text-navy"
      style={{ fontFamily: "var(--font-source-serif), Georgia, serif" }}
    >
      {/* Sticky nav */}
      <header className="sticky top-10 z-50 border-b border-gold/40 bg-ivory/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a href="#top" className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold">
            <Logo variant="dark" size="sm" />
          </a>
          <nav className="hidden items-center gap-6 text-sm tracking-wide lg:flex" aria-label="Primary">
            {content.nav.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-navy/75 transition hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a
              href={`tel:${content.brand.phone}`}
              className="hidden items-center gap-1.5 text-sm font-semibold text-navy sm:inline-flex"
            >
              <Phone className="size-3.5 text-gold" aria-hidden />
              {content.brand.phone}
            </a>
            <a
              href="#apply"
              className="inline-flex h-10 items-center rounded-sm bg-navy px-4 text-sm font-semibold tracking-wide text-ivory transition hover:bg-navy-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              {content.nav.cta}
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-gold/30">
          {/* TODO: swap media — editorial hero background */}
          <div
            className="absolute inset-0 bg-[linear-gradient(135deg,#0f1f3d_0%,#1c3260_45%,#2d5a3d_100%)]"
            aria-hidden
          />
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 20%, #c9a22755 0%, transparent 40%), radial-gradient(circle at 80% 70%, #faf6ee22 0%, transparent 35%)",
            }}
            aria-hidden
          />
          <div className="relative mx-auto grid max-w-5xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:py-28">
            <FadeIn className="lg:col-span-8">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.28em] text-gold-light">
                {content.brand.city} · Est. {content.brand.established}
              </p>
              <div className="mt-6 h-px w-16 bg-gold" aria-hidden />
              <h1
                className="mt-6 font-serif text-4xl font-bold leading-[1.15] text-ivory sm:text-5xl lg:text-6xl"
                style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              >
                <span className="block italic text-gold-light">
                  {content.hero.hookLine1}
                </span>
                <span className="mt-2 block">
                  {content.hero.hookLine2}
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ivory/85">
                {content.hero.reassurance}
              </p>
              <a
                href="#apply"
                className="mt-8 inline-flex h-12 items-center border border-gold bg-gold px-8 font-sans text-sm font-bold uppercase tracking-[0.15em] text-navy transition hover:bg-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light"
              >
                {content.hero.cta}
              </a>
            </FadeIn>
            <FadeIn delay={0.15} className="hidden lg:col-span-4 lg:flex flex-col justify-center">
              <aside
                className="border border-gold/50 bg-ivory/10 p-6 text-ivory backdrop-blur-sm"
                aria-label={content.hero.mediaAlt}
              >
                <p className="font-sans text-[10px] uppercase tracking-[0.25em] text-gold">
                  Powered by
                </p>
                <p className="mt-2 font-serif text-2xl italic">
                  {content.brand.system}
                </p>
                <div className="my-5 h-px bg-gold/40" />
                <p className="text-sm leading-relaxed text-ivory/80">
                  {content.brand.description}
                </p>
              </aside>
            </FadeIn>
          </div>
        </section>

        {/* Urgency ribbon */}
        <div className="border-y border-gold/40 bg-navy px-4 py-3 text-center">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold sm:text-sm">
            {content.urgency.banner}
          </p>
        </div>

        {/* Pillars — editorial two-column */}
        <section id="pillars" className="mx-auto max-w-5xl px-4 py-20 sm:px-6">
          <FadeIn>
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              Our Focus
            </p>
            <h2
              className="mt-3 font-serif text-3xl font-bold sm:text-4xl"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              {content.pillars.title}
            </h2>
            <div className="mt-4 h-px w-24 bg-gold" aria-hidden />
          </FadeIn>
          <ul className="mt-12 divide-y divide-gold/30">
            {content.pillars.items.map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.05} as="li">
                <div className="grid gap-4 py-8 sm:grid-cols-12 sm:gap-8">
                  <div className="flex items-start gap-3 sm:col-span-5">
                    <span className="mt-1 flex size-10 items-center justify-center border border-gold/50 text-laurel">
                      <PillarIcon name={item.icon} />
                    </span>
                    <h3
                      className="font-serif text-xl font-semibold"
                      style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                    >
                      {item.title}
                    </h3>
                  </div>
                  <FormattedText
                    as="p"
                    className="text-base leading-relaxed text-navy/75 sm:col-span-7"
                  >
                    {item.description}
                  </FormattedText>
                </div>
              </FadeIn>
            ))}
          </ul>
        </section>

        {/* Ideal student — two column editorial */}
        <section
          id="ideal-student"
          className="border-y border-gold/30 bg-ivory-dark/60"
        >
          <div className="mx-auto grid max-w-5xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2">
            <FadeIn>
              <h2
                className="font-serif text-3xl font-bold sm:text-4xl"
                style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              >
                {content.idealStudent.title}
              </h2>
              <p className="mt-4 text-lg italic text-navy/70">
                {content.idealStudent.intro}
              </p>
              <div className="mt-6 h-px w-16 bg-gold" />
            </FadeIn>
            <FadeIn delay={0.1}>
              <ul className="space-y-4">
                {content.idealStudent.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex gap-3 border-l-2 border-gold pl-4 text-[15px] leading-relaxed text-navy/80"
                  >
                    {b}
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>
        </section>

        {/* Framework */}
        <section id="framework" className="mx-auto max-w-5xl px-4 py-20 sm:px-6">
          <FadeIn className="text-center">
            <h2
              className="font-serif text-3xl font-bold sm:text-4xl"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              {content.framework.title}
            </h2>
            <p className="mt-3 text-navy/65">{content.framework.subtitle}</p>
            <div className="mx-auto mt-5 h-px w-20 bg-gold" />
          </FadeIn>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {content.framework.deliverables.map((d, i) => (
              <FadeIn key={d.title} delay={i * 0.08}>
                <article className="border border-gold/35 bg-white p-6 text-center shadow-[0_1px_0_0_rgba(201,162,39,0.25)]">
                  <p className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-gold">
                    {d.cadence}
                  </p>
                  <h3
                    className="mt-3 font-serif text-xl font-semibold"
                    style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                  >
                    {d.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy/70">
                    {d.description}
                  </p>
                </article>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* Guarantee — official seal */}
        <section id="guarantee" className="bg-navy px-4 py-20 text-ivory sm:px-6">
          <FadeIn className="mx-auto max-w-3xl">
            <div className="border-2 border-gold/60 px-6 py-10 sm:px-12 sm:py-14">
              <div className="flex flex-col items-center text-center">
                <Shield className="size-10 text-gold" aria-hidden />
                <p className="mt-3 font-sans text-[10px] font-bold uppercase tracking-[0.3em] text-gold">
                  {content.guarantee.sealText}
                </p>
                <h2
                  className="mt-4 font-serif text-2xl font-bold sm:text-3xl"
                  style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                >
                  {content.guarantee.title}
                </h2>
                <div className="my-6 h-px w-24 bg-gold/50" />
                <p className="text-base leading-relaxed text-ivory/85">
                  {content.guarantee.body}
                </p>
                <ul className="mt-8 w-full space-y-2 text-left text-sm text-ivory/75">
                  {content.guarantee.expectations.map((e) => (
                    <li key={e} className="flex gap-2 border-t border-gold/20 pt-2">
                      <span className="text-gold" aria-hidden>
                        —
                      </span>
                      {e}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </FadeIn>
        </section>

        {/* Tagline band */}
        <div className="bg-ivory-dark px-4 py-10 text-center">
          <p
            className="mx-auto max-w-3xl font-serif text-2xl italic text-navy sm:text-3xl"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            “{content.urgency.tagline}”
          </p>
        </div>

        {/* Apply */}
        <section id="apply" className="mx-auto max-w-2xl px-4 py-20 sm:px-6">
          <FadeIn className="text-center">
            <h2
              className="font-serif text-3xl font-bold sm:text-4xl"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              {content.apply.title}
            </h2>
            <p className="mt-3 text-navy/65">{content.apply.subtitle}</p>
            <div className="mx-auto mt-5 h-px w-16 bg-gold" />
          </FadeIn>
          <FadeIn delay={0.1} className="mt-10">
            <ApplyForm variant="default" className="rounded-none border-gold/50 font-sans" />
          </FadeIn>
        </section>
      </main>

      <footer className="border-t border-gold/40 bg-navy text-ivory">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-8 px-4 py-12 sm:flex-row sm:items-center sm:px-6">
          <div>
            <Logo variant="light" size="sm" />
            <p className="mt-3 text-sm text-ivory/70">{content.brand.address}</p>
            <a
              href={`tel:${content.brand.phone}`}
              className={cn("mt-1 block text-sm font-semibold text-gold")}
            >
              {content.brand.phone}
            </a>
            <a
              href={`mailto:${content.brand.email}`}
              className="mt-1 block text-sm text-ivory/70 hover:text-gold"
            >
              {content.brand.email}
            </a>
          </div>
          <a
            href="#apply"
            className="inline-flex h-12 items-center border border-gold bg-gold px-8 font-sans text-sm font-bold uppercase tracking-wider text-navy hover:bg-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            {content.footer.ctaLabel}
          </a>
        </div>
        <div className="border-t border-gold/20 py-4 text-center text-xs text-ivory/50">
          {content.footer.copyright}
        </div>
      </footer>
    </div>
  );
}
