"use client";

import Section from "@/components/Section";
import Subtitle from "@/components/Subtitle";
import Title from "@/components/Title";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import Logo from "@/public/assets/nexmyr_logo.svg";
import {
  ArrowRight,
  Calendar,
  Construction,
  Globe,
  ScanEye,
} from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <Section className="relative isolate py-10 md:py-16">
      {/* ── ÉLÉMENT DÉCORATIF ── */}
      <Logo
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -bottom-32 -z-10 hidden h-125 w-125 opacity-[0.04] dark:opacity-[0.02] md:block"
      />

      {/* ── CONTENU PRINCIPAL ── */}
      <div className="relative z-10 flex w-full flex-col items-start gap-2 border-l-6 border-primary pl-5 md:max-w-5xl md:gap-4 md:pl-8">
        {/* IDENTITÉ */}
        <div className="flex flex-col items-start gap-3">
          <Badge
            variant="secondary"
            className="hidden text-sm font-normal md:inline-flex"
          >
            Sites • Applications • Accompagnement & Suivi — La Réunion
          </Badge>

          <Badge variant="outline" className="text-xs font-normal md:hidden">
            Accompagnement & Suivi — La Réunion
          </Badge>

          {/* TITRE */}
          <Title
            level={1}
            className="max-w-4xl text-2xl font-extrabold uppercase leading-[0.98] tracking-tight text-neutral-800 dark:text-zinc-300 sm:text-4xl md:text-5xl lg:text-5xl"
          >
            Du site web <span className="text-primary">sur-mesure</span> à
            l’application métier.
          </Title>
        </div>

        {/* ACCROCHE */}
        <Subtitle className="max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
          Je créé des sites web moderne sur-mesure pour l'acquisition de
          nouveaux clients, des applications métiers pour automatiser vos tâches
          et processus métier de votre entreprise afin de gagner en temps et
          productivité.
        </Subtitle>

        {/* AUDIT DE SITE */}
        <div className="w-full max-w-2xl space-y-3 border-2 border-secondary-foreground bg-secondary p-4 rounded-sm">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <ScanEye className="size-4" />
              <h2 className="text-lg font-semibold tracking-tight">
                Ton site mérite un regard neuf.
              </h2>
            </div>

            <p className="text-sm text-muted-foreground">
              Soumets l'adresse de ton site. Je prendrai le temps de l'analyser
              personnellement et te partagerai mes recommandations sous 48h
              ouvrées.
            </p>
          </div>

          <form
            action="/audit"
            method="GET"
            className="flex w-full flex-col gap-2 sm:flex-row"
          >
            <Field className="min-w-0 flex-1 gap-1">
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
                  placeholder="https://tonsite.fr"
                  autoComplete="url"
                  required
                  className="h-12 pl-10 border-secondary-foreground"
                />
                <Button
                  type="submit"
                  size="lg"
                  className="max-sm:hidden absolute right-0 top-1/2 size-4 -translate-y-1/2 h-12 min-w-44 shrink-0 gap-2"
                >
                  Demander un audit
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
              </div>
            </Field>
            <Button
              type="submit"
              className="hidden max-sm:inline-flex size-12 w-full shrink-0 gap-2"
            >
              Demander un audit
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </form>

          <p className="text-xs text-muted-foreground">
            Un premier regard sur les performances, le SEO et l’expérience
            utilisateur de ton site.
          </p>
        </div>

        {/* CTA SECONDAIRES */}
        <div className="flex w-full flex-col mt-4 items-start gap-3 sm:w-auto sm:flex-row sm:items-center">
          <Link
            href="/projects"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "w-full justify-center shadow-none sm:w-auto",
            )}
          >
            <Construction className="size-4" aria-hidden="true" />
            Découvrir mes projets
          </Link>

          <Link
            href="https://calendly.com/nexmyr/premier-echange"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ variant: "ghost", size: "lg" }),
              "w-full justify-center sm:w-auto",
            )}
          >
            <Calendar className="size-4" aria-hidden="true" />
            Parlons-en
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </Section>
  );
}
