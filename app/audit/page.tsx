import type { Metadata } from "next";

import { buildMetadata } from "@/lib/metadata";
import AuditRequestForm from "./_components/audit-request-form";

export const metadata: Metadata = buildMetadata({
  title: "Demander un audit de site web",
  description:
    "Demande un audit manuel de ton site web. Je prends le temps d'examiner ses performances, son SEO et son expérience utilisateur, puis je te partage mes recommandations sous 48 heures ouvrées.",
  path: "/audit",
});

interface AuditPageProps {
  searchParams: Promise<{
    url?: string | string[];
  }>;
}

export default async function AuditPage({ searchParams }: AuditPageProps) {
  const params = await searchParams;

  const initialUrl = typeof params.url === "string" ? params.url : "";

  return <AuditRequestForm initialUrl={initialUrl} />;
}
