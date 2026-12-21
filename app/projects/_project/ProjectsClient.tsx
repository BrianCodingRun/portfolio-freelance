"use client";

/* 

TOUS LES CONTENUS EN COMMENTAIRE SONT POUR LA PROCHAINE
INTEGRATION DE SYSTEME DE FILTRE LORSQU'IL Y AURA PLUS DE
PROJETS A MONTRER.

A SURTOUT PAS SUPPRIMER: NOTE A MOI MÊME !

*/

// import DynamicStagger from "@/components/motion/DynamicStagger";
// import DynamicStaggerItem from "@/components/motion/DynamicStaggerItem";
// import Opacity from "@/components/motion/Opacity";
// import { AnimatePresence, motion } from "framer-motion";
// import { useMemo, useState } from "react";
import Section from "@/components/Section";
import { ProjectCard } from "@/components/shared/project/ProjectCard";
import Subtitle from "@/components/Subtitle";
import Title from "@/components/Title";
import { Separator } from "@/components/ui/separator";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/project";
import Link from "next/link";

// const FILTERS = [
//   { id: "all", label: "Tous" },
//   { id: "fullstack", label: "Fullstack" },
//   { id: "backend", label: "Backend" },
//   { id: "frontend", label: "Frontend" },
// ] as const;

// type FilterId = (typeof FILTERS)[number]["id"];

// const filterMap: Record<FilterId, (p: Project) => boolean> = {
//   all: () => true,
//   fullstack: (p) => p.techFrontend.length > 0 && p.techBackend.length > 0,
//   backend: (p) => p.techBackend.length > 0 && p.techFrontend.length === 0,
//   frontend: (p) => p.techFrontend.length > 0 && p.techBackend.length === 0,
// };

type Props = {
  projects: Project[];
};

