/** Message du bandeau, tel que l'envoie l'administration. */
export type Announcement = {
  /** Change avec le texte : un message fermé revient s'il est modifié. */
  id: string;
  kind: "offer" | "info" | "maintenance" | "incident";
  title: string;
  message: string;
  color: "gold" | "sand" | "blue" | "red";
  from: string | null;
  until: string | null;
  /** Passe seul, avant les autres. */
  urgent: boolean;
  countdownTo: string | null;
  button: { text: string; href: string } | null;
  closable: boolean;
};
