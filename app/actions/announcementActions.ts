"use server";

import { addDismissed, DISMISSED_COOKIE } from "@/lib/announcements";
import { cookies } from "next/headers";

export async function dismissAnnouncement(id: string) {
  if (typeof id !== "string" || !/^[\w-]{1,60}$/.test(id)) return;

  const cookieStore = await cookies();
  const dismissed = cookieStore.get(DISMISSED_COOKIE)?.value;
  cookieStore.set(DISMISSED_COOKIE, addDismissed(dismissed, id), {
    maxAge: 60 * 60 * 24 * 365,
    path: "/",
    sameSite: "lax",
    httpOnly: true,
  });
}