export function ProjectsClient({ projects }: Props) {
  const isMobile = useIsMobile();
  // const [activeFilter, setActiveFilter] = useState<FilterId>("all"); // Pour plus tard

  // const filtered = useMemo(() => {
  //   const fn = filterMap[activeFilter];
  //   return projects.filter(fn);
  // }, [projects, activeFilter]);

  // const gridProjects = useMemo(() => {
  //   return filtered.filter((p) => p || activeFilter !== "all");
  // }, [filtered, activeFilter]);

  const hasClientProject = projects.some((p) => p.client === "client");

  return (
    <Section>
      <div className="py-12 space-y-8 md:space-y-12">
        {/* En-tête */}
        <header className="space-y-2 max-sm:space-y-4 max-w-3xl">
          <div className="flex items-center gap-2">
            <div className="bg-primary w-7 h-px origin-left" />
            <span className="text-xs tracking-widest text-primary uppercase">
              Réalisations & Projets · Nexmyr
            </span>
          </div>

          <Title
            level={1}
            className="text-balance text-[26px] font-semibold font-default max-sm:leading-8 leading-16 tracking-tight text-neutral-800 dark:text-zinc-300 sm:text-4xl md:text-5xl xl:text-6xl"
          >
            Mes projets web à {!isMobile && <br />}{" "}
            <span className="text-primary">La Réunion.</span>
          </Title>

          <Subtitle className="py-0">
            {hasClientProject
              ? "Sites web, applications métier et outils sur mesure : chaque projet répond à un besoin précis, pour un client ou à titre personnel."
              : "Projets personnels et de formation qui montrent ma façon de concevoir des sites web et des applications sur mesure. Les premiers projets clients viendront les rejoindre ici."}
          </Subtitle>
        </header>

        <Separator />

        {/* Filtres */}
        {/* <FadeUp delay={0.02}>
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-1.5 flex-wrap">
              {FILTERS.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={[
                    "text-sm font-medium px-3.5 py-1.5 transition-all duration-200",
                    activeFilter === filter.id
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-muted border-muted-foreground text-muted-foreground hover:border-primary/40 hover:text-foreground",
                  ].join(" ")}
                >
                  {filter.label}
                </button>
              ))}
            </div>

            <span className="sm:ml-auto text-sm text-muted-foreground">
              {filtered.length} projet{filtered.length > 1 ? "s" : ""}
            </span>
          </div>
        </FadeUp> */}

        {/* Grille projets */}
        {/* <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 0.2,
            }}
            className="space-y-4"
          >
            {activeFilter === "all" && (
              <Opacity delay={0.2}>
                <SectionLabel>Tous les projets</SectionLabel>
              </Opacity>
            )}

            {gridProjects.length > 0 ? (
              <DynamicStagger
                animationKey={activeFilter}
                className="grid grid-cols-1 md:grid-cols-2 gap-5"
              >
                {gridProjects.map((project) => (
                  <DynamicStaggerItem key={project.slug}>
                    <ProjectCard project={project} />
                  </DynamicStaggerItem>
                ))}
              </DynamicStagger>
            ) : (
              <Opacity delay={0.1}>
                <EmptyState />
              </Opacity>
            )}
          </motion.div>
        </AnimatePresence> */}
        {projects.length > 0 && (
          <div
            className={cn(
              "mt-8 grid grid-cols-1",
              "md:grid-cols-2 xl:grid-cols-3",
              "border-l border-t border-border rounded-sm",
            )}
          >
            {projects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </div>
        )}
      </div>
      <Section className="px-0 md:px-0 py-6 md:py-14">
        <Title
          level={2}
          className="max-w-2xl dark:text-zinc-300 text-neutral-800 text-balance text-2xl font-semibold tracking-tight sm:text-3xl"
        >
          Un projet de site web ou d'application ? Parlons-en maintenant autour
          d'un café.
        </Title>
        <div className="mt-6">
          <Link
            href="https://calendly.com/nexmyr/premier-echange"
            className="inline-flex h-11 items-center justify-center rounded-sm bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Échangeons sur votre projet
          </Link>
        </div>
        <p className="mt-10 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Parcourez aussi mes offres de{" "}
          <Link
            href="/pricings/sites-web"
            className="underline underline-offset-4 hover:text-foreground"
          >
            création de site web
          </Link>{" "}
          (vitrine, boutique en ligne, refonte) et de{" "}
          <Link
            href="/pricings/applications"
            className="underline underline-offset-4 hover:text-foreground"
          >
            développement d&apos;applications
          </Link>
          . Je propose aussi des{" "}
          <Link
            href="/pricings/maintenance"
            className="underline underline-offset-4 hover:text-foreground"
          >
            prestations de maintenance
          </Link>{" "}
          de vos sites web si ceux ci sont réalisés par mes soins.
        </p>
      </Section>
    </Section>
  );
}

// function SectionLabel({ children }: { children: React.ReactNode }) {
//   return (
//     <div className="flex items-center gap-3 text-xs font-medium tracking-widest uppercase text-muted-foreground">
//       <span>{children}</span>
//       <span className="flex-1 h-px bg-muted-foreground" />
//     </div>
//   );
// }

// function EmptyState() {
//   return (
//     <div className="flex flex-col items-center justify-center py-20 gap-3 text-center border border-dashed border-muted-foreground">
//       <div className="w-10 h-10 bg-muted flex items-center justify-center">
//         <svg
//           className="w-4 h-4 text-muted-foreground"
//           fill="none"
//           stroke="currentColor"
//           strokeWidth={1.5}
//           viewBox="0 0 24 24"
//           aria-hidden
//         >
//           <path
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             d="M3.75 9.776c.112-.017.227-.026.344-.026h15.812c.117 0 .232.009.344.026m-16.5 0a2.25 2.25 0 0 0-1.883 2.542l.857 6a2.25 2.25 0 0 0 2.227 1.932H19.05a2.25 2.25 0 0 0 2.227-1.932l.857-6a2.25 2.25 0 0 0-1.883-2.542m-16.5 0V6A2.25 2.25 0 0 1 6 3.75h3.879a1.5 1.5 0 0 1 1.06.44l2.122 2.12a1.5 1.5 0 0 0 1.06.44H18A2.25 2.25 0 0 1 20.25 9v.776"
//           />
//         </svg>
//       </div>

//       <p className="text-sm font-medium">Aucun projet dans cette catégorie</p>

//       <p className="text-xs text-muted-foreground">
//         {"D'autres projets arrivent bientôt."}
//       </p>
//     </div>
//   );
// }
