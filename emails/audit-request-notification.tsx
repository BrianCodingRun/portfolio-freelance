import { Link, Section, Text } from "react-email";

import { EmailLayout } from "./components/email-layout";

interface AuditRequestNotificationProps {
  name?: string;
  email: string;
  websiteUrl: string;
  submittedAt?: string;
}

export default function AuditRequestNotification({
  name,
  email,
  websiteUrl,
  submittedAt,
}: AuditRequestNotificationProps) {
  return (
    <EmailLayout preview="Nouvelle demande d'audit reçue sur Nexmyr.">
      <Text style={styles.eyebrow}>NOUVELLE DEMANDE</Text>

      <Text style={styles.heading}>Une nouvelle demande d'audit !</Text>

      <Text style={styles.paragraph}>
        Un prospect vient de soumettre une demande d'audit depuis le site
        Nexmyr.
      </Text>

      <Section style={styles.infoBox}>
        <Text style={styles.label}>SITE À ANALYSER</Text>

        <Link href={websiteUrl} style={styles.websiteLink}>
          {websiteUrl}
        </Link>
      </Section>

      <Text style={styles.sectionTitle}>Informations du prospect</Text>

      <Section style={styles.details}>
        <Text style={styles.detail}>
          <strong>Nom :</strong> {name || "Non renseigné"}
        </Text>

        <Text style={styles.detail}>
          <strong>E-mail :</strong>{" "}
          <Link href={`mailto:${email}`} style={styles.link}>
            {email}
          </Link>
        </Text>

        {submittedAt && (
          <Text style={styles.detail}>
            <strong>Reçue le :</strong> {submittedAt}
          </Text>
        )}
      </Section>

      <Text style={styles.paragraph}>
        Pense à examiner le site et à préparer ton retour personnalisé sous 48
        heures ouvrées.
      </Text>

      <Text style={styles.signature}>Nexmyr — Notification automatique</Text>
    </EmailLayout>
  );
}

const styles = {
  eyebrow: {
    color: "#A76F20",
    fontSize: "11px",
    fontWeight: "700",
    letterSpacing: "1.5px",
    margin: "0 0 14px",
  },

  heading: {
    color: "#0E0B07",
    fontSize: "25px",
    fontWeight: "700",
    lineHeight: "34px",
    margin: "0 0 18px",
  },

  paragraph: {
    color: "#51483D",
    fontSize: "14px",
    lineHeight: "24px",
    margin: "0 0 18px",
  },

  infoBox: {
    backgroundColor: "#F4F0E8",
    borderLeft: "3px solid #D89B42",
    padding: "16px",
    margin: "24px 0",
  },

  label: {
    color: "#827666",
    fontSize: "10px",
    fontWeight: "700",
    letterSpacing: "1px",
    margin: "0 0 8px",
  },

  websiteLink: {
    color: "#A76F20",
    fontSize: "14px",
    textDecoration: "none",
    wordBreak: "break-all" as const,
  },

  sectionTitle: {
    color: "#0E0B07",
    fontSize: "15px",
    fontWeight: "700",
    margin: "24px 0 12px",
  },

  details: {
    backgroundColor: "#FAF8F4",
    border: "1px solid #E8DFD1",
    borderRadius: "6px",
    padding: "12px 16px",
    marginBottom: "24px",
  },

  detail: {
    color: "#51483D",
    fontSize: "13px",
    lineHeight: "22px",
    margin: "0 0 8px",
  },

  link: {
    color: "#A76F20",
    textDecoration: "none",
  },

  signature: {
    color: "#827666",
    fontSize: "12px",
    margin: "24px 0 0",
  },
};
