import Section from "@/components/Section";
import Subtitle from "@/components/Subtitle";
import Title from "@/components/Title";
import { buildMetadata } from "@/lib/metadata";
import { Check, ChevronDown, X } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

/* -------------------------------------------------------------------------- */
/* Réglages à ajuster                                                         */
/* -------------------------------------------------------------------------- */

const CONTACT_HREF = "/contact"; // adapte à ta route de contact
const PRESTATAIRE_ELIGIBLE = false; // passe à true quand tu as plus d'un an d'existence
const ELIGIBLE_FROM = "juin 2027"; // à confirmer selon ta date de début d'activité
const LAST_CHECK = "décembre 2026";
const KAP_EMAIL = "kap-numerik@cr-reunion.fr";
const REGION_URL = "https://www.regionreunion.com";

/* Règles du cadre Kap Numérik 2026, axe « Être visible sur internet » */
const RATE = 0.5;
const CAP_SITE = 500;

/* Exemples chiffrés : modifie les prix si tes packs changent */
const EXAMPLES = [
  { label: "Pack Vitrine", price: 600 },
  { label: "Pack Propulsion", price: 1400 },
  { label: "Projet sur mesure (exemple)", price: 2500 },
];

export const metadata: Metadata = buildMetadata({
  title: "Kap Numérik : aide pour votre site web à La Réunion",
  description: PRESTATAIRE_ELIGIBLE
    ? "Kap Numérik 2026 : la Région Réunion finance 50 % d'un site vitrine ou marchand, jusqu'à 500 €. Conditions, étapes et accompagnement par Nexmyr."
    : "Kap Numérik 2026 : la Région Réunion finance 50 % d'un site vitrine ou marchand, jusqu'à 500 €. Conditions, étapes et démarches à connaître.",
  path: "/kap-numerik",
});

/* -------------------------------------------------------------------------- */
/* Contenu                                                                    */
/* -------------------------------------------------------------------------- */

const COMPANY_CRITERIA = [
  "Siège social à La Réunion, avec l'activité principale sur l'île",
  "Moins de 10 salariés (équivalent temps plein)",
  "Chiffre d'affaires inférieur à 1 M€ HT",
  "Au moins 12 mois d'existence à la date du dépôt",
  "Secteur : artisanat, commerce de détail, hébergement et restauration, enseignement et formation",
];

const PROJECT_CRITERIA = [
  "Un site vitrine ou marchand nouveau pour votre entreprise",
  "Une demande déposée avant le début du projet",
  "Un besoin métier clair, mesuré par au moins un indicateur (demandes de devis, réservations, visites…)",
  "Un projet réalisé dans les 6 mois qui suivent la décision de la Région",
];

const STEPS = [
  {
    title: "Nous cadrons votre projet",
    text: "Nous définissons ensemble votre besoin, puis je vous remets un devis détaillé. Il doit dater de moins de 3 mois au moment du dépôt.",
  },
  {
    title: "Vous déposez votre dossier",
    text: "Sur la plateforme de la Région, pendant un appel à projets et avant le début des travaux. Il faut le devis, une pièce d'identité, un RIB, une attestation de régularité fiscale et sociale, et une attestation sur l'honneur.",
  },
  {
    title: "La Région décide",
    text: "Votre dossier passe en commission. S'il est accepté, vous recevez un arrêté d'attribution et vous disposez de 6 mois pour réaliser le projet.",
  },
  {
    title: "Je réalise votre site",
    text: "Mise en service, formation à la prise en main (2 heures minimum) et rapport de réalisation avec captures d'écran.",
  },
  {
    title: "Vous justifiez et recevez l'aide",
    text: "Vous réglez la facture par virement (ni chèque ni espèces), puis vous transmettez les justificatifs : adresse du site, factures acquittées, relevés bancaires et une publication sur un réseau social avec les hashtags demandés. La subvention est ensuite versée.",
  },
];

const MY_ROLE = [
  "Un devis détaillé, au format attendu par la Région",
  "La mise en service de votre site, dans vos locaux",
  "Au moins 2 heures de formation à la prise en main",
  "Le rapport de réalisation, avec captures d'écran et indicateurs",
  "Tout le travail réalisé par moi, sans sous-traitant",
];

const NOT_FUNDED = [
  "La refonte ou l'amélioration d'un site existant",
  "Les abonnements et licences, comme souvent l'hébergement ou le nom de domaine",
  "La TVA",
  "Le matériel (ordinateur, téléphone…)",
  "Les dépenses engagées avant le dépôt du dossier",
];

