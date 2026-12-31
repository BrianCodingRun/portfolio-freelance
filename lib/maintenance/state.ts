import type { MaintenanceState } from "@/types/maintenance";

const REFRESH_MS = 10_000;
const TIMEOUT_MS = 2_000;
/**
 * Une administration qui redémarre ne rouvre pas le site par erreur. Au-delà,
 * le site s'ouvre : une panne ne doit pas le garder fermé.
 */
const KEEP_MS = 5 * 60_000;

let state: MaintenanceState | null = null;
let readAt = 0;
let checkedAt = 0;
let pending: Promise<void> | null = null;

async function refresh() {
  try {
    const response = await fetch(`${process.env.API_WEBSITE_URL}/maintenance`, {
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) throw new Error(`Réponse ${response.status}`);
    state = await response.json();
    readAt = Date.now();
  } catch (error) {
    console.error("Maintenance state failed:", error);
    if (Date.now() - readAt > KEEP_MS) state = null;
  }
  checkedAt = Date.now();
}

/** État gardé quelques secondes : l'administration n'est pas appelée à chaque page. */
export async function getMaintenanceState() {
  if (Date.now() - checkedAt > REFRESH_MS) {
    pending ??= refresh().finally(() => {
      pending = null;
    });
    await pending;
  }
  return state;
}

/** Le site est-il fermé à cet instant ? */
export function isClosed(
  closure: MaintenanceState["closure"],
  now: number,
): closure is NonNullable<MaintenanceState["closure"]> {
  return (
    closure !== null &&
    Date.parse(closure.from) <= now &&
    (closure.until === null || Date.parse(closure.until) > now)
  );
}
