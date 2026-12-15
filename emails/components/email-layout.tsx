import type { ReactNode } from "react";

import {
  Body,
  Container,
  Head,
  Hr,
  Html,
  Link,
  Preview,
  Section,
  Text,
} from "react-email";

interface EmailLayoutProps {
  preview: string;
  children: ReactNode;
}

export function EmailLayout({ preview, children }: EmailLayoutProps) {
  return (
    <Html lang="fr">
      <Head />

      <Preview>{preview}</Preview>

      <Body style={styles.body}>
        <Container style={styles.container}>
          {/* En-tête */}
          <Section style={styles.header}>
            <Text style={styles.logo}>NEXMYR</Text>
            <Text style={styles.tagline}>Développement web & applicatif</Text>
          </Section>

          <Hr style={styles.separator} />

          {/* Contenu du message */}
          <Section style={styles.content}>{children}</Section>

          <Hr style={styles.separator} />

          {/* Pied de page */}
          <Section style={styles.footer}>
            <Text style={styles.footerBrand}>Nexmyr — Brian Coupama</Text>

            <Text style={styles.footerText}>
              Développeur web indépendant à La Réunion.
            </Text>

            <Text style={styles.footerLinks}>
              <Link href="https://nexmyr.com" style={styles.link}>
                nexmyr.com
              </Link>
              {" · "}
              <Link href="mailto:contact@nexmyr.com" style={styles.link}>
                Me contacter
              </Link>
            </Text>

            <Text style={styles.legal}>
              © {new Date().getFullYear()} Nexmyr. Tous droits réservés.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

const styles = {
  body: {
    backgroundColor: "#F4F0E8",
    fontFamily: "Arial, Helvetica, sans-serif",
    margin: "0 auto",
    padding: "32px 16px",
  },

  container: {
    backgroundColor: "#FFFDFA",
    border: "1px solid #E8DFD1",
    borderRadius: "8px",
    margin: "0 auto",
    maxWidth: "560px",
    padding: "0 32px",
  },

  header: {
    padding: "28px 0 20px",
  },

  logo: {
    color: "#0E0B07",
    fontSize: "24px",
    fontWeight: "700",
    letterSpacing: "3px",
    margin: "0",
  },

  tagline: {
    color: "#827666",
    fontSize: "12px",
    margin: "6px 0 0",
  },

  separator: {
    borderColor: "#E8DFD1",
    margin: "0",
  },

  content: {
    padding: "28px 0",
  },

  footer: {
    padding: "20px 0 24px",
  },

  footerBrand: {
    color: "#0E0B07",
    fontSize: "13px",
    fontWeight: "700",
    margin: "0 0 6px",
  },

  footerText: {
    color: "#827666",
    fontSize: "12px",
    lineHeight: "20px",
    margin: "0 0 12px",
  },

  footerLinks: {
    fontSize: "12px",
    margin: "0 0 16px",
  },

  link: {
    color: "#A76F20",
    textDecoration: "none",
  },

  legal: {
    color: "#A69B8B",
    fontSize: "11px",
    margin: "0",
  },
};
