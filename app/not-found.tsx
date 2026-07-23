import Link from "next/link";
import { content } from "@/lib/content";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-ivory px-4 text-center text-navy">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
        404
      </p>
      <h1 className="mt-3 font-serif text-3xl font-bold">Page not found</h1>
      <p className="mt-2 max-w-md text-navy/65">
        That design doesn&apos;t exist. Choose one of the five directions from the
        gallery.
      </p>
      <Link
        href="/design"
        className="mt-8 inline-flex h-11 items-center rounded-md bg-navy px-6 text-sm font-semibold text-ivory hover:bg-navy-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
      >
        Back to {content.brand.name} designs
      </Link>
    </div>
  );
}
