import "server-only";

import { BrevoClient } from "@getbrevo/brevo";

let brevoClient: BrevoClient | null = null;

export function getBrevoClient(): BrevoClient {
  const apiKey = process.env.BREVO_API_KEY;

  if (!apiKey) {
    throw new Error("La variable BREVO_API_KEY est manquante.");
  }

  if (!brevoClient) {
    brevoClient = new BrevoClient({
      apiKey,
      timeoutInSeconds: 30,
      maxRetries: 2,
    });
  }

  return brevoClient;
}
