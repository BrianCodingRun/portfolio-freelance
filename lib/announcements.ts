import type { Announcement } from "@/types/announcement";

/** Identifiants des messages fermés par le visiteur, séparés par un point. */
export const DISMISSED_COOKIE = "announcements_dismissed";
const SEPARATOR = ".";
/** Les plus anciens sont oubliés, pour que le cookie reste petit. */
const MAX_DISMISSED = 20;

export const parseDismissed = (cookie: string | undefined) =>
  cookie ? cookie.split(SEPARATOR) : [];

export const addDismissed = (cookie: string | undefined, id: string) =>
  [...parseDismissed(cookie).filter((other) => other !== id), id]
    .slice(-MAX_DISMISSED)
    .join(SEPARATOR);

/** Messages à montrer à cet instant ; un message urgent écarte les autres. */
export function getVisible(
  announcements: Announcement[],
  now: number,
): Announcement[] {
  const current = announcements.filter(
    ({ from, until }) =>
      (!from || Date.parse(from) <= now) && (!until || Date.parse(until) > now),
  );
  const urgent = current.filter((announcement) => announcement.urgent);
  return urgent.length > 0 ? urgent : current;
}

/** « 32 j 6 h 59 min » */
export function formatRemaining(until: string, now: number) {
  const minutes = Math.max(0, Math.floor((Date.parse(until) - now) / 60_000));
  const hours = Math.floor(minutes / 60);
  return `${Math.floor(hours / 24)} j ${hours % 24} h ${minutes % 60} min`;
}
