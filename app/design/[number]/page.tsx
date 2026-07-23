import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getDesign, designRegistry } from "@/components/designs";

type PageProps = {
  params: Promise<{ number: string }>;
};

export function generateStaticParams() {
  return designRegistry.map((d) => ({ number: String(d.number) }));
}

export async function generateMetadata({ params }: PageProps) {
  const { number } = await params;
  const design = getDesign(Number(number));
  if (!design) return { title: "Not Found" };
  return {
    title: `Design ${design.number}: ${design.name}`,
    description: design.tagline,
  };
}

export default async function DesignPage({ params }: PageProps) {
  const { number } = await params;
  const n = Number(number);
  if (!Number.isInteger(n) || n < 1 || n > 5) notFound();

  const design = getDesign(n);
  if (!design) notFound();

  const { Component } = design;

  return (
    <>
      <div className="sticky top-0 z-[60] border-b border-gold/30 bg-navy/95 text-ivory backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 text-xs sm:px-6 sm:text-sm">
          <Link
            href="/design"
            className="inline-flex items-center gap-1.5 text-gold-light transition hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <ArrowLeft className="size-3.5" aria-hidden />
            All designs
          </Link>
          <p className="truncate font-medium">
            Design {design.number}: {design.name}
          </p>
          <span className="hidden text-ivory/50 sm:inline" aria-hidden>
            Preview
          </span>
        </div>
      </div>
      <Component />
    </>
  );
}
