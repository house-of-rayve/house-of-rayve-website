"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Search, User, ShoppingBag, X, LayoutDashboard, Heart, ArrowRight, ChevronDown } from "lucide-react";
import { LogoMark, Wordmark } from "@/components/ui/Logo";
import { useCart } from "@/components/cart/CartProvider";
import { useWishlist } from "@/components/wishlist/WishlistProvider";
import { formatPrice } from "@/lib/format";
import RollText from "@/components/motion/RollText";
import { useSessionUser } from "@/components/account/useSessionUser";
import ScrambleText from "@/components/motion/ScrambleText";
import FullscreenMenu from "@/components/motion/FullscreenMenu";
import SoundToggle from "@/components/motion/SoundToggle";
import { playBull } from "@/components/motion/bullSound";
import { SHAPES, SHOP_NAV_ENABLED, TRY_ON_ENABLED, WAITLIST_MODE, WISHLIST_ENABLED } from "@/lib/constants";
import { searchProducts } from "@/lib/search";

const NAV = [
  { href: "/shop?category=Sunglasses", label: "Sunglasses" },
  ...(TRY_ON_ENABLED ? [{ href: "/try-on", label: "Try on", wide: true }] : []), // only on wide screens; it is always in the menu
  { href: "/about", label: "The brand" },
  { href: "/journal", label: "Journal" },
];

const POPULAR = ["Oval", "Tortoise", "Gold", "Round", "Black"];

