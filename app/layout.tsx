import { SiteBanner } from "@/components/banner/SiteBanner";
import ClientProviders from "@/components/ClientProviders";
import Footer from "@/components/Footer";
import { Header } from "@/components/Header";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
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
    template:
      "%s | Nexmyr - Créateur de sites web sur-mesure et d'applications à La Réunion",
    default:
      "Nexmyr - Créateur de sites web sur-mesure et d'applications à La Réunion",
  },

  keywords: [
    "creation sites web reunion",
    "creation applications reunion",
    "developpeur web freelance reunion",
    "refonte site web reunion",
    "maintenance et suivi site web et application",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    siteName:
      "Nexmyr - Créateur de sites web sur-mesure et d'applications à La Réunion",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Nexmyr - Créateur de sites web sur-mesure et d'applications à La Réunion",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Nexmyr - Créateur de sites web sur-mesure et d'applications à La Réunion",
    description:
      "Création de sites internet performants, applications web et solutions sur mesure pour les PME et indépendants à La Réunion.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${syne.variable} ${outfit.variable} ${atkinsonMono.variable} min-h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-background antialiased font-default">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <TooltipProvider>
            <ClientProviders />
            <div className="sticky top-0 left-0 right-0 bottom-0 w-full z-30">
              <SiteBanner />
              <Header />
            </div>
            <main>{children}</main>
            <Footer />
          </TooltipProvider>
        </ThemeProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              name: "Nexmyr - Créateur de solution web sur mesure",
              url: "https://nexmyr.com",
              address: {
                "@type": "PostalAddress",
                streetAddress: "47 rue Vivienne",
                postalCode: "75002",
                addressLocality: "Paris",
                addressCountry: "FR",
              },
              areaServed: "La Réunion",
              founder: {
                "@type": "Person",
                name: "Brian Coupama",
              },
              employee: {
                "@type": "Person",
                name: "Brian Coupama",
                jobTitle: "Développeur web freelance",
              },
              numberOfEmployees: {
                "@type": "QuantitativeValue",
                value: 1,
              },
              sameAs: [
                "https://www.linkedin.com/company/nexmyr",
                "https://www.instagram.com/nexmyr_officiel",
                "https://x.com/nexmyr_officiel",
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}
