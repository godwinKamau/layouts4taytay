import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { designRegistry } from "@/components/designs";
import { Logo } from "@/components/shared/Logo";
import { content } from "@/lib/content";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "Design Gallery",
  description:
    "Preview five distinct landing-page directions for Top-Tier Scholar Systems.",
};

export default function DesignGalleryPage() {
  return (
    <div className="min-h-screen bg-ivory">
      <header className="border-b border-gold/30 bg-navy text-ivory">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-5 sm:px-6">
          <Logo variant="light" />
          <a
            href={`tel:${content.brand.phone}`}
            className="hidden items-center gap-2 text-sm text-gold-light sm:inline-flex"
          >
            <Phone className="size-4" aria-hidden />
            {content.brand.phone}
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
            Client Review
          </p>
          <h1 className="mt-3 font-serif text-4xl font-bold tracking-tight text-navy sm:text-5xl">
            Choose a Landing Page Direction
          </h1>
          <p className="mt-4 text-lg text-navy/70">
            Five fully built, distinct designs for {content.brand.name}. Open
            each one, compare the mood and layout, and share your feedback.
          </p>
        </div>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {designRegistry.map((design) => (
            <li key={design.number} className="list-none">
              <Card className="h-full overflow-hidden border-gold/25 bg-white shadow-sm transition hover:shadow-md">
                <div
                  className={`h-28 bg-gradient-to-br ${design.accent}`}
                  aria-hidden
                />
                <CardHeader>
                  <p className="text-xs font-semibold uppercase tracking-widest text-gold">
                    Design {design.number}
                  </p>
                  <CardTitle className="font-serif text-xl text-navy">
                    {design.name}
                  </CardTitle>
                  <CardDescription className="text-navy/65">
                    {design.tagline}
                  </CardDescription>
                </CardHeader>
                <CardFooter>
                  <Link
                    href={`/design/${design.number}`}
                    className={cn(
                      buttonVariants({ size: "lg" }),
                      "w-full bg-navy text-ivory hover:bg-navy-light"
                    )}
                  >
                    View Design {design.number}
                    <ArrowRight className="size-4" aria-hidden />
                  </Link>
                </CardFooter>
              </Card>
            </li>
          ))}
        </ul>
      </main>

      <footer className="border-t border-gold/20 bg-navy py-8 text-center text-sm text-ivory/70">
        <p>{content.footer.copyright}</p>
        <p className="mt-1 text-gold/80">Powered by {content.brand.system}</p>
      </footer>
    </div>
  );
}
