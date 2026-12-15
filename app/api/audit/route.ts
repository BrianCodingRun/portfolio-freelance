import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { isIP } from "node:net";

import {
  sendAuditConfirmation,
  sendAuditNotification,
} from "@/lib/brevo/audit-emails";
import { rateLimit } from "@/lib/security/rate-limit";
import { auditRequestSchema } from "@/lib/validations/audit";

export const runtime = "nodejs";

const RATE_LIMIT = {
  limit: 3,
  windowMs: 15 * 60 * 1000,
};

export async function POST(request: Request) {
  try {
    // 1. Vérifier le format de la requête
    const contentType = request.headers.get("content-type");

    if (!contentType?.includes("application/json")) {
      return NextResponse.json(
        { success: false, message: "Format de requête invalide." },
        { status: 415 },
      );
    }

    // 2. Récupérer l'adresse IP transmise par Nginx
    const requestHeaders = await headers();
    const rawIp = requestHeaders.get("x-real-ip")?.trim();

    const ip =
      rawIp && isIP(rawIp)
        ? rawIp
        : process.env.NODE_ENV === "development"
          ? "127.0.0.1"
          : null;

    if (!ip) {
      return NextResponse.json(
        { success: false, message: "Service temporairement indisponible." },
        { status: 503 },
      );
    }

    // 3. Appliquer le rate limiting
    const rateLimitResult = rateLimit(ip, RATE_LIMIT);

    if (!rateLimitResult.success) {
      const retryAfter = Math.max(
        1,
        Math.ceil((rateLimitResult.resetAt - Date.now()) / 1000),
      );

      return NextResponse.json(
        {
          success: false,
          message: "Trop de demandes. Réessaie un peu plus tard.",
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(retryAfter),
          },
        },
      );
    }

    // 4. Lire les données envoyées
    let body: unknown;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { success: false, message: "Données JSON invalides." },
        { status: 400 },
      );
    }

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { success: false, message: "Données invalides." },
        { status: 400 },
      );
    }

    const data = body as Record<string, unknown>;

    // 5. Honeypot : les robots qui remplissent ce champ sont écartés
    if (
      typeof data.companyWebsite === "string" &&
      data.companyWebsite.trim().length > 0
    ) {
      return NextResponse.json({ success: true });
    }

    // 6. Validation Zod
    const validation = auditRequestSchema.safeParse(data);

    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Certaines informations sont invalides.",
          errors: validation.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    const { email, websiteUrl } = validation.data;

    // 7. Notification interne : priorité à la réception de la demande
    try {
      await sendAuditNotification({ email, websiteUrl });
    } catch (error) {
      console.error("[AUDIT] Échec de la notification interne.", error);

      return NextResponse.json(
        {
          success: false,
          message: "Impossible de transmettre ta demande pour le moment.",
        },
        { status: 502 },
      );
    }

    // 8. Confirmation au prospect
    try {
      await sendAuditConfirmation({ email, websiteUrl });

      return NextResponse.json({ success: true });
    } catch (error) {
      console.error("[AUDIT] Échec de l'e-mail de confirmation.", error);

      // La demande est bien arrivée chez Nexmyr.
      return NextResponse.json({
        success: true,
        confirmationSent: false,
      });
    }
  } catch (error) {
    console.error("[AUDIT] Erreur inattendue lors du traitement.", error);

    return NextResponse.json(
      {
        success: false,
        message: "Une erreur inattendue est survenue.",
      },
      { status: 500 },
    );
  }
}
