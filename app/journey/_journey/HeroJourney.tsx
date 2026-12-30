import Subtitle from "@/components/Subtitle";
import Title from "@/components/Title";
import profile from "@/public/assets/avatar/profile.webp";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

export default function HeroJourney({ photo }: { photo: string | null }) {
  return (
    <header className="max-w-3xl space-y-6 py-10 md:py-16">
      <div className="flex items-center gap-3">
        <Image
          src={photo ?? profile}
          width={48}
          height={48}
          alt="Portrait de Brian Coupama, développeur web freelance à La Réunion"
          sizes="48px"
          priority
          className={cn(
            "size-12 rounded-full object-cover sepia",
            !photo && "object-[0px_-5px]",
          )}
        />
        <p className="text-sm text-muted-foreground">
          Mon parcours · 2011 — 2026
        </p>
      </div>

      <Title
        level={1}
        className="text-balance text-left text-2xl font-semibold font-default leading-tight tracking-tight text-neutral-800 dark:text-zinc-300 md:text-4xl lg:text-5xl"
      >
        Brian Coupama, le développeur derrière{" "}
        <span className="text-primary">Nexmyr</span>
      </Title>

      <div className="max-w-2xl space-y-4 text-muted-foreground">
        <Subtitle className="py-0 text-left text-base md:text-lg">
          Cinq moments, une trajectoire pas toujours linéaire, d’un système
          scolaire quitté tôt jusqu’au lancement de mon activité de développeur
          web freelance.
        </Subtitle>

        <p className="text-sm md:text-base">
          Aujourd’hui, j’accompagne les TPE, PME et associations de La Réunion
          dans la{" "}
          <Link
            href="/pricings/sites-web"
            className="underline underline-offset-4 hover:text-foreground"
          >
            création de leur site web
          </Link>{" "}
          et le{" "}
          <Link
            href="/pricings/applications"
            className="underline underline-offset-4 hover:text-foreground"
          >
            développement d’applications sur mesure
          </Link>
          .
        </p>
      </div>
    </header>
  );
}
