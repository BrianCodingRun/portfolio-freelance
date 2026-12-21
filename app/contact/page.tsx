import { Spacing } from "@/components/Spacing";
import { buildMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import ContactSection from "./_contact/ContactSection";
import HeroContact from "./_contact/HeroContact";

export const metadata: Metadata = buildMetadata({
  title: "Contact : parlons de votre projet web à La Réunion",
  description:
    "Un projet de site web ou d'application à La Réunion ? Écrivez-moi ou réservez un premier échange en ligne pour en discuter.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <Spacing size="sm" />
      <HeroContact />
      <Spacing size="sm" />
      <ContactSection />
      <Spacing size="sm" />
    </>
  );
}
