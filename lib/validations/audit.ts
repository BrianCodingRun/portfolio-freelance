import { z } from "zod";

export const auditRequestSchema = z.object({
  websiteUrl: z
    .string()
    .trim()
    .min(1, "L'adresse du site est obligatoire.")
    .max(2048, "L'adresse du site est trop longue.")
    .pipe(
      z.url({
        protocol: /^https?$/,
        error: "Saisis une URL valide commençant par http:// ou https://.",
      }),
    ),

  email: z
    .string()
    .trim()
    .min(1, "L'adresse e-mail est obligatoire.")
    .max(254, "L'adresse e-mail est trop longue.")
    .pipe(
      z.email({
        error: "Saisis une adresse e-mail valide.",
      }),
    ),
});

export type AuditRequestInput = z.infer<typeof auditRequestSchema>;
