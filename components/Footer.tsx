import Logo from "@/public/assets/nexmyr_logo.svg";
import Link from "next/link";
import {
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import ConsentSettingsButton from "./ConsentSettingsButton";
import Title from "./Title";

export default function Footer() {
  return (
    <footer className="border-t-2 border-primary bg-card">
      <div className="mx-auto max-w-5xl px-6 pb-12 pt-8 md:py-8">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr] items-start">
          {/* Présentation */}
          <div className="space-y-4">
            <div className="space-y-4">
              <Link href="/" aria-label="Retour à la page d'accueil">
                <Logo className="h-16 w-auto" />
              </Link>
              <p className="mt-2 tracking-wider max-w-xs">
                Créateur de sites web sur-mesure et d'applications à La Réunion
              </p>
            </div>

            <p className="max-w-xs text-sm text-muted-foreground">
              Sites web modernes, performants et conçus pour répondre aux
              besoins réels de votre activité.
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <Title
              level={3}
              className="text-sm md:text-sm text-primary font-semibold uppercase"
            >
              Liens utiles
            </Title>

            <ul className="space-y-2">
              {[
                {
                  title: "Portfolio",
                  href: "/projects",
                  ariaLabel: "Voir mes projets",
                },
                {
                  title: "Prestations",
                  href: "/pricings",
                  ariaLabel: "Consulter mes tarifs",
                },
                {
                  title: "Qui suis-je",
                  href: "/journey",
                  ariaLabel: "Voir mon parcours",
                },
                {
                  title: "Contact",
                  href: "/contact",
                  ariaLabel: "Me contacter",
                },
              ].map((item, index) => (
                <li key={index}>
                  <Link
                    href={item.href}
                    className="text-muted-foreground transition-colors hover:text-primary"
                    aria-label={item.ariaLabel}
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Réseaux */}
          <div className="space-y-4">
            <h4 className="text-primary font-semibold uppercase">
              Restons connectés
            </h4>

            <p className="text-sm text-muted-foreground max-w-72">
              Une idée de projet qui nécessite un outil que je peux construire ?
            </p>

            <div className="flex gap-4">
              {[
                {
                  icon: <FaXTwitter size={16} />,
                  href: "https://x.com/nexmyr_officiel",
                  ariaLabel: "Accéder à mon profil Twitter",
                },
                {
                  icon: <FaInstagram size={16} />,
                  href: "https://www.instagram.com/nexmyr_officiel",
                  ariaLabel: "Accéder à mon profil Instagram",
                },
                {
                  icon: <FaGithub size={16} />,
                  href: "https://github.com/BrianCodingRun",
                  ariaLabel: "Accéder à mon profil Github",
                },
                {
                  icon: <FaLinkedinIn size={16} />,
                  href: "https://www.linkedin.com/company/nexmyr",
                  ariaLabel: "Mon profil Linkedin",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="relative border border-primary/30 p-3 rounded-sm"
                >
                  <Link
                    href={item.href}
                    target="_blank"
                    className="before:absolute before:inset-0 before:content-[''] text-primary"
                    aria-label={item.ariaLabel}
                  >
                    {item.icon}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bas du footer */}
        <div className="mt-12 flex flex-col gap-4 border-t border-primary/20 pt-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Nexmyr — Tous droits réservés</p>

          <div className="flex md:flex-row flex-col md:gap-6 gap-2">
            <Link
              href="/privacy"
              className="hover:text-primary hover:underline transition-colors"
            >
              Politique de confidentialité
            </Link>
            <ConsentSettingsButton className="w-fit cursor-pointer text-left hover:text-primary hover:underline transition-colors" />
            <Link
              href="/legal"
              className="hover:text-primary hover:underline transition-colors"
            >
              Mentions légales
            </Link>

            <Link
              href="/cgv"
              className="hover:text-primary hover:underline transition-colors"
            >
              CGV
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
