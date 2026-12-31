import { CLOSED_HEADER, encodeContent, LEGAL } from "@/lib/maintenance/closed";
import { getMaintenanceState, isClosed } from "@/lib/maintenance/state";
import { VERSION_HEADER } from "@/lib/maintenance/version";
import { createHash } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";

const MAINTENANCE_PATH = "/maintenance";
/** Lisibles même quand le site est fermé. */
const LEGAL_PATHS = ["/legal", "/privacy", "/cgv"];

const ACCESS_PARAM = "acces";
const ACCESS_COOKIE = "site_access";
const ACCESS_SECONDS = 60 * 60 * 24 * 7;

const hash = (text: string) => createHash("sha256").update(text).digest("hex");

/** Remplace tout le site par la page de maintenance quand il est fermé. */
export async function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  const headers = new Headers(request.headers);
  headers.delete(CLOSED_HEADER);

  const now = Date.now();
  const state = await getMaintenanceState();
  const closure = state?.closure ?? null;
  const closed = state !== null && isClosed(closure, now);

  // Lien ouvert depuis l'administration : la clé passe dans un cookie.
  const key = searchParams.get(ACCESS_PARAM);
  if (key !== null) {
    const response = redirect(request, pathname);
    if (closed && hash(key) === closure?.accessHash)
      response.cookies.set(ACCESS_COOKIE, key, {
        maxAge: ACCESS_SECONDS,
        path: "/",
        sameSite: "lax",
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
      });
    return response;
  }

  if (!closed)
    return pathname === MAINTENANCE_PATH
      ? redirect(request, "/")
      : NextResponse.next({ request: { headers } });

  const access = request.cookies.get(ACCESS_COOKIE)?.value;
  const isOwner = access !== undefined && hash(access) === closure?.accessHash;
  if (isOwner && pathname !== MAINTENANCE_PATH)
    return NextResponse.next({ request: { headers } });

  if (LEGAL_PATHS.includes(pathname)) {
    headers.set(CLOSED_HEADER, LEGAL);
    return NextResponse.next({ request: { headers } });
  }

  const backAt = closure?.backAt ?? null;
  const { title, message, booking, email } = state;
  const content = encodeContent({ title, message, booking, email, backAt });
  headers.set(CLOSED_HEADER, content);

  // 503 : les moteurs de recherche comprennent que la fermeture est provisoire.
  return NextResponse.rewrite(new URL(MAINTENANCE_PATH, request.url), {
    status: 503,
    request: { headers },
    headers: {
      "Cache-Control": "no-store",
      "Retry-After": String(getRetryAfter(backAt, now)),
      [VERSION_HEADER]: hash(content).slice(0, 12),
    },
  });
}

function getRetryAfter(backAt: string | null, now: number) {
  if (!backAt) return 3600;
  return Math.max(300, Math.ceil((Date.parse(backAt) - now) / 1000));
}

/** Derrière le serveur web, l'adresse vue par Next n'est pas celle du visiteur. */
function redirect(request: NextRequest, pathname: string) {
  const { headers, nextUrl } = request;
  const host = headers.get("x-forwarded-host") ?? headers.get("host");
  const protocol =
    headers.get("x-forwarded-proto") ?? nextUrl.protocol.replace(":", "");
  const response = NextResponse.redirect(
    new URL(pathname, host ? `${protocol}://${host}` : nextUrl.origin),
  );
  response.headers.set("Cache-Control", "no-store");
  return response;
}

export const config = {
  // Toutes les pages, mais ni les fichiers, ni les API, ni les images générées.
  matcher: ["/((?!api/|_next/|og$|.*\\..*).*)"],
};