const FAQ: { q: string; a: ReactNode }[] = [
  {
    q: "Puis-je déposer le dossier à votre place ?",
    a: "Non. Le dossier doit être déposé et suivi par le dirigeant lui-même, sans intermédiaire. Je vous remets le devis détaillé puis le rapport de réalisation, et je vous explique chaque étape.",
  },
  {
    q: "J'ai déjà un site, puis-je en faire refaire un ?",
    a: (
      <>
        {
          "Pas avec Kap Numérik : l'aide finance une solution nouvelle pour votre entreprise, les refontes sont exclues. Pour une refonte, découvrez "
        }
        <Link
          href="/pricings/sites-web"
          className="underline underline-offset-4 hover:text-foreground"
        >
          mes offres de sites web
        </Link>
        .
      </>
    ),
  },
  {
    q: "Mon association peut-elle en bénéficier ?",
    a: "Le dispositif vise les structures qui exercent une activité économique, dans les secteurs listés plus haut. Une association n'est donc concernée que dans ce cas. Vérifiez auprès de la Région avant de lancer un projet.",
  },
  {
    q: "Puis-je refaire une demande plus tard ?",
    a: "Un même dirigeant ne peut déposer qu'une seule demande. Une nouvelle demande n'est possible que deux ans après la notification de l'arrêté précédent.",
  },
  {
    q: "Quand peut-on déposer une demande ?",
    a: `Le dispositif fonctionne par appels à projets. Chacun fixe son calendrier et un nombre maximal de dossiers. Les dates sont annoncées par la Région : suivez ses publications ou écrivez à ${KAP_EMAIL}.`,
  },
  {
    q: "L'aide est-elle garantie ?",
    a: "Non. La Région instruit chaque dossier et décide. Les règles et les montants peuvent évoluer d'un appel à projets à l'autre.",
  },
];

/* -------------------------------------------------------------------------- */
/* Utilitaires                                                                */
/* -------------------------------------------------------------------------- */

const euro = (n: number) =>
  new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(n);

const aide = (price: number) => Math.min(price * RATE, CAP_SITE);

function SectionBlock({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-border py-14">
      <h2 className="max-w-2xl text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
        {title}
      </h2>
      <div className="mt-8">{children}</div>
    </section>
  );
}

