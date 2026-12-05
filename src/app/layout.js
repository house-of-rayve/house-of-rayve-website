import { Inter, Michroma } from "next/font/google";
import { CartProvider } from "@/components/cart/CartProvider";
import { ToastProvider } from "@/components/ui/Toast";
import { WishlistProvider } from "@/components/wishlist/WishlistProvider";
import "./globals.css";
import { siteUrl } from "@/lib/site";
import { BUSINESS } from "@/lib/business";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const michroma = Michroma({ variable: "--font-michroma", subsets: ["latin"], weight: "400" });

const DESCRIPTION =
  "RAYVE Sunglasses by House of Rayve, a premium sunglasses brand from New Delhi. Shop Fiero, Bravo and Nobel: rimless, acetate and metal frames with UV400 lenses, delivered across India with cash on delivery.";

// Who we are, for search engines and AI assistants (Google's knowledge panel, ChatGPT, Claude…)
const ORG_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "RAYVE",
  alternateName: ["House of Rayve", "The House of Rayve", "houseofrayve", "RAYVE by House of Rayve", "RAYVE Sunglasses"],
  legalName: BUSINESS.name,
  url: siteUrl,
  logo: `${siteUrl}/brand/favicon.png`,
  slogan: "Own the energy",
  description: DESCRIPTION,
  email: BUSINESS.email,
  telephone: BUSINESS.phone,
  address: { "@type": "PostalAddress", streetAddress: "First Floor, B-156, B Block, Nirman Vihar", addressLocality: "New Delhi", postalCode: "110092", addressRegion: "Delhi", addressCountry: "IN" },
  sameAs: ["https://www.instagram.com/houseofrayve/"],
};

// The site's name in Google results ("House of Rayve" next to the favicon), and the names people search it by
const SITE_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "House of Rayve",
  alternateName: ["RAYVE", "houseofrayve", "houseofrayve.com"],
  url: `${siteUrl}/`,
};

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "RAYVE Sunglasses — Premium Sunglasses in India | House of Rayve", template: "%s · RAYVE" },
  description: DESCRIPTION,
  applicationName: "RAYVE",
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "any" }, { url: "/brand/favicon.png", type: "image/png", sizes: "128x128" }],
    apple: "/apple-touch-icon.png",
  },
  // Default share preview (WhatsApp, Instagram, X…); product pages use their own photo
  openGraph: {
    type: "website",
    siteName: "House of Rayve",
    title: "RAYVE Sunglasses — Premium Sunglasses in India",
    description: DESCRIPTION,
    images: [{ url: "/images/og-rayve.jpg", width: 1200, height: 630, alt: "RAYVE Nobel, Bravo and Fiero sunglasses" }],
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${michroma.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([ORG_LD, SITE_LD]) }} />
        <ToastProvider>
          <WishlistProvider>
            <CartProvider>{children}</CartProvider>
          </WishlistProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
