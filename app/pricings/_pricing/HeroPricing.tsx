import Section from "@/components/Section";
import Subtitle from "@/components/Subtitle";
import Title from "@/components/Title";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowDown, Mail } from "lucide-react";
import Link from "next/link";

export default function HeroPricing() {
  return (
    <Section className="py-8 md:py-12">
      <div className="max-w-4xl space-y-5">
        <Badge variant="outline" className="md:text-base md:h-7">
          Tarifs et prestations · La Réunion
        </Badge>

        <Title
          level={1}
          className="text-balance text-left text-3xl font-default font-semibold leading-tight tracking-tight text-neutral-900 dark:text-zinc-300 sm:text-4xl lg:text-6xl"
        >
          Des tarifs clairs pour votre{" "}
          <span className="text-primary">site web</span> ou votre{" "}
          <span className="text-primary">application</span>
        </Title>

        <Subtitle className="max-w-2xl text-left text-base leading-relaxed text-muted-foreground sm:text-lg">
          Prix de départ affichés, délais annoncés et devis personnalisé pour
          les projets sur mesure. Pour les TPE, PME, associations et
          indépendants de La Réunion.
        </Subtitle>

        <div className="flex flex-col items-start gap-3 pt-3 sm:flex-row">
          <Link
            href="#services"
            className={cn(
              buttonVariants({ size: "lg" }),
              "w-full gap-2 sm:w-auto",
            )}
          >
            Voir les tarifs
            <ArrowDown aria-hidden className="size-4" />
          </Link>
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "w-full gap-2 border-primary text-primary sm:w-auto",
            )}
          >
            <Mail aria-hidden className="size-4" />
            Me contacter
          </Link>
        </div>
      </div>
    </Section>
  );
}
