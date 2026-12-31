import Section from "@/components/Section";
import { getProfile } from "@/lib/api/user";
import { getAllChapters, getConclusion } from "@/lib/journey";
import { buildMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import BentoJourney from "./_journey/BentoJourney";
import HeroJourney from "./_journey/HeroJourney";

export const metadata: Metadata = buildMetadata({
  title: "Brian Coupama, développeur web à La Réunion",
  description:
    "Brian Coupama, développeur web freelance à La Réunion : mon parcours, de 2011 à 2026, fait de pauses, de rebonds et d'une vocation trouvée en chemin.",
  path: "/journey",
  image: "/assets/avatar/profile.webp",
  imageAlt: "Brian Coupama, développeur web freelance à La Réunion",
});

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Brian Coupama",
  jobTitle: "Développeur web freelance",
  url: "https://nexmyr.com/journey",
  worksFor: {
    "@type": "Organization",
    name: "Nexmyr",
    url: "https://nexmyr.com",
  },
  sameAs: [
    "https://github.com/BrianCodingRun",
    // ajoute ici ton profil LinkedIn personnel s'il existe
  ],
};

export const revalidate = 60;

export default async function JourneyIndexPage() {
  const { photo } = await getProfile();
  const chapters = getAllChapters();
  const conclusion = getConclusion();

  return (
    <Section className="relative bg-background text-foreground">
      {/* HERO JOURNEY */}
      <HeroJourney photo={photo} />
      {/* BENTO GRID JOURNEY */}
      <BentoJourney chapters={chapters} conclusion={conclusion} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
    </Section>
  );
}
