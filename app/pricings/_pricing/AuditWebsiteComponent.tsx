import Column from "@/components/Column";
import Section from "@/components/Section";
import Subtitle from "@/components/Subtitle";
import Title from "@/components/Title";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
  ArrowRight,
  Clock,
  Gauge,
  Globe,
  MousePointerClick,
  ScanEye,
  Search,
  ShieldCheck,
} from "lucide-react";

const AUDIT_POINTS = [
  { icon: Gauge, title: "Performances", text: "Vitesse et Core Web Vitals" },
  { icon: Search, title: "SEO", text: "Visibilité sur Google" },
  {
    icon: MousePointerClick,
    title: "Expérience utilisateur",
    text: "Mobile et parcours de contact",
  },
];

export default function AuditWebsiteComponent() {
  return (
    <Section className="relative xl:max-w-7xl">
      {/* Séparateur avec la section du dessus */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-transparent via-primary/40 to-transparent"
      />

      <Column>
        <div className="py-8 text-center md:py-12">
          {/* LABEL */}
          <div className="mb-4 flex items-center justify-center gap-2">
            <Separator
              orientation="horizontal"
              className="bg-primary data-horizontal:h-0.5 data-horizontal:w-10"
            />
            <span className="max-sm:text-xs 2xl:text-lg text-base text-primary uppercase tracking-widest font-semibold">
              Refonte de site web
            </span>
            <Separator
              orientation="horizontal"
              className="bg-primary data-horizontal:h-0.5 data-horizontal:w-10"
            />
          </div>

          {/* TITLE */}
          <Title
            level={2}
            className="max-sm:text-3xl 2xl:text-3xl text-5xl font-bold text-neutral-800 dark:text-zinc-200 md:leading-snug leading-tight max-w-lg mx-auto"
          >
            Refonte partielle ou intégrale de{" "}
            <span className="text-primary">votre site web.</span>
          </Title>

          {/* DESCRIPTION */}
          <Subtitle className="mx-auto sm:max-w-lg">
            Site lent, daté ou qui ne convertit plus ? Je pars de l’existant et
            je ne refais que ce qui est nécessaire.
          </Subtitle>

          {/* POINTS DE VALEUR : 3 colonnes sur desktop, empilés sur mobile */}
          <ul className="mx-auto mt-10 grid max-w-2xl gap-6 sm:grid-cols-3">
            {AUDIT_POINTS.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex flex-col items-center gap-3">
                <span className="flex size-12 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-semibold text-neutral-800 dark:text-zinc-200">
                    {title}
                  </p>
                  <p className="text-sm text-muted-foreground">{text}</p>
                </div>
              </li>
            ))}
          </ul>

          {/* CARTE D'AUDIT */}
          <div className="relative mx-auto mt-12 max-sm:w-11/12 md:w-full max-w-2xl text-left">
            {/* Halo décoratif */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 -z-10 rounded-[2rem] bg-primary/10 blur-3xl"
            />

            <div className="space-y-5 rounded-sm border border-primary/30 bg-secondary/60 p-6 shadow-lg backdrop-blur sm:p-8">
              {/* Badge délai */}
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                <Clock className="size-3.5" aria-hidden="true" />
                Réponse sous 48h ouvrées
              </span>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <ScanEye className="size-5 text-primary" aria-hidden="true" />
                  <h3 className="text-xl font-semibold tracking-tight">
                    Ton site mérite un regard neuf.
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Je l’analyse personnellement et je te partage mes
                  recommandations concrètes : les points bloquants et les 3
                  priorités à traiter en premier.
                </p>
              </div>

              <form
                action="/audit-sites-web"
                method="GET"
                className="flex w-full flex-col gap-1 sm:flex-row"
              >
                <Field className="min-w-0 flex-1">
                  <FieldLabel htmlFor="website-url" className="sr-only">
                    Adresse de ton site web
                  </FieldLabel>

                  <div className="relative">
                    <Globe
                      aria-hidden="true"
                      className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                    />
                    <Input
                      id="website-url"
                      name="url"
                      type="url"
                      placeholder="https://votresite.fr"
                      autoComplete="url"
                      required
                      className="h-12 border-secondary-foreground/30 bg-background/60 pl-10 focus-visible:border-primary"
                    />
                  </div>
                </Field>

                <Button
                  type="submit"
                  size="lg"
                  className="h-12 w-full shrink-0 gap-2 sm:w-auto"
                >
                  Demander mon audit
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
              </form>

              {/* Réassurance */}
              <p className="flex items-center gap-2 text-xs text-muted-foreground">
                <ShieldCheck
                  className="size-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                Gratuit et sans engagement. Ton adresse n'est utilisée que pour
                réaliser l'audit.
              </p>
            </div>
          </div>
        </div>
      </Column>
    </Section>
  );
}
