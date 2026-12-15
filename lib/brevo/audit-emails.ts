import "server-only";

import AuditRequestConfirmation from "@/emails/audit-request-confirmation";
import AuditRequestNotification from "@/emails/audit-request-notification";

import { sendBrevoEmail } from "./send-email";

interface AuditEmailData {
  name?: string;
  email: string;
  websiteUrl: string;
}

export async function sendAuditConfirmation({
  name,
  email,
  websiteUrl,
}: AuditEmailData) {
  return sendBrevoEmail({
    to: email,
    toName: name,
    replyTo: "contact@nexmyr.com",
    subject: "Ta demande d'audit a bien été reçue | Nexmyr",
    react: AuditRequestConfirmation({
      name,
      websiteUrl,
    }),
  });
}

export async function sendAuditNotification({
  name,
  email,
  websiteUrl,
}: AuditEmailData) {
  return sendBrevoEmail({
    to: "contact@nexmyr.com",
    replyTo: email,
    subject: "Nouvelle demande d'audit de site web | Nexmyr",
    react: AuditRequestNotification({
      name,
      email,
      websiteUrl,
      submittedAt: new Date().toLocaleString("fr-FR", {
        timeZone: "Indian/Reunion",
      }),
    }),
  });
}
