import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Plus } from "lucide-react";
import RichText from "@/components/journal/RichText";
import { POSTS, getPost } from "@/lib/journal";
import { getProductBySlug } from "@/lib/products";
import { formatDate, formatPrice } from "@/lib/format";
import { siteUrl } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => POSTS.map((p) => ({ slug: p.slug }));

const abs = (src) => (src.startsWith("http") ? src : `${siteUrl}${src}`);

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    // titles that already name the brand skip the " · RAYVE" suffix
    title: /rayve/i.test(post.metaTitle) ? { absolute: post.metaTitle } : post.metaTitle,
    description: post.description,
    alternates: { canonical: `/journal/${post.slug}` },
    openGraph: { type: "article", title: post.title, description: post.description, publishedTime: post.date, images: [{ url: post.cover, alt: post.coverAlt }] },
  };
}

// A frame from the collection, inline in the article
async function ProductCallout({ slug, note }) {
  const product = await getProductBySlug(slug);
  if (!product) return null;
  return (
    <Link href={`/product/${product.slug}`} className="group my-10 flex items-center gap-5 border border-line bg-paper p-4 transition-colors hover:border-olive-800 sm:gap-8 sm:p-5">
      <div className="relative aspect-square w-24 shrink-0 overflow-hidden bg-white sm:w-32">
        {product.images[0] && <Image src={product.images[0]} alt={product.name} fill sizes="128px" className="object-contain p-2" />}
      </div>
      <div className="min-w-0">
        <p className="eyebrow">From the collection</p>
        <p className="mt-2 font-display text-base uppercase tracking-[0.12em]">{product.name} <span className="ml-2 font-sans text-sm normal-case tracking-normal text-muted">{formatPrice(product.price)}</span></p>
        {note && <p className="mt-2 text-sm leading-relaxed text-ink/75">{note}</p>}
        <span className="mt-3 inline-block text-[10px] uppercase tracking-[0.25em] text-olive-800 group-hover:underline">View {product.name}</span>
      </div>
    </Link>
  );
}

function Block({ b }) {
  switch (b.type) {
    case "h2":
      return <h2 className="display-title mt-14 text-xl sm:text-2xl">{b.text}</h2>;
    case "h3":
      return <h3 className="mt-10 font-display text-sm uppercase tracking-[0.12em]">{b.text}</h3>;
    case "ul":
    case "ol": {
      const List = b.type;
      return (
        <List className={`mt-6 space-y-3 pl-5 leading-relaxed text-ink/85 ${b.type === "ul" ? "list-disc marker:text-olive-500" : "list-decimal marker:font-display marker:text-[12px] marker:text-olive-800"}`}>
          {b.items.map((t, i) => <li key={i} className="pl-1"><RichText text={t} /></li>)}
        </List>
      );
    }
    case "table":
      return (
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[480px] border-collapse text-left text-sm">
            <thead>
              <tr>{b.head.map((h) => <th key={h} className="border-b border-ink/70 py-3 pr-4 font-display text-[10px] uppercase tracking-[0.2em]">{h}</th>)}</tr>
            </thead>
            <tbody>
              {b.rows.map((r, i) => (
                <tr key={i}>{r.map((c, j) => <td key={j} className={`border-b border-line py-3 pr-4 align-top leading-relaxed ${j === 0 ? "font-medium text-ink" : "text-ink/75"}`}><RichText text={c} /></td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "quote":
      return <blockquote className="my-10 border-l-2 border-olive-500 pl-6 font-display text-lg uppercase leading-snug tracking-[0.04em] text-olive-800">{b.text}</blockquote>;
    case "product":
      return <ProductCallout slug={b.slug} note={b.note} />;
    default:
      return <p className="mt-6 leading-[1.8] text-ink/85"><RichText text={b.text} /></p>;
  }
}

export default async function JournalPostPage({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const related = (post.related ?? []).map(getPost).filter(Boolean).slice(0, 3);

  const url = `${siteUrl}/journal/${post.slug}`;
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      image: [abs(post.cover)],
      datePublished: post.date,
      dateModified: post.updated ?? post.date,
      mainEntityOfPage: url,
      keywords: post.keyword,
      author: { "@type": "Organization", name: "RAYVE", url: siteUrl },
      publisher: { "@type": "Organization", name: "RAYVE", logo: { "@type": "ImageObject", url: `${siteUrl}/brand/favicon.png` } },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Journal", item: `${siteUrl}/journal` },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
    ...(post.faq?.length
      ? [{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: post.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") } })) }]
      : []),
  ];

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <header className="container-x pt-10 text-center sm:pt-16">
        <nav className="text-[11px] uppercase tracking-[0.2em] text-muted">
          <Link href="/" className="hover:text-ink">Home</Link> <span className="mx-2">/</span> <Link href="/journal" className="hover:text-ink">Journal</Link>
        </nav>
        <h1 className="display-title mx-auto mt-6 max-w-4xl text-[clamp(26px,4.4vw,52px)]">{post.title}</h1>
        <p className="eyebrow mt-6">{formatDate(post.date)} · {post.readMinutes} min read</p>
      </header>

      <div className="container-x mt-10 sm:mt-14">
        <div className="relative mx-auto aspect-[16/9] max-w-6xl overflow-hidden bg-mist">
          <Image src={post.cover} alt={post.coverAlt} fill priority sizes="(min-width:1152px) 1152px, 100vw" className="object-cover" />
        </div>
      </div>

      <div className="container-x py-12 sm:py-16">
        <div className="mx-auto max-w-[680px] text-[16px] sm:text-[17px]">
          {post.body.map((b, i) => <Block key={i} b={b} />)}

          {post.faq?.length > 0 && (
            <section className="mt-16">
              <h2 className="display-title text-xl sm:text-2xl">Questions, answered</h2>
              <div className="mt-6 border-t border-line">
                {post.faq.map((f) => (
                  <details key={f.q} className="group border-b border-line">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-medium [&::-webkit-details-marker]:hidden">
                      {f.q}
                      <Plus className="size-4 shrink-0 transition-transform duration-300 group-open:rotate-45" />
                    </summary>
                    <p className="pb-6 leading-relaxed text-ink/80"><RichText text={f.a} /></p>
                  </details>
                ))}
              </div>
            </section>
          )}

          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 bg-olive-950 px-6 py-8 text-sand sm:px-10">
            <p className="font-display text-sm uppercase tracking-[0.12em]">Fiero, Bravo, Nobel. Three frames, UV400 lenses.</p>
            <Link href="/shop" className="bg-olive-500 px-6 py-3 font-display text-[10px] uppercase tracking-[0.25em] text-olive-950 transition-colors hover:bg-sand">Shop the collection</Link>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="border-t border-line bg-mist">
          <div className="container-x py-14 sm:py-20">
            <p className="eyebrow text-center">Keep reading</p>
            <ul className="mt-10 grid gap-10 sm:grid-cols-3">
              {related.map((p) => (
                <li key={p.slug}>
                  <Link href={`/journal/${p.slug}`} className="group block">
                    <div className="relative aspect-[4/3] overflow-hidden bg-canvas">
                      <Image src={p.cover} alt={p.coverAlt} fill sizes="(min-width:640px) 33vw, 100vw" className="object-cover transition-transform duration-[1.5s] group-hover:scale-105" />
                    </div>
                    <h3 className="mt-4 font-display text-[13px] uppercase leading-snug tracking-[0.08em] group-hover:text-olive-800">{p.title}</h3>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </article>
  );
}
