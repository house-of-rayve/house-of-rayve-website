import Header from "@/components/store/Header";
import Footer from "@/components/store/Footer";
import { getCurrentUser } from "@/lib/auth";
import SmoothScroll from "@/components/motion/SmoothScroll";
import IntroLoader from "@/components/motion/IntroLoader";
import NavProgress from "@/components/motion/NavProgress";
import HeadingReveal from "@/components/motion/HeadingReveal";
import { LiquidFilter } from "@/components/motion/liquid";
import PageCurtain from "@/components/motion/PageCurtain";
import MobileTabBar from "@/components/store/MobileTabBar";
import RevealImages from "@/components/motion/RevealImages";
import { Suspense } from "react";
import { GoogleTagManager } from "@next/third-parties/google";
import { MOBILE_TABBAR_ENABLED } from "@/lib/constants";

// Google Analytics 4, through the Google tag from analytics.google.com (House of Rayve → RAYVE website stream).
// Storefront only, not the admin. The ID is public by nature; NEXT_PUBLIC_GOOGLE_TAG_ID can override it.
const GOOGLE_TAG_ID = process.env.NEXT_PUBLIC_GOOGLE_TAG_ID ?? "GTM-NMCQZ9ZG";

export default async function StoreLayout({ children }) {
  const user = await getCurrentUser();
  return (
    <>
      <SmoothScroll />
      <Suspense>
        <NavProgress />
      </Suspense>
      <IntroLoader />
      <HeadingReveal />
      <LiquidFilter />
      <PageCurtain />
      <RevealImages />
      <Header user={user && { name: user.name, role: user.role }} />
      <main className="flex-1">{children}</main>
      <Footer />
      {MOBILE_TABBAR_ENABLED && <MobileTabBar />}
      {GOOGLE_TAG_ID && <GoogleTagManager gtmId={GOOGLE_TAG_ID} />}
    </>
  );
}
