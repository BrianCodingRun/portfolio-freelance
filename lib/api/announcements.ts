import type { Announcement } from "@/types/announcement";

/** Sans réponse de l'administration, le site s'affiche sans bandeau. */
export async function getAnnouncements(): Promise<Announcement[]> {
  try {
    const res = await fetch(`${process.env.API_WEBSITE_URL}/announcements`, {
      next: { revalidate: 60, tags: ["announcements"] },
    });
    return res.ok ? await res.json() : [];
  } catch (err) {
    console.error("getAnnouncements failed:", err);
    return [];
  }
}
