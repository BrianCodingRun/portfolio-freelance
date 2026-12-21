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
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <Section className="relative isolate py-10 md:py-12">
      {/* ── ÉLÉMENT DÉCORATIF ── */}
      <Logo
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -bottom-32 -z-10 hidden h-125 w-125 opacity-[0.04] dark:opacity-[0.02] md:block"
      />

      {/* ── CONTENU PRINCIPAL ── */}
      <div className="relative z-10 flex w-full flex-col items-start md:border-l-6 border-primary md:max-w-5xl md:gap-6 md:pl-8">
        {/* IDENTITÉ */}
        <div className="flex flex-col items-start gap-3">
          <Badge
            variant="secondary"
            className="hidden text-sm font-normal md:inline-flex"
          >
            Développeur web freelance · TPE, PME & associations — La Réunion
          </Badge>

          <Badge variant="outline" className="text-xs font-normal md:hidden">
            Développeur web freelance — La Réunion
          </Badge>

          {/* TITRE : text-balance évite le « À » orphelin en fin de ligne */}
          <Title
            level={1}
            className="md:max-w-4xl text-balance text-[26px] font-extrabold uppercase max-sm:leading-8 md:leading-[0.98] tracking-tight text-neutral-800 dark:text-zinc-300 sm:text-4xl md:text-5xl xl:text-6xl"
          >
            Du site web <span className="text-primary">sur-mesure</span> à
            l'application métier.
          </Title>
        </div>

        {/* ACCROCHE */}
        <Subtitle className="max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
          Développeur web freelance à La Réunion, je crée des sites web modernes
          et sur-mesure pour attirer de nouveaux clients, ainsi que des
          applications métier pour automatiser vos tâches et gagner en temps et
          en productivité.
        </Subtitle>

        {/* CTA : l'action principale d'abord, bien visible */}
        <div className="flex w-full flex-col items-start gap-3 sm:w-auto sm:flex-row sm:items-center max-sm:pb-4">
          <Link
            href="https://calendly.com/nexmyr/premier-echange"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ size: "lg" }),
              "w-full justify-center gap-2 sm:w-auto",
            )}
          >
            <Calendar className="size-4" aria-hidden="true" />
            Parlons de votre projet
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>

          <Link
            href="/projects"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "w-full justify-center gap-2 shadow-none sm:w-auto",
            )}
          >
            <Construction className="size-4" aria-hidden="true" />
            Découvrir mes projets
          </Link>
        </div>

        {/* AUDIT DE SITE : lead magnet compact, plus léger visuellement */}
        <div className="w-full max-w-2xl space-y-3 rounded-lg border border-secondary-foreground/20 bg-secondary/60 p-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <ScanEye className="size-4" aria-hidden="true" />
              <p className="text-base font-semibold tracking-tight">
                Votre site mérite un regard neuf.
              </p>
            </div>
            <p className="text-sm text-muted-foreground">
              Je l’analyse personnellement (performances, SEO, expérience
              utilisateur) et vous partage mes recommandations sous 48h ouvrées.
            </p>
          </div>

          <form
            action="/audit-sites-web"
            method="GET"
            className="flex w-full flex-col gap-2 sm:flex-row"
          >
            <Field className="min-w-0 flex-1">
              <FieldLabel htmlFor="website-url" className="sr-only">
                Adresse de votre site web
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
                  className="h-11 border-secondary-foreground/40 pl-10"
                />
              </div>
            </Field>

            <Button
              type="submit"
              variant="secondary"
              size="lg"
              className="h-11 w-full shrink-0 gap-2 border border-secondary-foreground/40 sm:w-auto"
            >
              Demander un audit
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </form>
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
    </Section>
  );
}
