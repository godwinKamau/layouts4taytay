"use client";

import { Phone, Heart, Leaf } from "lucide-react";
import { Logo } from "@/components/shared/Logo";
import { ApplyForm } from "@/components/shared/ApplyForm";
import { FadeIn } from "@/components/shared/FadeIn";
import { PillarIcon } from "@/components/shared/PillarIcon";
import { FormattedText } from "@/components/shared/FormattedText";
import { content } from "@/lib/content";

/** Design 3 — Warm & Culturally Relevant: humanistic, earth tones, rounded */
export function DesignThree() {
  return (
    <div
      className="min-h-screen bg-[#fbf4ea] text-navy"
      style={{ fontFamily: "var(--font-dm-sans), system-ui, sans-serif" }}
    >
      <header className="sticky top-10 z-50 border-b border-laurel/15 bg-[#fbf4ea]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a href="#top" className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-laurel">
            <Logo variant="dark" size="sm" />
          </a>
          <nav className="hidden items-center gap-5 text-sm font-medium text-navy/70 md:flex" aria-label="Primary">
            {content.nav.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-full px-2 py-1 hover:bg-laurel/10 hover:text-laurel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-laurel"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href={`tel:${content.brand.phone}`}
              className="hidden items-center gap-1.5 text-sm font-semibold text-laurel sm:inline-flex"
            >
              <Phone className="size-3.5" aria-hidden />
              {content.brand.phone}
            </a>
            <a
              href="#apply"
              className="inline-flex h-10 items-center rounded-full bg-laurel px-5 text-sm font-bold text-ivory shadow-sm transition hover:bg-laurel-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              {content.nav.cta}
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero — warm, family-centered */}
        <section className="relative overflow-hidden px-4 pb-16 pt-12 sm:px-6 sm:pt-16">
          <div className="mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-2">
            <FadeIn>
              <span className="inline-flex items-center gap-2 rounded-full bg-terracotta/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-terracotta">
                <Heart className="size-3.5" aria-hidden />
                Built for Chicago families
              </span>
              <h1
                className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl"
                style={{ fontFamily: "var(--font-source-serif), Georgia, serif" }}
              >
                <span className="text-laurel">{content.hero.hookLine1}</span>
                <span className="mt-2 block text-navy">
                  {content.hero.hookLine2}
                </span>
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-navy/75">
                {content.hero.reassurance}
              </p>
              <a
                href="#apply"
                className="mt-8 inline-flex h-12 items-center rounded-full bg-gold px-8 text-sm font-bold text-navy shadow-md transition hover:bg-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-laurel"
              >
                {content.hero.cta}
              </a>
            </FadeIn>

            {/* TODO: swap media — imagery centering Black/minority students and families */}
            <FadeIn delay={0.12}>
              <div
                className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-xl"
                aria-label={content.hero.mediaAlt}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-laurel via-[#4a7a56] to-terracotta" />
                <div
                  className="absolute inset-0 opacity-40"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 30% 40%, #faf6ee66 0%, transparent 45%), radial-gradient(circle at 70% 70%, #c9a22755 0%, transparent 40%)",
                  }}
                />
                <div className="absolute inset-0 flex flex-col items-center justify-end p-8 text-center text-ivory">
                  <Leaf className="mb-3 size-8 text-gold-light" aria-hidden />
                  <p
                    className="text-2xl font-bold"
                    style={{ fontFamily: "var(--font-source-serif), Georgia, serif" }}
                  >
                    {content.brand.system}
                  </p>
                  <p className="mt-2 text-sm text-ivory/85">
                    Structural support with cultural care — for ambitious students
                    and the parents who champion them.
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        <div className="mx-4 rounded-2xl bg-laurel px-4 py-4 text-center text-sm font-semibold text-ivory sm:mx-auto sm:max-w-5xl">
          {content.urgency.banner}
        </div>

        {/* Pillars — soft rounded cards */}
        <section id="pillars" className="mx-auto max-w-5xl px-4 py-20 sm:px-6">
          <FadeIn className="text-center">
            <h2
              className="text-3xl font-bold sm:text-4xl"
              style={{ fontFamily: "var(--font-source-serif), Georgia, serif" }}
            >
              {content.pillars.title}
            </h2>
            <p className="mt-2 text-navy/60">{content.pillars.subtitle}</p>
          </FadeIn>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {content.pillars.items.map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.05} as="li">
                <article className="h-full rounded-3xl bg-white p-6 shadow-sm ring-1 ring-laurel/10 transition hover:shadow-md hover:ring-laurel/25">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-laurel/10 text-laurel">
                    <PillarIcon name={item.icon} className="size-6" />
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

        {/* Ideal student — warm testimonial-style framing */}
        <section id="ideal-student" className="bg-gradient-to-b from-[#f3e6d4] to-[#fbf4ea]">
          <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6">
            <FadeIn className="mx-auto max-w-2xl text-center">
              <h2
                className="text-3xl font-bold sm:text-4xl"
                style={{ fontFamily: "var(--font-source-serif), Georgia, serif" }}
              >
                {content.idealStudent.title}
              </h2>
              <p className="mt-3 text-lg text-navy/70">
                {content.idealStudent.intro}
              </p>
            </FadeIn>
            <ul className="mt-12 grid gap-4 sm:grid-cols-2">
              {content.idealStudent.bullets.map((b, i) => (
                <FadeIn key={b} delay={i * 0.04} as="li">
                  <div className="rounded-2xl bg-white/80 p-5 text-sm leading-relaxed text-navy/80 shadow-sm ring-1 ring-terracotta/15">
                    <span className="mb-2 inline-block rounded-full bg-terracotta/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-terracotta">
                      Fit {i + 1}
                    </span>
                    <p>{b}</p>
                  </div>
                </FadeIn>
              ))}
            </ul>
          </div>
        </section>

        {/* Framework */}
        <section id="framework" className="mx-auto max-w-5xl px-4 py-20 sm:px-6">
          <FadeIn className="text-center">
            <h2
              className="text-3xl font-bold sm:text-4xl"
              style={{ fontFamily: "var(--font-source-serif), Georgia, serif" }}
            >
              {content.framework.title}
            </h2>
            <p className="mt-2 text-navy/60">{content.framework.subtitle}</p>
          </FadeIn>
          <div className="mt-12 space-y-4">
            {content.framework.deliverables.map((d, i) => (
              <FadeIn key={d.title} delay={i * 0.08}>
                <article className="flex flex-col gap-4 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-laurel/10 sm:flex-row sm:items-center">
                  <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-gold/20 text-lg font-bold text-navy">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-bold">{d.title}</h3>
                      <span className="rounded-full bg-laurel/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-laurel">
                        {d.cadence}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-navy/65">{d.description}</p>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* Guarantee — warm official seal */}
        <section id="guarantee" className="px-4 py-16 sm:px-6">
          <FadeIn className="mx-auto max-w-3xl rounded-[2rem] bg-laurel p-1 shadow-xl">
            <div className="rounded-[1.85rem] bg-[#fbf4ea] px-6 py-10 text-center sm:px-12">
              <div className="mx-auto flex size-16 items-center justify-center rounded-full border-2 border-gold bg-white text-laurel shadow">
                <Leaf className="size-7" aria-hidden />
              </div>
              <p className="mt-4 text-xs font-bold uppercase tracking-[0.25em] text-laurel">
                {content.guarantee.sealText}
              </p>
              <h2
                className="mt-3 text-2xl font-bold sm:text-3xl"
                style={{ fontFamily: "var(--font-source-serif), Georgia, serif" }}
              >
                {content.guarantee.title}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-navy/75 leading-relaxed">
                {content.guarantee.body}
              </p>
              <ul className="mx-auto mt-8 grid max-w-lg gap-2 text-left text-sm">
                {content.guarantee.expectations.map((e) => (
                  <li
                    key={e}
                    className="rounded-xl bg-laurel/8 px-4 py-2.5 text-navy/80"
                  >
                    {e}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </section>

        <div className="px-4 py-10 text-center">
          <p
            className="mx-auto max-w-2xl text-2xl font-bold text-laurel sm:text-3xl"
            style={{ fontFamily: "var(--font-source-serif), Georgia, serif" }}
          >
            “{content.urgency.tagline}”
          </p>
        </div>

        <section id="apply" className="mx-auto max-w-2xl px-4 pb-20 sm:px-6">
          <FadeIn className="text-center">
            <h2
              className="text-3xl font-bold sm:text-4xl"
              style={{ fontFamily: "var(--font-source-serif), Georgia, serif" }}
            >
              {content.apply.title}
            </h2>
            <p className="mt-2 text-navy/60">{content.apply.subtitle}</p>
          </FadeIn>
          <FadeIn delay={0.1} className="mt-8">
            <ApplyForm variant="warm" className="rounded-3xl" />
          </FadeIn>
        </section>
      </main>

      <footer className="rounded-t-[2rem] bg-navy text-ivory">
        <div className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <Logo variant="light" size="sm" />
            <p className="mt-3 text-sm text-ivory/65">{content.brand.address}</p>
            <p className="mt-1 font-semibold text-gold">{content.brand.phone}</p>
            <p className="text-sm text-ivory/65">{content.brand.email}</p>
          </div>
          <a
            href="#apply"
            className="inline-flex h-12 items-center justify-center rounded-full bg-gold px-8 text-sm font-bold text-navy hover:bg-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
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
