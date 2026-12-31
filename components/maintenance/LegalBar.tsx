import ConsentSettingsButton from "@/components/ConsentSettingsButton";
import { cn } from "@/lib/utils";
import { ArrowLeft } from "lucide-react";

const LINK =
  "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-sm text-sm underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring";

/** Remplace le menu sur les pages légales quand le site est fermé. */
export function LegalBar() {
  return (
    <nav
      aria-label="Page légale"
      className="mx-auto flex w-full max-w-3xl items-center justify-between gap-4 px-4 pt-4 min-[832px]:px-0"
    >
      {/* Rechargement complet : la page d'accueil a peut-être rouvert. */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a href="/" className={LINK}>
        <ArrowLeft className="size-4" aria-hidden /> Retour
      </a>
      {/* Sur ordinateur, l'icône en bas à gauche a le même rôle. */}
      <ConsentSettingsButton className={cn(LINK, "md:hidden")} />
    </nav>
  );
}
