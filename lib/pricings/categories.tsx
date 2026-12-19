import Link from "next/link";

export type PricingBenefit = {
  title: string;
  description: string;
};

export type PricingBenefitsConfig = {
  eyebrow: string;
  heading: React.ReactNode;
  description: string;
  items: PricingBenefit[];
};

export type PricingComparisonValue = boolean | string;

export type PricingComparisonRow = {
  label: string;
  values: PricingComparisonValue[];
};

export type PricingComparisonContent = {
  eyebrow: string;
  heading: React.ReactNode;
  description: string;
  footnote?: React.ReactNode;
};

export type PricingComparisonConfig = PricingComparisonContent & {
  columns: string[];
  rows: PricingComparisonRow[];
};

export type PricingCtaConfig = {
  eyebrow: string;
  heading: string;
  description: string;
  buttonLabel: string;
};

export const pricingCategories = {
  "sites-web": {
    category: "pack",
    breadcrumbLabel: "Sites web",
    title: "Création de sites web",
    heading: (
      <>
        Votre activité mérite un site à{" "}
        <span className="text-primary">sa hauteur.</span>
      </>
    ),
    description:
      "Des sites web professionnels, performants et adaptés à vos objectifs. De la simple vitrine à une expérience entièrement sur mesure.",

    seo: {
      title: "Création de sites web à La Réunion",
      description:
        "Découvrez les offres de création de sites web de Nexmyr : site vitrine, site professionnel et développement sur mesure à La Réunion.",
    },
    benefits: {
      eyebrow: "Pourquoi un site web ?",
      heading: (
        <>
          Vos clients vous cherchent{" "}
          <span className="text-primary">déjà en ligne.</span>
        </>
      ),
      description:
        "Avant d'appeler, de réserver ou de passer vous voir, beaucoup de futurs clients vérifient qui vous êtes sur Internet. Un site clair répond à leurs questions à votre place, même quand vous êtes en rendez-vous, sur un chantier ou en week-end.",
      items: [
        {
          title: "Soyez trouvé au bon moment",
          description:
            "Quelqu'un cherche « carreleur à Saint-Pierre » ou « gîte à Cilaos » : votre site est là pour répondre, jour et nuit, sans que vous ayez à décrocher.",
        },
        {
          title: "Rassurez avant le premier appel",
          description:
            "Vos services, vos réalisations, vos avis : le visiteur sait à qui il a affaire. Quand il vous contacte, il est déjà à moitié convaincu.",
        },
        {
          title: "Un chemin simple vers le contact",
          description:
            "Un bouton pour appeler, un formulaire de devis, un lien de rendez-vous : chaque page mène à une action, jamais à une impasse.",
        },
        {
          title: "Gagnez du temps au quotidien",
          description:
            "Moins de questions répétées au téléphone, des demandes mieux préparées, et une adresse unique à mettre sur vos cartes de visite, flyers et réseaux.",
        },
      ],
    },
    comparison: {
      eyebrow: "Comparer les formules",
      heading: (
        <>
          Quelle formule pour{" "}
          <span className="text-primary">votre projet ?</span>
        </>
      ),
      description:
        "Comparez les fonctionnalités de mes différentes formules et trouvez celle qui correspond le mieux à votre projet.",
      footnote: (
        <>
          ** Le support technique continu, les mises à jour de sécurité et les
          sauvegardes sont disponibles via mes{" "}
          <Link
            href="/pricings/maintenance"
            className="underline underline-offset-4 transition-colors hover:text-foreground"
          >
            forfaits de maintenance mensuels
          </Link>{" "}
          (sans engagement).
        </>
      ),
    },
    cta: {
      eyebrow: "Passons à l'action",
      heading: "Un projet en tête ?",
      description:
        "Vous avez une idée de site web ? Échangeons sur vos besoins et donnons-lui vie ensemble.",
      buttonLabel: "Échangeons sur votre projet",
    },
  },

  applications: {
    category: "app",
    breadcrumbLabel: "Applications",
    title: "Développement d'applications",
    heading: (
      <>
        Des applications pensées pour{" "}
        <span className="text-primary">vos ambitions.</span>
      </>
    ),
    description:
      "Des applications web et mobiles conçues pour simplifier vos processus, répondre à vos besoins métier et accompagner votre croissance.",

    seo: {
      title: "Développement d'applications",
      description:
        "Découvrez les prestations de développement d'applications web et mobiles sur mesure proposées par Nexmyr.",
    },
    benefits: {
      eyebrow: "Pourquoi une application ?",
      heading: (
        <>
          Des outils pensés pour{" "}
          <span className="text-primary">vous simplifier la vie.</span>
        </>
      ),
      description:
        "Certaines activités ont des besoins auxquels les outils classiques ne répondent pas toujours. Une application sur mesure permet de simplifier votre organisation, d'automatiser certaines tâches et de développer de nouveaux services.",
      items: [
        {
          title: "Gagnez du temps",
          description:
            "Automatisez les tâches répétitives et consacrez davantage de temps à votre activité.",
        },
        {
          title: "Simplifiez votre organisation",
          description:
            "Centralisez vos informations et facilitez la gestion quotidienne de votre entreprise.",
        },
        {
          title: "Offrez de nouveaux services",
          description:
            "Proposez à vos clients une expérience adaptée à leurs besoins, sur le web ou sur mobile.",
        },
        {
          title: "Évoluez à votre rythme",
          description:
            "Développez une solution conçue pour accompagner les évolutions de votre activité.",
        },
      ],
    },
    cta: {
      eyebrow: "Passons à l'action",
      heading: "Un projet en tête ?",
      description:
        "Une application à imaginer ou à développer ? Parlons de vos objectifs pour construire une solution qui vous ressemble.",
      buttonLabel: "Échangeons sur votre projet",
    },
  },

  maintenance: {
    category: "maintenance",
    breadcrumbLabel: "Maintenance",
    title: "Maintenance de sites web",
    heading: (
      <>
        Votre site entre de <span className="text-primary">bonnes mains.</span>
      </>
    ),
    description:
      "Un accompagnement régulier pour maintenir votre site performant, sécurisé et disponible.",

    seo: {
      title: "Maintenance de sites web",
      description:
        "Découvrez les forfaits de maintenance de Nexmyr pour assurer la sécurité, les mises à jour et le bon fonctionnement de votre site web.",
    },
    benefits: {
      eyebrow: "Pourquoi entretenir votre site ?",
      heading: (
        <>
          Un site oublié finit par{" "}
          <span className="text-primary">coûter des clients.</span>
        </>
      ),
      description:
        "Une fois en ligne, un site continue de vivre : les outils sur lesquels il repose évoluent, des failles sont corrigées, un certificat expire, une page cesse de s'afficher. Sans suivi, on s'en aperçoit souvent quand un client vous le signale. La maintenance vous évite ce scénario.",
      items: [
        {
          title: "Des mises à jour sans surprise",
          description:
            "Les composants de votre site sont mis à jour régulièrement pour corriger les failles connues, sans casser ce qui fonctionne.",
        },
        {
          title: "Des sauvegardes sur lesquelles compter",
          description:
            "Une erreur, un piratage, une mauvaise manipulation : votre site peut être restauré rapidement au lieu de repartir de zéro.",
        },
        {
          title: "Un problème repéré avant vos clients",
          description:
            "Page qui ne s'affiche plus, formulaire en panne, certificat expiré : je surveille et j'interviens avant que vous ne perdiez des demandes.",
        },
        {
          title: "Un interlocuteur qui connaît votre site",
          description:
            "Un texte à changer, une photo à ajouter, une question : vous écrivez à la personne qui l'a construit, pas à un support anonyme.",
        },
      ],
    },
    comparison: {
      eyebrow: "Comparer les formules",
      heading: (
        <>
          Quel accompagnement pour{" "}
          <span className="text-primary">votre site ?</span>
        </>
      ),
      description:
        "Comparez les prestations incluses dans mes formules de maintenance et choisissez l'accompagnement adapté aux besoins de votre site.",
    },
    cta: {
      eyebrow: "Parlons de votre site",
      heading: "Votre site mérite de l'attention.",
      description:
        "Confiez-moi la maintenance de votre site et concentrez-vous sereinement sur votre activité.",
      buttonLabel: "Discutons de votre site",
    },
  },
} as const satisfies Record<
  string,
  {
    category: "pack" | "app" | "maintenance";
    breadcrumbLabel: string;
    title: string;
    heading: React.ReactNode;
    description: string;
    benefits: PricingBenefitsConfig;
    seo: {
      title: string;
      description: string;
    };
    comparison?: PricingComparisonContent;
    cta: PricingCtaConfig;
  }
>;

export type PricingSlug = keyof typeof pricingCategories;

export type PricingCategoryConfig = (typeof pricingCategories)[PricingSlug];

export function isPricingSlug(slug: string): slug is PricingSlug {
  return Object.prototype.hasOwnProperty.call(pricingCategories, slug);
}
