/** Réponse de l'administration : faut-il fermer le site ? */
export type MaintenanceState = {
  /** En cours, ou sur le point de commencer. */
  closure: {
    from: string;
    /** Réouverture automatique. */
    until: string | null;
    backAt: string | null;
    /** Empreinte de la clé qui laisse passer le propriétaire. */
    accessHash: string;
  } | null;
  title: string;
  message: string;
  booking: boolean;
  email: boolean;
};

/** Contenu de la page de maintenance. */
export type MaintenanceContent = {
  title: string;
  message: string;
  booking: boolean;
  email: boolean;
  /** null : aucune heure annoncée. */
  backAt: string | null;
};
