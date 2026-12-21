import { Spacing } from "@/components/Spacing";
import { getActivePricings } from "@/lib/api/pricings";
import { buildMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import FaqPricingPage from "./_pricing/FaqPricingPage";
import HeroPricing from "./_pricing/HeroPricing";
import PricingCategories from "./_pricing/PricingCategories";
import ProcessProject from "./_pricing/ProcessProject";
import WhySection from "./_pricing/WhySection";

export const metadata: Metadata = buildMetadata({
  title: "Tarifs site web et application à La Réunion",
  description:
    "Tarifs de création de site web, de développement d'applications et de maintenance : prix et délais affichés, devis pour les projets sur mesure.",
  path: "/pricings",
});

export default async function PricingPage() {
  const pricings = await getActivePricings();
  return (
    <>
      {/* HERO */}
      <HeroPricing />
      {/* PRICING CATEGORIES */}
      <PricingCategories pricings={pricings} />
      {/* PROCESS */}
      <ProcessProject />
      {/* SPACING */}
      <Spacing size="sm" />
      {/* WHY */}
      <WhySection />
      {/* FAQ */}
      <FaqPricingPage />
      {/* SPACING */}
      <Spacing size="sm" />
    </>
  );
}
