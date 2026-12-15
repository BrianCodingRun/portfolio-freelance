import { Link, Section, Text } from "react-email";

import { EmailLayout } from "./components/email-layout";

interface AuditRequestConfirmationProps {
  name?: string;
  websiteUrl: string;
}

export default function AuditRequestConfirmation({
  name,
  websiteUrl,
}: AuditRequestConfirmationProps) {
  return (
    <EmailLayout preview="Ta demande d'audit a bien été reçue par Nexmyr.">
      <Text style={styles.eyebrow}>DEMANDE D'AUDIT</Text>

      <Text style={styles.heading}>
        Merci pour ta confiance{name ? `, ${name}` : ""} !
      </Text>

      <Text style={styles.paragraph}>
        Ta demande d'audit a bien été reçue. Je te remercie d'avoir pris le
        temps de me présenter ton site.
      </Text>

      <Section style={styles.infoBox}>
        <Text style={styles.infoLabel}>SITE WEB CONCERNÉ</Text>

        <Link href={websiteUrl} style={styles.websiteLink}>
          {websiteUrl}
        </Link>
      </Section>

      <Text style={styles.paragraph}>
        Je vais maintenant prendre le temps d'examiner personnellement ton site
        afin d'identifier les points qui pourraient être améliorés.
      </Text>

      <Text style={styles.paragraph}>
        Tu recevras mon retour sous <strong>48 heures ouvrées</strong>.
      </Text>

      <Text style={styles.paragraph}>À bientôt,</Text>

      <Text style={styles.signature}>
        Brian Coupama
        <br />
        Développeur web indépendant — Nexmyr
      </Text>

      <Text style={styles.note}>
        Une précision à ajouter à ta demande ? Tu peux simplement répondre à cet
        e-mail.
      </Text>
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

  infoLabel: {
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

  signature: {
    color: "#0E0B07",
    fontSize: "13px",
    fontWeight: "600",
    lineHeight: "22px",
    margin: "0 0 24px",
  },

  note: {
    color: "#827666",
    fontSize: "12px",
    lineHeight: "20px",
    margin: "0",
  },
};
