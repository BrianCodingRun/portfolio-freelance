import { whyMeData } from "@/app/data/whyMeData";
import Column from "@/components/Column";
import Section from "@/components/Section";
import Subtitle from "@/components/Subtitle";
import Title from "@/components/Title";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import WhyMeCard from "./components/WhyMeCard";

export default function WhyMe() {
  return (
    <Section className="xl:max-w-7xl">
      <Column>
        <div className="grid w-full items-start gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
          {/* ── COLONNE GAUCHE : message + CTA ── */}
          <div className="lg:sticky lg:top-28">
            <p className="flex md:items-center items-start md:flex-row flex-col-reverse md:gap-3 gap-1 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              <span
                aria-hidden="true"
                className="h-px w-20 md:w-8 bg-primary"
              />
              Nexmyr·Un seul interlocuteur
            </p>

            {/* &nbsp; évite que le « ? » passe seul à la ligne */}
            <Title
              level={2}
              className="mt-6 text-balance text-4xl font-semibold tracking-tight text-neutral-800 dark:text-zinc-200 md:text-5xl xl:text-6xl"
            >
              Pourquoi me <span className="text-primary">choisir&nbsp;?</span>
            </Title>

            <Subtitle className="mt-6 max-w-xl text-base text-muted-foreground md:text-lg">
              Confier ton site web ou ton application à{" "}
              <strong className="font-semibold text-foreground">Nexmyr</strong>,
              c’est travailler directement avec un développeur indépendant à
              l’écoute de tes enjeux — sans intermédiaire, sans jargon opaque et
              avec un vrai souci du détail.
            </Subtitle>

            <dl className="mt-8 max-w-xl space-y-1 border-t pt-6 font-mono text-xs leading-relaxed text-muted-foreground">
              <div>
                <dt className="inline font-semibold text-primary">Base : </dt>
                <dd className="inline">
                  La Réunion & accompagnement à distance
                </dd>
              </div>
              <div>
                <dt className="inline font-semibold text-primary">
                  Domaines :{" "}
                </dt>
                <dd className="inline">
                  Sites vitrines, boutique en ligne, applications web, suivi &
                  maintenance
                </dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="https://calendly.com/nexmyr/premier-echange"
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "w-full justify-center gap-2 sm:w-auto",
                )}
              >
                Échanger sur ton projet
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>

              <Link
                href="/projects"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "w-full justify-center shadow-none sm:w-auto",
                )}
              >
                Voir les réalisations
              </Link>
            </div>
          </div>

          {/* ── COLONNE DROITE : 4 cartes ── */}
          <ul className="grid gap-2 sm:grid-cols-2">
            {whyMeData.map((item, index) => (
              <li key={item.id}>
                <WhyMeCard item={item} index={index} />
              </li>
            ))}
          </ul>
        </div>
      </Column>
    </Section>
  );
}
