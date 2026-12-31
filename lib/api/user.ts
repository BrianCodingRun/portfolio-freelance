// lib/api/user.ts
import type { Profile } from "@/types/user";

/** Affichée si l'administration ne répond pas. */
const DEFAULT_PROFILE: Profile = {
  firstname: "Brian",
  lastname: "Coupama",
  job: "Développeur web & Fondateur de Nexmyr",
  bio: "Passionné par le développement web depuis 2021, j'ai construit mes compétences étape par étape — du titre DWWM jusqu'au Bac+3 CDA. Basé à La Réunion, j'accompagne les entreprises, indépendants et associations de l'île dans la création de sites qui leur ressemblent et qui attirent de vrais clients.",
  quote:
    "J'ai appris à douter, à recommencer, à tenir. C'est ça, aujourd'hui, que je mets dans chaque projet.",
  photo: null,
};

export async function getProfile(): Promise<Profile> {
  try {
    const res = await fetch(`${process.env.API_WEBSITE_URL}/profile`);
    if (!res.ok) return DEFAULT_PROFILE;

    const profile: Partial<Profile> = await res.json();
    return {
      ...DEFAULT_PROFILE,
      ...profile,
      bio: profile.bio || DEFAULT_PROFILE.bio,
    };
  } catch (error) {
    console.error(`Erreur récupération profil: ${error}`);
    return DEFAULT_PROFILE;
  }
}
