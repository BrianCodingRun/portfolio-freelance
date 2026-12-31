import type { MaintenanceContent } from "@/types/maintenance";
import { headers } from "next/headers";

/** En-tête posé par le proxy sur les requêtes, quand le site est fermé. */
export const CLOSED_HEADER = "x-site-closed";
/** Page légale, lisible pendant la fermeture. */
export const LEGAL = "legal";

export const encodeContent = (content: MaintenanceContent) =>
  encodeURIComponent(JSON.stringify(content));

/** null : site ouvert. */
export const getClosedHeader = async () => (await headers()).get(CLOSED_HEADER);

export async function getClosedContent(): Promise<MaintenanceContent | null> {
  const value = await getClosedHeader();
  return value && value !== LEGAL
    ? JSON.parse(decodeURIComponent(value))
    : null;
}
