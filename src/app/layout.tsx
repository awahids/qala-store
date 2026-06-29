import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from "@/context/AuthContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";
import { getNavigationData } from "@/lib/queries";
import { absoluteUrl, siteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Qala Store | Semua Kebutuhan F&B & HORECA dalam Satu Tempat",
  description:
    "Sirup premium, bubuk, saus, biji kopi, dan peralatan barista untuk kafe, restoran, dan rumahan. Original, bergaransi, gratis ongkir.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Qala Store | Semua Kebutuhan F&B & HORECA dalam Satu Tempat",
    description:
      "Supplier bahan minuman HORECA: sirup premium, bubuk, saus, biji kopi, dan peralatan barista untuk kafe dan restoran.",
    url: "/",
    siteName: "Qala Store",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Qala Store | Semua Kebutuhan F&B & HORECA dalam Satu Tempat",
    description:
      "Sirup premium, bubuk, saus, biji kopi, dan peralatan barista untuk kafe, restoran, dan rumahan.",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Qala Store",
  url: siteUrl,
  logo: absoluteUrl("/icon.svg"),
  sameAs: ["https://wa.me/628118003357"],
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { categories, brands, featured } = await getNavigationData();

  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
      </head>
      <body className="font-sans" suppressHydrationWarning>
        <AuthProvider>
          <CartProvider>
            <Navbar categories={categories} brands={brands} featured={featured} />
            <main className="min-h-screen pb-20 lg:pb-0">{children}</main>
            <Footer />
            <BottomNav />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
