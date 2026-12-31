import { DISMISSED_COOKIE, parseDismissed } from "@/lib/announcements";
import { getAnnouncements } from "@/lib/api/announcements";
import { cookies } from "next/headers";
import { AnnouncementBar } from "./AnnouncementBar";

export async function SiteAnnouncements() {
  const [announcements, cookieStore] = await Promise.all([
    getAnnouncements(),
    cookies(),
  ]);
  if (announcements.length === 0) return null;

  return (
    <AnnouncementBar
      announcements={announcements}
      dismissed={parseDismissed(cookieStore.get(DISMISSED_COOKIE)?.value)}
      now={new Date().getTime()}
    />
  );
}
