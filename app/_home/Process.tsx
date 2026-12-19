import Section from "@/components/Section";
import Subtitle from "@/components/Subtitle";
import Title from "@/components/Title";
import { Separator } from "@/components/ui/separator";
import {
  ArrowUpRight,
  Check,
  CodeXml,
  FileText,
  MessagesSquare,
  Rocket,
} from "lucide-react";
import Link from "next/link";

const steps = [
  {
    number: "01",
    title: "Discutons de votre projet",
    description:
      "Nous échangeons sur vos besoins, vos objectifs et les fonctionnalités nécessaires à votre projet.",
    perk: "Gratuit & sans engagement",
    icon: MessagesSquare,
  },
  {
    number: "02",
    title: "Une proposition adaptée",
    description: "Vous recevez un devis clair, détaillé et personnalisé.",
    perk: "Sous 48h",
    icon: FileText,
  },
  {
    number: "03",
    title: "Place au développement",
    description:
      "Je réalise votre site ou application avec des points réguliers pour suivre son avancement.",
    perk: "Points hebdomadaires",
    icon: CodeXml,
  },
  {
    number: "04",
    title: "Votre projet prend vie",
    description:
      "Votre projet est livré, optimisé et prêt à accueillir vos premiers utilisateurs.",
    perk: "Support inclus",
    icon: Rocket,
  },
];

export default function Process() {
  return (
    <Section className="xl:max-w-5xl">
      <div className="mb-12 mx-auto max-w-3xl text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Separator
            orientation="horizontal"
            className="bg-primary data-horizontal:w-10 data-horizontal:h-0.5"
          />
          <span className="max-sm:text-xs 2xl:text-lg text-base text-primary uppercase tracking-widest font-semibold">
            Mon accompagnement
          </span>
          <Separator
            orientation="horizontal"
            className="bg-primary data-horizontal:w-10 data-horizontal:h-0.5"
          />
        </div>

        <Title
          level={2}
          className="max-sm:text-3xl 2xl:text-3xl text-5xl text-neutral-800 dark:text-zinc-200 md:leading-snug leading-tight md:max-w-lg md:mx-auto"
        >
          Votre projet, <span className="text-primary">étape par étape.</span>
        </Title>

        <Subtitle className="max-sm:text-lg 2xl:text-xl text-xl leading-relaxed sm:max-w-lg sm:mx-auto">
          De notre premier échange à la mise en ligne, je vous accompagne avec
          une méthode claire, transparente et adaptée à vos besoins.
        </Subtitle>
      </div>

      <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
        {steps.map((step) => {
          const Icon = step.icon;

          return (
            <article
              key={step.number}
              className="group flex min-h-64 flex-col border border-border rounded-sm p-6 transition-colors duration-300 hover:border-primary/50 sm:p-8"
            >
              <div className="mb-5 sm:mb-10 flex items-start justify-between">
                <span className="text-xs font-medium tracking-[0.2em] text-primary">
                  {step.number}
                </span>

                <Icon
                  aria-hidden="true"
                  className="size-7 text-primary"
                  strokeWidth={1.5}
                />
              </div>

              <h3 className="mb-4 text-xl font-semibold text-foreground sm:text-2xl">
                {step.title}
              </h3>

              <p className="mb-8 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
                {step.description}
              </p>

              <div className="mt-auto flex items-center gap-2 border-t border-border pt-5 text-sm text-primary">
                <Check aria-hidden="true" className="size-4 shrink-0" />
                <span>{step.perk}</span>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">
          Une idée en tête ? Échangeons sur votre projet, sans engagement.
        </p>

        <Link
          href="/contact"
          className="inline-flex items-center gap-2 border border-primary rounded-sm px-5 py-3 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          Discuter de mon projet
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </Section>
  );
}
