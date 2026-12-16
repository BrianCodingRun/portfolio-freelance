import {
  Gauge,
  Lightbulb,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";

export type WhyMeItem = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  /** Chiffre ou indicateur mis en avant */
  stat: { value: string; label: string };
  /** Preuve concrète */
  proof: string;
  /** Valeur apportée, en mots-clés (affichés en monospace) */
  tags: string;
};

export const whyMeData: WhyMeItem[] = [
  {
    id: "interlocuteur-unique",
    icon: Users,
    title: "Un interlocuteur unique, du début à la fin",
    description:
      "Tu échanges directement avec Brian, le développeur qui conçoit et réalise ton projet. Aucun intermédiaire, aucune délégation : une relation directe et humaine à chaque étape.",
    stat: { value: "1", label: "interlocuteur" },
    proof: "Brian assure personnellement les échanges et le développement.",
    tags: "Proximité · Simplicité · Continuité",
  },
  {
    id: "comprendre-avant-de-developper",
    icon: Lightbulb,
    title: "Comprendre avant de développer",
    description:
      "Chaque projet commence par une véritable réflexion sur ton activité, tes besoins et tes objectifs. L’idée n’est pas de vendre une solution toute faite, mais de construire celle qui répond réellement à tes attentes.",
    stat: {
      value: "4",
      label: "étapes : découverte, analyse, proposition et validation",
    },
    proof: "Une méthode de travail structurée avant le développement.",
    tags: "Pertinence · Adaptation",
  },
  {
    id: "technique-au-service-du-projet",
    icon: Gauge,
    title: "La technique au service du projet",
    description:
      "Les choix technologiques ne sont pas dictés par les tendances, mais par les besoins réels du projet. Performance, architecture et maintenabilité font partie de la réflexion.",
    stat: { value: "Lighthouse", label: "& Core Web Vitals" },
    proof: "Démonstrations de réalisations et résultats de tests techniques.",
    tags: "Performance · Évolutivité",
  },
  {
    id: "rigueur",
    icon: ShieldCheck,
    title: "De la rigueur à chaque étape du projet",
    description:
      "Chaque réalisation fait l’objet d’une attention particulière, de la conception aux vérifications finales. Le travail ne s’arrête pas à l’écriture du code : il faut aussi s’assurer que le résultat fonctionne correctement.",
    stat: {
      value: "Tests",
      label: "automatisés, fonctionnels et multi-écrans",
    },
    proof: "Résultats de tests et démonstrations concrètes.",
    tags: "Soin · Fiabilité · Vérifié avant livraison",
  },
];
