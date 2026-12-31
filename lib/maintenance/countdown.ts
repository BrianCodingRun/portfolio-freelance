const DAY = 86_400;

const UNITS = [
  { label: "jours", seconds: DAY, wrap: Infinity },
  { label: "heures", seconds: 3600, wrap: 24 },
  { label: "minutes", seconds: 60, wrap: 60 },
  { label: "secondes", seconds: 1, wrap: 60 },
];

/**
 * Chiffres du compte à rebours, chacun avec celui qu'il remplace. Les jours
 * n'apparaissent qu'au-delà de 24 heures.
 */
export function getCountdown(remaining: number) {
  const split = (total: number) =>
    UNITS.map(({ seconds, wrap }) =>
      String(Math.floor(total / seconds) % wrap).padStart(2, "0"),
    );
  const now = split(remaining);
  const before = split(remaining + 1);
  const withDays = remaining >= DAY;

  return {
    withDays,
    units: UNITS.map(({ label }, unit) => ({
      label,
      digits: [...now[unit]].map((value, index) => ({
        value,
        previous: before[unit][index] ?? "0",
      })),
    })).slice(withDays ? 0 : 1),
  };
}
