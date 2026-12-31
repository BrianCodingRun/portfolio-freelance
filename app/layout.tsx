import { SiteAnnouncements } from "@/components/announcements/SiteAnnouncements";
import ClientProviders from "@/components/ClientProviders";
import Footer from "@/components/Footer";
import { Header } from "@/components/Header";
import { LegalBar } from "@/components/maintenance/LegalBar";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { getClosedHeader, LEGAL } from "@/lib/maintenance/closed";
import "maplibre-gl/dist/maplibre-gl.css";
import { Metadata } from "next";
import { Outfit, Syne } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-default",
  display: "swap",
});

const atkinsonMono = localFont({
  src: [
    {
      path: "../assets/fonts/AtkinsonHyperlegibleMono-VariableFont_wght.ttf",
      weight: "200 800",
      style: "normal",
    },
    {
      path: "../assets/fonts/AtkinsonHyperlegibleMono-Italic-VariableFont_wght.ttf",
      weight: "200 800",
      style: "italic",
    },
  ],
  variable: "--font-mono",
  display: "swap",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nexmyr.com"),

  title: {
    template: "%s | Nexmyr",
    default: "Nexmyr - Sites web sur-mesure et applications à La Réunion",
  },
  description:
    "Création de sites vitrine, boutiques en ligne, applications web et logiciels métier pour les TPE, PME et indépendants à La Réunion.",

  openGraph: {
    siteName: "Nexmyr",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Nexmyr - Sites web sur-mesure et applications à La Réunion",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    images: ["/og-image.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://nexmyr.com/#website",
      name: "Nexmyr",
      url: "https://nexmyr.com",
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://nexmyr.com/#organization",
      name: "Nexmyr",
      url: "https://nexmyr.com",
      description:
        "Création de sites web sur-mesure et d'applications à La Réunion",
      areaServed: "La Réunion",
      // address : à aligner avec ta fiche Google (voir point 4)
      founder: {
        "@type": "Person",
        name: "Brian Coupama",
        jobTitle: "Développeur web freelance",
      },
      sameAs: [
        "https://www.linkedin.com/company/nexmyr",
        "https://www.instagram.com/nexmyr_officiel",
        "https://x.com/nexmyr_officiel",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        email: "contact@nexmyr.com",
        areaServed: "RE",
        availableLanguage: "fr",
      },
    },
  ],
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  // Site fermé : ni menu, ni bandeau, ni pied de page vers des pages closes.
  const closed = await getClosedHeader();

  return (
    <html
      lang="fr"
      className={`${syne.variable} ${outfit.variable} ${atkinsonMono.variable} min-h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        data-site-closed={closed ? "" : undefined}
        className="min-h-full bg-background antialiased font-default"
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <TooltipProvider>
            {closed ? (
              <>
                {closed === LEGAL && (
                  <>
                    <ClientProviders />
                    <LegalBar />
                  </>
                )}
                <main>{children}</main>
              </>
            ) : (
              <>
                <ClientProviders />
                {/* Sur téléphone, le bandeau défile avec la page : il prendrait
                trop de place à côté du menu. */}
                <div className="max-lg:contents lg:sticky lg:top-0 lg:z-30">
                  <SiteAnnouncements />
                  <div className="max-lg:sticky max-lg:top-0 max-lg:z-30">
                    <Header />
                  </div>
                </div>
                <main>{children}</main>
                <Footer />
              </>
            )}
          </TooltipProvider>
        </ThemeProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd),
          }}
        />
      </body>
    </html>
  );
}