function SearchPanel({ onClose }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [catalog, setCatalog] = useState(null); // every product, fetched once when the panel opens

  // The catalogue is small, so it's loaded once and searched as you type, with no wait between keystrokes
  useEffect(() => {
    let live = true;
    fetch("/api/products")
      .then((r) => r.json())
      .then((d) => live && setCatalog(d.products ?? []))
      .catch(() => live && setCatalog([]));
    return () => {
      live = false;
    };
  }, []);

  const term = q.trim();
  const loading = Boolean(term) && catalog === null;
  const shown = term && catalog ? searchProducts(catalog, term) : null;

  const submit = (e) => {
    e.preventDefault();
    onClose();
    router.push(term ? `/shop?q=${encodeURIComponent(term)}` : "/shop");
  };

  return (
    <div className="absolute inset-x-0 top-full border-b border-line bg-canvas shadow-xl animate-fade-up">
      <form onSubmit={submit} className="container-x flex h-16 items-center gap-3 border-b border-line">
        <Search className="size-4 text-muted" />
        <input
          autoFocus
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search frames, colours, shapes…"
          className="h-full flex-1 bg-transparent text-base outline-none placeholder:text-muted"
          aria-label="Search products"
        />
        {loading && <span className="size-4 animate-spin rounded-full border-2 border-line border-t-olive-800" />}
        <button type="button" onClick={onClose} aria-label="Close search" className="p-1 text-muted hover:text-ink">
          <X className="size-5" />
        </button>
      </form>
      <div data-lenis-prevent className="container-x max-h-[70svh] overflow-y-auto py-6">
        {!shown ? (
          <div>
            <p className="eyebrow">Popular searches</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {POPULAR.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setQ(p)}
                  className="border border-line bg-paper px-4 py-2 text-xs transition-colors hover:border-olive-800"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        ) : shown.length === 0 ? (
          <p className="py-6 text-sm text-muted">No frames match “{term}”. Try a shape or colour.</p>
        ) : (
          <>
            <div className="mb-4 flex items-center justify-between">
              <p className="eyebrow">
                {shown.length} {shown.length === 1 ? "result" : "results"}
              </p>
              <button type="button" onClick={submit} className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] hover:text-olive-700">
                View all <ArrowRight className="size-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {shown.slice(0, 6).map((p) => (
                <Link key={p.id} href={`/product/${p.slug}`} onClick={onClose} className="group">
                  <div className="relative aspect-[4/5] overflow-hidden bg-mist">
                    {p.images[0] && (
                      <Image src={p.images[0]} alt={p.name} fill sizes="200px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                    )}
                  </div>
                  <p className="mt-2 font-display text-[11px] uppercase tracking-[0.15em]">{p.name}</p>
                  <p className="text-xs text-muted">{formatPrice(p.price)}</p>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function MegaMenu({ onNavigate }) {
  return (
    <div className="absolute inset-x-0 top-full border-b border-line bg-canvas shadow-xl animate-fade-up">
      <div className="container-x grid grid-cols-12 gap-8 py-10">
        <div className="col-span-3">
          <p className="eyebrow">Shop</p>
          <ul className="mt-5 space-y-3 text-sm">
            {[
              ["All eyewear", "/shop"],
              ["Sunglasses", "/shop?category=Sunglasses"],
              ["New arrivals", "/shop?sort=newest"],
              ["Wishlist", "/wishlist"],
            ].map(([label, href]) => (
              <li key={href}>
                <Link href={href} onClick={onNavigate} className="group inline-flex items-center gap-2 hover:text-olive-700">
                  {label}
                  <ArrowRight className="size-3 -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="col-span-3">
          <p className="eyebrow">By shape</p>
          <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
            {SHAPES.map((s) => (
              <li key={s}>
                <Link href={`/shop?shape=${encodeURIComponent(s)}`} onClick={onNavigate} className="hover:text-olive-700">
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        {[
          { title: "Sunglasses", sub: "Collection 01", href: "/shop?category=Sunglasses", img: "/images/collection.jpg" },
          { title: "New arrivals", sub: "Just landed", href: "/shop?sort=newest", img: "/images/model-arena.jpg" },
        ].map((tile) => (
          <Link key={tile.title} href={tile.href} onClick={onNavigate} className="group relative col-span-3 block aspect-[4/3] overflow-hidden bg-mist">
            <Image src={tile.img} alt={tile.title} fill sizes="25vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-olive-950/60 to-transparent" />
            <div className="absolute bottom-4 left-4 text-sand">
              <p className="text-[10px] uppercase tracking-[0.25em] text-sand/70">{tile.sub}</p>
              <p className="display-title mt-1 text-lg">{tile.title}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function Header() {
  const user = useSessionUser({ track: true }) ?? null; // checked in the browser, so pages can be cached
  const { count, setOpen, bump } = useCart();
  const { count: wishCount } = useWishlist();
  const pathname = usePathname();
  const [panel, setPanel] = useState(null); // "shop" | "search" | null
  const [menu, setMenu] = useState(false);
  const closeMenu = useCallback(() => setMenu(false), []);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!panel) return;
    const onKey = (e) => e.key === "Escape" && setPanel(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [panel]);

  const overlay = (pathname === "/" || pathname === "/lookbook") && !scrolled && !panel; // pages whose hero runs under the header
  const close = () => setPanel(null);
  const openShop = () => {
    clearTimeout(closeTimer.current);
    setPanel("shop");
  };
  const leaveShop = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setPanel((p) => (p === "shop" ? null : p)), 150);
  };

  const iconBtn = "relative grid size-10 place-items-center rounded-full transition-colors hover:bg-ink/5";

  return (
    <>
      <header
        style={{ viewTransitionName: "site-header" }}
        className={`sticky top-0 z-40 transition-colors duration-300 ${
          overlay ? "border-b border-transparent bg-transparent text-sand" : "border-b border-line bg-canvas/95 text-ink backdrop-blur-md"
        }`}
        onMouseLeave={leaveShop}
      >
        <div className="grid h-16 w-full grid-cols-[1fr_auto_1fr] items-center px-5 sm:px-8 lg:px-10">
          <div className="flex items-center gap-6">
            <button className="group -ml-2 flex h-10 items-center gap-2 px-2" onClick={() => setMenu(true)} aria-label="Open menu" aria-expanded={menu}>
              {/* two-line menu mark: the lower line is shorter and grows to full width on hover */}
              <span className="flex w-5 flex-col items-start gap-[5px]" aria-hidden="true">
                <span className="block h-[1.5px] w-5 bg-current" />
                <span className="block h-[1.5px] w-3 bg-current transition-[width] duration-300 group-hover:w-5" />
              </span>
              <span className="hidden text-[11px] uppercase tracking-[0.18em] xl:inline">
                <RollText>Menu</RollText>
              </span>
            </button>
            <nav className="hidden items-center gap-6 lg:flex">
              {SHOP_NAV_ENABLED && (
              <button
                onMouseEnter={openShop}
                onClick={() => setPanel((p) => (p === "shop" ? null : "shop"))}
                aria-expanded={panel === "shop"}
                className="group flex items-center gap-1 text-[11px] uppercase tracking-[0.18em] opacity-80 transition-opacity hover:opacity-100"
              >
                <RollText>Shop</RollText> <ChevronDown className={`size-3 transition-transform ${panel === "shop" ? "rotate-180" : ""}`} />
              </button>
              )}
              {NAV.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  onMouseEnter={leaveShop}
                  className={`group text-[11px] uppercase tracking-[0.18em] opacity-80 transition-opacity hover:opacity-100 ${n.wide ? "hidden xl:inline" : ""}`}
                >
                  <ScrambleText>{n.label}</ScrambleText>
                </Link>
              ))}
            </nav>
          </div>

          <Link href="/" onClick={() => playBull()} aria-label="RAYVE home" className={`group/logo inline-flex items-center gap-2.5 ${overlay ? "text-sand" : "text-olive-800"}`}>
            <LogoMark className="h-[22px] w-[37px] origin-bottom group-hover/logo:animate-charge motion-reduce:animate-none" />
            <span className="hidden sm:inline-flex">
              <Wordmark className="h-[13px] w-[99px]" />
            </span>
          </Link>

          <div className="flex items-center justify-end gap-0.5">
            <SoundToggle className={`${iconBtn} max-sm:hidden`} />
            <button onClick={() => setPanel((p) => (p === "search" ? null : "search"))} className={iconBtn} aria-label="Search">
              <Search className="size-[18px]" strokeWidth={1.5} />
            </button>
            {user?.role === "ADMIN" && (
              <Link href="/admin" className={`${iconBtn} max-sm:hidden`} aria-label="Admin panel" title="Admin panel">
                <LayoutDashboard className="size-[18px]" strokeWidth={1.5} />
              </Link>
            )}
            <Link href={user ? "/account" : "/login"} className={iconBtn} aria-label={user ? "My account" : "Sign in"} title={user ? user.name : "Sign in"}>
              <User className="size-[18px]" strokeWidth={1.5} />
            </Link>
            {WISHLIST_ENABLED && (
            <Link href="/wishlist" className={`${iconBtn} max-sm:hidden`} aria-label={`Wishlist, ${wishCount} items`}>
              <Heart className="size-[18px]" strokeWidth={1.5} />
              {wishCount > 0 && (
                <span className="absolute right-1 top-1 grid size-4 place-items-center rounded-full bg-olive-500 text-[9px] font-semibold text-olive-950">
                  {wishCount}
                </span>
              )}
            </Link>
            )}
            {!WAITLIST_MODE && (
            <button data-bag-target onClick={() => setOpen(true)} className={iconBtn} aria-label={`Bag, ${count} items`}>
              <ShoppingBag key={bump} className={`size-[18px] ${bump ? "animate-pop" : ""}`} strokeWidth={1.5} />
              {count > 0 && (
                <span className="absolute right-1 top-1 grid size-4 place-items-center rounded-full bg-olive-500 text-[9px] font-semibold text-olive-950">
                  {count}
                </span>
              )}
            </button>
            )}
          </div>
        </div>

        {panel === "shop" && (
          <div onMouseEnter={openShop} className="max-lg:hidden">
            <MegaMenu onNavigate={close} />
          </div>
        )}
        {panel === "search" && <SearchPanel onClose={close} />}
      </header>
      {panel && <div onClick={close} className="fixed inset-0 z-30 bg-olive-950/30 animate-fade-in" aria-hidden="true" />}

      <FullscreenMenu open={menu} onClose={closeMenu} user={user} />
    </>
  );
}
