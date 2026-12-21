import type { Metadata } from "next";

import { buildMetadata } from "@/lib/metadata";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import AuditRequestForm from "./_components/audit-request-form";

export const metadata: Metadata = buildMetadata({
  title: "Audit de site web gratuit à La Réunion",
  description:
    "Audit gratuit de votre site web : performances, SEO et expérience utilisateur analysés manuellement. Recommandations sous 48 heures ouvrées.",
  path: "/audit-sites-web",
});

interface AuditPageProps {
  searchParams: Promise<{
    url?: string | string[];
  }>;
}

export default async function AuditPage({ searchParams }: AuditPageProps) {
  const params = await searchParams;
  const initialUrl = typeof params.url === "string" ? params.url : "";

  return (
    <div className="mx-auto max-w-2xl">
      <AuditRequestForm initialUrl={initialUrl} />
      <AuditDetails />
    </div>
  );
}

function AuditDetails() {
  return (
    <section className="mx-auto max-w-3xl space-y-8 px-4 pb-20 sm:px-6">
      <div className="space-y-3">
        <h2 className="text-2xl font-semibold">Ce que j’analyse</h2>
        <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
          <li>Les performances : vitesse de chargement et fluidité.</li>
          <li>Le référencement (SEO) : titres, structure, visibilité.</li>
          <li>L’expérience utilisateur : lisibilité, navigation, mobile.</li>
        </ul>
      </div>

      <div className="space-y-3">
        <h2 className="text-2xl font-semibold">Comment ça se passe</h2>
        <ol className="list-decimal space-y-1 pl-5 text-muted-foreground">
          <li>Vous indiquez l’adresse de votre site.</li>
          <li>J’analyse votre site manuellement.</li>
          <li>Je vous partage mes recommandations sous 48 heures ouvrées.</li>
        </ol>
      </div>

      <p className="text-muted-foreground">
        Pour aller plus loin, découvrez mes offres de{" "}
        <Link
          href="/pricings/sites-web"
          className="underline underline-offset-4 hover:text-foreground"
        >
          création et de refonte de site web
        </Link>
        .
      </p>
      {/* RETOUR */}
      <Link
        href="/"
        className="inline-flex w-fit items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Retour à l'accueil
      </Link>
    </section>
  );
}
