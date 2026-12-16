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
        Je vais examiner personnellement ton site afin d'identifier les
        améliorations possibles et les pistes concrètes pour renforcer sa
        qualité.
      </Text>

      <Section style={styles.delayBox}>
        <Text style={styles.delayLabel}>TON RETOUR</Text>

        <Text style={styles.delayValue}>48 heures ouvrées</Text>

        <Text style={styles.delayDescription}>
          Tu recevras mon analyse dans ce délai.
        </Text>
      </Section>

      <Text style={styles.paragraph}>À bientôt,</Text>

      <Text style={styles.signature}>
        Brian Coupama
        <br />
        <span style={styles.signatureRole}>
          Développeur web indépendant — Nexmyr
        </span>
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
    fontSize: "26px",
    fontWeight: "700",
    lineHeight: "36px",
    margin: "0 0 18px",
  },

  paragraph: {
    color: "#51483D",
    fontSize: "14px",
    lineHeight: "24px",
    margin: "0 0 20px",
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

  delayBox: {
    backgroundColor: "#F4F0E8",
    borderLeft: "3px solid #D89B42",
    padding: "18px 16px",
    margin: "24px 0",
  },

  delayLabel: {
    color: "#827666",
    fontSize: "10px",
    fontWeight: "700",
    letterSpacing: "1px",
    margin: "0 0 8px",
  },

  delayValue: {
    color: "#A76F20",
    fontSize: "22px",
    fontWeight: "700",
    lineHeight: "30px",
    margin: "0 0 4px",
  },

  delayDescription: {
    color: "#827666",
    fontSize: "12px",
    lineHeight: "20px",
    margin: "0",
  },

  signature: {
    color: "#0E0B07",
    fontSize: "14px",
    fontWeight: "700",
    lineHeight: "22px",
    margin: "0 0 24px",
  },

  signatureRole: {
    color: "#827666",
    fontSize: "12px",
    fontWeight: "400",
  },

  note: {
    color: "#827666",
    fontSize: "12px",
    lineHeight: "20px",
    margin: "0",
  },
};
