/** Présentation gérée dans l'administration, page « Mon profil ». */
export type Profile = {
  firstname: string;
  lastname: string;
  job: string;
  bio: string;
  /** Vide : pas de citation. */
  quote: string;
  /** null : la photo du site est gardée. */
  photo: string | null;
};
