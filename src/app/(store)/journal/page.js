import Image from "next/image";
import Link from "next/link";
import { POSTS } from "@/lib/journal";
import { formatDate } from "@/lib/format";

export const metadata = {
  title: "Journal: sunglasses guides",
  description: "The RAYVE Journal: honest guides to choosing premium sunglasses in India, from UV400 and lens colours to face shapes, frame materials and care.",
  alternates: { canonical: "/journal" },
};

export default function JournalPage() {
  const [lead, ...rest] = POSTS;
  return (
    <>
      <section className="container-x pb-4 pt-10 text-center sm:pt-16">
        <nav className="text-[11px] uppercase tracking-[0.2em] text-muted">
          <Link href="/" className="hover:text-ink">Home</Link> <span className="mx-2">/</span> <span className="text-ink">Journal</span>
        </nav>
        <h1 className="display-title mt-6 text-3xl sm:text-5xl">The Journal</h1>
        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted">Notes on seeing well and wearing it well: how to choose, style and look after a good pair of sunglasses.</p>
      </section>

      <div className="container-x py-10 sm:py-14">
        {/* the newest guide, large */}
        <Link href={`/journal/${lead.slug}`} className="group grid items-center gap-6 border-b border-line pb-12 md:grid-cols-2 md:gap-12">
          <div className="relative aspect-[16/10] overflow-hidden bg-mist">
            <Image src={lead.cover} alt={lead.coverAlt} fill priority sizes="(min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-[1.5s] group-hover:scale-105" />
          </div>
          <div>
            <p className="eyebrow">{formatDate(lead.date)} · {lead.readMinutes} min read</p>
            <h2 className="display-title mt-4 text-2xl sm:text-3xl">{lead.title}</h2>
            <p className="mt-4 max-w-md leading-relaxed text-muted">{lead.excerpt}</p>
            <span className="mt-6 inline-block border-b border-ink pb-1 text-[11px] uppercase tracking-[0.25em]">Read the guide</span>
          </div>
        </Link>

        <ul className="grid gap-x-8 gap-y-14 pt-12 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => (
            <li key={p.slug}>
              <Link href={`/journal/${p.slug}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden bg-mist">
                  <Image src={p.cover} alt={p.coverAlt} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-[1.5s] group-hover:scale-105" />
                </div>
                <p className="eyebrow mt-5">{p.readMinutes} min read</p>
                <h2 className="mt-3 font-display text-sm uppercase leading-snug tracking-[0.08em] group-hover:text-olive-800">{p.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">{p.excerpt}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