function List({
  items,
  variant = "check",
}: {
  items: string[];
  variant?: "check" | "x";
}) {
  const Icon = variant === "check" ? Check : X;
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-relaxed">
          <Icon
            aria-hidden
            className={
              variant === "check"
                ? "mt-1 size-4 shrink-0 text-primary"
                : "mt-1 size-4 shrink-0 text-muted-foreground"
            }
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/* -------------------------------------------------------------------------- */
/* Page                                                                       */
/* -------------------------------------------------------------------------- */

export default function KapNumerikPage() {
  return (
    <Section className="mx-auto w-full xl:max-w-4xl px-4 pb-24 pt-16 sm:px-6 sm:pt-16">
      {/* En-tête */}
      <div className="pb-14">
        <Title
          level={1}
          className="md:max-w-3xl text-balance text-[26px] font-bold font-default max-sm:leading-8 leading-16 tracking-tight text-neutral-800 dark:text-zinc-300 sm:text-4xl md:text-5xl xl:text-6xl"
        >
          Kap Numérik : la Région Réunion finance la moitié de votre site web,{" "}
          <span className="text-primary">jusqu&apos;à 500&nbsp;€</span>
        </Title>
        <Subtitle className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Pour les petites entreprises de l&apos;île, la Région prend en charge
          50&nbsp;% du coût d&apos;un site vitrine ou marchand. Voici les
          conditions, les étapes et ce que je fais de mon côté.
        </Subtitle>

        <div className="mt-8 border-l-2 border-primary pl-4 leading-relaxed text-muted-foreground">
          {PRESTATAIRE_ELIGIBLE
            ? "Mon entreprise remplit les conditions pour réaliser un projet Kap Numérik."
            : `Transparence : le cadre 2026 demande au prestataire plus d'un an d'existence à la date du devis. Mon entreprise ayant été créée en 2026, je pourrai réaliser des projets Kap Numérik à partir de ${ELIGIBLE_FROM}. En attendant, je peux vous prévenir dès que ce sera possible.`}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href={CONTACT_HREF}
            className="inline-flex h-11 items-center justify-center rounded-sm bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            {PRESTATAIRE_ELIGIBLE
              ? "Demander un devis Kap Numérik"
              : "Me prévenir quand ce sera possible"}
          </Link>
          <Link
            href="#conditions"
            className="inline-flex h-11 items-center justify-center rounded-sm border border-border px-6 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Voir les conditions
          </Link>
        </div>
      </div>

      {/* Montant */}
      <SectionBlock title="Ce que l'aide change sur un devis">
        <p className="max-w-2xl leading-relaxed text-muted-foreground">
          La Région finance 50&nbsp;% du coût hors taxes d&apos;un site vitrine
          ou marchand, dans la limite de {euro(CAP_SITE)}. Le reste est à votre
          charge.
        </p>

        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-lg text-left">
            <caption className="sr-only">
              Exemples de montants d&apos;aide Kap Numérik selon le coût du site
            </caption>
            <thead>
              <tr className="border-b border-border text-sm text-muted-foreground">
                <th scope="col" className="py-3 pr-4 font-medium">
                  Votre site
                </th>
                <th scope="col" className="py-3 pr-4 font-medium">
                  Coût HT
                </th>
                <th scope="col" className="py-3 pr-4 font-medium">
                  Aide de la Région
                </th>
                <th scope="col" className="py-3 font-medium">
                  Reste à votre charge
                </th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {EXAMPLES.map(({ label, price }) => (
                <tr key={label} className="border-b border-border">
                  <th scope="row" className="py-4 pr-4 font-medium">
                    {label}
                  </th>
                  <td className="py-4 pr-4">{euro(price)}</td>
                  <td className="py-4 pr-4 font-semibold text-primary">
                    {euro(aide(price))}
                  </td>
                  <td className="py-4">{euro(price - aide(price))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Exemples indicatifs, calculés sur mes tarifs. Le montant réel dépend
          de votre devis et de la décision de la Région. Le dispositif finance
          aussi d&apos;autres solutions (gestion commerciale, sécurité,
          intelligence artificielle), avec un plafond de 2&nbsp;000&nbsp;€ par
          projet. Cette page ne traite que la création de site.
        </p>
      </SectionBlock>

      {/* Conditions */}
      <SectionBlock id="conditions" title="Qui peut en bénéficier ?">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <h3 className="mb-4 text-lg font-semibold">Votre entreprise</h3>
            <List items={COMPANY_CRITERIA} />
          </div>
          <div>
            <h3 className="mb-4 text-lg font-semibold">Votre projet</h3>
            <List items={PROJECT_CRITERIA} />
          </div>
        </div>
      </SectionBlock>

      {/* Étapes */}
      <SectionBlock title="Comment ça se passe, étape par étape">
        <ol className="max-w-2xl space-y-8">
          {STEPS.map((step, index) => (
            <li key={step.title} className="grid grid-cols-[2rem_1fr] gap-4">
              <span
                aria-hidden
                className="text-2xl font-semibold tabular-nums text-primary"
              >
                {index + 1}
              </span>
              <div>
                <h3 className="font-semibold">{step.title}</h3>
                <p className="mt-1 leading-relaxed text-muted-foreground">
                  {step.text}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </SectionBlock>

      {/* Rôle et limites */}
      <SectionBlock title="Ce que je fais, et ce qui n'est pas financé">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <h3 className="mb-4 text-lg font-semibold">Mon rôle</h3>
            <List items={MY_ROLE} />
          </div>
          <div>
            <h3 className="mb-4 text-lg font-semibold">Hors aide</h3>
            <List items={NOT_FUNDED} variant="x" />
          </div>
        </div>
      </SectionBlock>

      {/* FAQ */}
      <SectionBlock title="Questions fréquentes">
        <div className="max-w-2xl divide-y divide-border border-y border-border">
          {FAQ.map(({ q, a }) => (
            <details key={q} className="group py-1">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-md py-4 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
                {q}
                <ChevronDown
                  aria-hidden
                  className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="pb-4 leading-relaxed text-muted-foreground">{a}</p>
            </details>
          ))}
        </div>
      </SectionBlock>

      {/* Contact et mention */}
      <Section className="px-0 md:px-0 pt-6 md:pt-14">
        <Title
          level={2}
          className="max-w-2xl dark:text-zinc-300 text-neutral-800 text-balance text-2xl font-semibold tracking-tight sm:text-3xl"
        >
          {PRESTATAIRE_ELIGIBLE
            ? "Un projet de site ? Parlons-en avant de déposer votre dossier."
            : "Votre projet de site n'attend pas Kap Numérik ? Parlons-en."}
        </Title>
        <div className="mt-6">
          <Link
            href={CONTACT_HREF}
            className="inline-flex h-11 items-center justify-center rounded-sm bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Échangeons sur votre projet
          </Link>
        </div>
        <p className="mt-10 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Informations issues du cadre Kap Numérik 2026 de la Région Réunion,
          consulté en {LAST_CHECK}. Elles peuvent changer à chaque appel à
          projets : vérifiez toujours les règles officielles sur{" "}
          <a
            href={REGION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 hover:text-foreground"
          >
            regionreunion.com
          </a>{" "}
          ou auprès de {KAP_EMAIL}. Nexmyr n&apos;est pas affilié à la Région
          Réunion et ne garantit pas l&apos;obtention de l&apos;aide.
        </p>
      </Section>
    </Section>
  );
}
