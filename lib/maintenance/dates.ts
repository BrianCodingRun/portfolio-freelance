const TIME_ZONE = "Indian/Reunion";
const OFFSET_MS = 4 * 60 * 60 * 1000;

const toLocal = (time: number) => new Date(time + OFFSET_MS).toISOString();

/** « Retour prévu vers 16 h 05 », avec le jour si ce n'est pas aujourd'hui. */
export function formatBack(backAt: string, now: number) {
  const time = Date.parse(backAt);
  const [day, clock] = toLocal(time).split("T");
  const [hours, minutes] = clock.split(":");
  const hour = `${Number(hours)}\u00a0h${minutes === "00" ? "" : `\u00a0${minutes}`}`;
  if (toLocal(now).startsWith(day)) return `Retour prévu vers ${hour}`;

  const date = new Date(time)
    .toLocaleDateString("fr-FR", {
      timeZone: TIME_ZONE,
      weekday: "long",
      day: "numeric",
      month: "long",
    })
    .replace(/ 1 /, " 1er ");
  return `Retour prévu ${date} vers ${hour}`;
}
