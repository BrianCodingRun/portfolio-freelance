import { MaintenanceScreen } from "@/components/maintenance/MaintenanceScreen";
import { getClosedContent } from "@/lib/maintenance/closed";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getClosedContent();
  return { title: content?.title, description: content?.message };
}

/** Affichée à la place de toutes les pages quand le site est fermé. */
export default async function MaintenancePage() {
  const content = await getClosedContent();
  if (!content) notFound();
  return <MaintenanceScreen {...content} now={new Date().getTime()} />;
}
