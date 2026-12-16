"use client";

import Section from "@/components/Section";
import SquareEffect from "@/components/SquareEffect";
import Title from "@/components/Title";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import profileBg from "@/public/assets/avatar/profile.webp";
import type { UserType } from "@/types/user";
import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function AboutMe({ profile }: { profile: UserType | null }) {
  return (
    <Section className="relative xl:max-w-6xl py-4">
      <div className="w-full flex flex-col md:flex-row gap-16 items-start md:items-center justify-between">
        {/* ── COLONNE GAUCHE : Bio + CTA ── */}
        <div className="flex flex-1 flex-col items-start gap-6">
          <div className="flex flex-col">
            {/* Label */}
            <div className="flex items-center gap-2">
              <div className="bg-primary w-7 h-0.5 origin-left" />
              <span className="max-sm:text-xs 2xl:text-lg text-base text-primary uppercase tracking-widest font-semibold">
                Au service de {"l'humain"}
              </span>
            </div>
            {/* Titre accrocheur */}
            <Title
              level={2}
              className="max-sm:text-3xl 2xl:text-3xl text-5xl font-bold text-neutral-800 dark:text-zinc-200 md:leading-snug leading-tight sm:max-w-xl"
            >
              Le visage derrière <span className="text-primary">Nexmyr.</span>
              <Badge variant="outline" className="max-sm:hidden text-sm">
                Brian Coupama • Développeur & Fondateur de Nexmyr
              </Badge>
            </Title>
          </div>
          {/* ── CARTE D'IDENTITÉ (mobile uniquement) ── */}
          <div className="md:hidden flex items-center gap-3">
            <Image
              src={profileBg.src}
              alt="Brian Coupama, fondateur de Nexmyr"
              width={48}
              height={48}
              className="w-14 h-14 object-cover object-[center_-6px] border border-primary/40 shrink-0"
              loading="eager"
            />
            <div className="text-base leading-tight">
              <p className="font-semibold text-neutral-800 dark:text-zinc-200">
                Brian Coupama
              </p>
              <span className="inline-flex items-center gap-0.5 text-muted-foreground">
                Développeur & Fondateur de Nexmyr
              </span>
            </div>
          </div>
          {/* Bio */}
          <p className="max-sm:text-lg 2xl:text-xl text-xl leading-relaxed">
            {profile?.bio === ""
              ? "Passionné par le développement web depuis 2021, j'ai construit mes compétences étape par étape — du titre DWWM jusqu'au Bac+3 CDA. Basé à La Réunion, j'accompagne les entreprises, indépendants et associations de l'île dans la création de sites qui leur ressemblent et qui attirent de vrais clients."
              : profile?.bio}
          </p>

          {/* Citation personnelle */}
          <blockquote className="border-l-2 border-primary pl-4 max-sm:text-base text-lg text-muted-foreground font-light italic max-w-xl">
            &quot;
            {
              "J'ai appris à douter, à recommencer, à tenir. C'est ça, aujourd'hui, que je mets dans chaque projet."
            }
            &quot;
          </blockquote>

          {/* CTA Parcours */}
          <Link
            href="/journey"
            className={cn(
              buttonVariants({ variant: "secondary", size: "lg" }),
              "group",
            )}
          >
            Découvrir mon parcours
            <ArrowRight
              className="w-3.5 h-3.5 ml-1 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>
        </div>
        <div className="hidden md:block relative max-sm:w-full group">
          {/* GRAPHIC ELEMENT TOP RIGHT */}
          <div
            className="pointer-events-none absolute -top-2 -right-2 w-12 h-12 border-t-2 border-r-2 border-primary rounded-tr-sm"
            aria-hidden="true"
          />
          {/* GRAPHIC ELEMENT BOTTOM LEFT */}
          <div
            className="pointer-events-none absolute -bottom-2 -left-2 w-12 h-12 border-b-2 border-l-2 border-primary rounded-bl-sm"
            aria-hidden="true"
          />
          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              duration: 0.4,
              ease: "easeIn",
            }}
            className="p-4 border border-primary/20 rounded-sm"
          >
            <Image
              src={profileBg.src}
              alt="Brian Coupama développeur web freelance à La Réunion"
              width={320}
              height={320}
              className="w-full h-64 md:w-80 md:h-80 object-cover object-[center_-6px] grayscale sepia group-hover:grayscale-0 group-hover:sepia-0 transition-all rounded-tr-sm rounded-tl-sm"
              loading="eager"
            />
            <div className="border border-primary/5 bg-primary-foreground p-4 space-y-1 rounded-br-sm rounded-bl-sm">
              <p className="text-primary uppercase text-sm font-medium">
                Expertise locale
              </p>
              <span className="inline-flex items-center gap-0.5 text-sm">
                <MapPin className="w-4 h-4" /> Basé à {"l'île"} de La Réunion
              </span>
            </div>
          </motion.div>
        </div>
      </div>
      <div className="absolute overflow-hidden -z-30 -left-120 -rotate-45 -bottom-52">
        <div className="space-y-1">
          <SquareEffect />
          <SquareEffect />
          <SquareEffect />
        </div>
      </div>
    </Section>
  );
}
