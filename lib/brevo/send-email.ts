import "server-only";

import { render } from "@react-email/render";
import type { ReactElement } from "react";

import { getBrevoClient } from "./client";

interface SendBrevoEmailOptions {
  to: string;
  toName?: string;
  replyTo: string;
  subject: string;
  react: ReactElement;
}

const SENDER = {
  email: "no-reply@nexmyr.com",
  name: "Nexmyr",
};

export async function sendBrevoEmail({
  to,
  toName,
  replyTo,
  subject,
  react,
}: SendBrevoEmailOptions) {
  const htmlContent = await render(react);

  const brevo = getBrevoClient();

  return brevo.transactionalEmails.sendTransacEmail({
    sender: SENDER,
    to: [
      {
        email: to,
        ...(toName ? { name: toName } : {}),
      },
    ],
    replyTo: {
      email: replyTo,
    },
    subject,
    htmlContent,
  });
}
