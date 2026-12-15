import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

/**
 * A campaign banner with its type already in the artwork: shown whole at its own proportions on larger screens,
 * and cropped to a taller 4:3 frame on phones (keeping `focus` in view) so it isn't a thin strip.
 */
// `reveal`: lift a curtain off it on scroll (off for banners at the top of a page)
// `full`: fill the screen below the header from tablet up (cropped to fit, keeping `focus` in view); phones get 4:3
// `whole`: show the artwork uncropped at 16:9 on every screen (for banners with type near the edges)
// `laptopSrc` (with `whole`): a 16:10 version of the artwork for screens narrower than 1536px (laptops, tablets,
// phones); `src` then shows only on wider desktop screens
// `mobileSrc` (with `laptopSrc`): a smaller copy of the laptop artwork for phones, so they don't download the big one
// `cta`: a full-width rust bar under the picture with this label (the whole banner is the link either way)
export default function FullBanner({ src, alt, href = "/shop", focus = "50% 50%", priority = false, reveal = true, full = false, whole = false, laptopSrc = null, mobileSrc = null, cta = null, underHeader = false, className = "" }) {
  // underHeader: a soft shade at the top keeps the transparent header readable over bright artwork
  return (
    <Link href={href} data-reveal={reveal || undefined} className={`group relative block overflow-hidden bg-olive-950 ${className}`} aria-label={alt}>
      <span className={`relative block ${whole ? (laptopSrc ? "aspect-[16/10] 2xl:aspect-video" : "aspect-video") : full ? "aspect-[4/3] sm:aspect-auto sm:h-[calc(100svh-65px)] sm:min-h-[520px]" : "aspect-[4/3] sm:aspect-[1942/809]"}`}>
      {[
        laptopSrc && mobileSrc && { src: mobileSrc, only: "sm:hidden" },
        laptopSrc && { src: laptopSrc, only: mobileSrc ? "hidden sm:block 2xl:hidden" : "2xl:hidden" },
        { src, only: laptopSrc ? "hidden 2xl:block" : "" },
      ]
        .filter(Boolean)
        .map((art) => (
          <Image
            key={art.src}
            src={art.src}
            alt={alt}
            fill
            priority={priority}
            sizes="100vw"
            className={`object-cover transition-transform duration-[2s] ease-out group-hover:scale-[1.03] [object-position:var(--focus)] ${art.only}`}
            style={{ "--focus": focus }}
          />
        ))}
      {underHeader && <span className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/55 to-transparent" aria-hidden="true" />}
      </span>
      {cta && (
        <span className="flex items-center justify-center gap-3 bg-olive-800 py-4 font-display text-[10px] uppercase tracking-[0.3em] text-sand transition-colors duration-300 group-hover:bg-olive-700 sm:py-6 sm:text-[12px] lg:py-7">
          {cta}
          <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1 sm:size-4" />
        </span>
      )}
    </Link>
  );
}
