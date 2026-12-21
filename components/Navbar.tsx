"use client";

import { Button, buttonVariants } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { fade, mobileMenu, slideUp, slideUpSkew } from "@/lib/motion/";
import { cn } from "@/lib/utils";
import Logo from "@/public/assets/nexmyr_logo.svg";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronRight,
  CodeXml,
  Monitor,
  ScanSearch,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import SquareEffect from "./SquareEffect";
import { ToggleTheme } from "./ToggleTheme";
import { Separator } from "./ui/separator";

type SubItem = {
  name: string;
  description: string;
  picture: string;
  href: string;
  icon: LucideIcon;
  picturePosition?: string;
};

type Navlink = {
  name: string;
  href: string;
  items?: SubItem[];
};

const navLinks: Navlink[] = [
  {
    name: "Projets",
    href: "/projects",
  },
  {
    name: "Prestations",
    href: "/pricings",
    items: [
      {
        name: "Audit sites web",
        description: "Pour un projet de refonte de votre site web.",
        picture: "/images/pricings/sites-web.webp",
        href: "/audit-sites-web",
        icon: ScanSearch,
        picturePosition: "center 15%",
      },
      {
        name: "Sites web",
        description: "Présentez votre entreprise, développez votre visibilité.",
        picture: "/images/pricings/sites-web.webp",
        href: "/pricings/sites-web",
        icon: Monitor,
        picturePosition: "center 80%",
      },
      {
        name: "Applications",
        description:
          "Des solutions métier pour répondre aux besoins de votre entreprise.",
        picture: "/images/pricings/applications.webp",
        href: "/pricings/applications",
        icon: CodeXml,
      },
      {
        name: "Maintenance",
        description: "Mises à jour, sécurité et sauvegardes de votre site.",
        picture: "/images/pricings/maintenance.webp", // adapte au bon fichier
        href: "/pricings/maintenance",
        icon: ShieldCheck,
      },
    ],
  },
  {
    name: "Kap numérik",
    href: "/kap-numerik",
  },
  {
    name: "Qui suis-je",
    href: "/journey",
  },
  {
    name: "Contact",
    href: "/contact",
  },
];

const panelVariants = {
  enter: (dir: number) => ({ x: dir * 40, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir * -40, opacity: 0 }),
};

const socials = [
  {
    name: "Twitter",
    Icon: FaXTwitter,
    href: "https://x.com/nexmyr_officiel",
  },
  {
    name: "Instagram",
    Icon: FaInstagram,
    href: "https://www.instagram.com/nexmyr_officiel",
  },
  {
    name: "Github",
    Icon: FaGithub,
    href: "https://github.com/BrianCodingRun",
  },
  {
    name: "Linkedin",
    Icon: FaLinkedinIn,
    href: "https://www.linkedin.com/company/nexmyr",
  },
];

export default function Navbar({ isScrolled }: { isScrolled: boolean }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activePanel, setActivePanel] = useState<string | null>(null);
  // 1 = on avance vers le sous-panneau, -1 = on revient en arrière
  const [direction, setDirection] = useState<1 | -1>(1);
  const pathname = usePathname();

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
    setActivePanel(null);
    setDirection(1);
  };

  const openPanel = (name: string) => {
    setDirection(1);
    setActivePanel(name);
  };

  const closePanel = () => {
    setDirection(-1);
    setActivePanel(null);
  };

  const activeLink = navLinks.find((link) => link.name === activePanel);

  return (
    <NavigationMenu
      className="flex items-center justify-between max-w-full h-20"
      align="center"
    >
      <div className="flex items-center shrink-0">
        <Link
          href="/"
          aria-label="retour vers la page d'accueil"
          prefetch={false}
          className="text-center"
        >
          <Logo
            className={`w-12 h-12 md:w-14 md:h-14 origin-left transition-transform duration-100 ${
              isScrolled ? "scale-[0.85]" : "scale-100"
            }`}
          />
        </Link>
      </div>

      {/* NAVIGATION DESKTOP */}
      <NavigationMenuList className="hidden md:flex">
        {navLinks.map((link) => (
          <NavigationMenuItem key={link.href}>
            {link.items ? (
              <>
                <NavigationMenuTrigger>{link.name}</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-148 grid-cols-2 gap-3 p-3">
                    {link.items.map((item, index) => (
                      <li key={item.href}>
                        <NavigationMenuLink
                          render={
                            <Link
                              href={item.href}
                              className="group relative isolate flex h-56 flex-col justify-between overflow-hidden rounded-sm border px-4 py-5 focus-visible:ring-2 focus-visible:ring-primary"
                            >
                              {/* Image de fond + voile sombre pour la lisibilité */}
                              <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[50%] overflow-hidden"
                              >
                                <Image
                                  src={item.picture}
                                  alt=""
                                  fill
                                  sizes="(max-width: 767px) 100vw, 33vw"
                                  className="
                                    object-cover object-center
                                    grayscale sepia
                                    opacity-50
                                    transition-transform duration-300
                                    group-hover:scale-105
                                  "
                                />

                                {/* Fondu progressif vers la couleur de la carte */}
                                <div
                                  className="
                                    absolute inset-0
                                    bg-linear-to-b
                                    from-card/45
                                    via-card/65
                                    to-card
                                  "
                                />
                              </div>

                              <div className="w-full flex items-start justify-between">
                                <span className="text-sm text-primary">
                                  {String(index + 1).padStart(2, "0")}
                                </span>
                                <item.icon className="h-8 w-8 text-primary" />
                              </div>

                              <div className="space-y-1.5">
                                <p className="text-xl font-medium">
                                  {item.name}
                                </p>
                                <p className="line-clamp-3 text-sm text-muted-foreground font-normal">
                                  {item.description}
                                </p>
                              </div>
                            </Link>
                          }
                        />
                      </li>
                    ))}
                  </ul>
                  <div className="pt-4 pb-1 px-4 space-y-2">
                    <Separator />
                    <div className="flex items-center justify-end">
                      <Link
                        href="/pricings"
                        className={cn(
                          buttonVariants({ variant: "link" }),
                          "group gap-0.5",
                        )}
                      >
                        Voir toutes les prestations
                        <ArrowUpRight className="size-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </NavigationMenuContent>
              </>
            ) : (
              <NavigationMenuLink
                render={<Link href={link.href}>{link.name}</Link>}
              />
            )}
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>

      {/* SWITCH THEME */}
      <div className="hidden md:block">
        <ToggleTheme />
      </div>

      {/* BOUTON MENU MOBILE */}
      <div className="md:hidden flex items-center">
        <ToggleTheme />
        <Button
          onClick={toggleMenu}
          variant="link"
          aria-expanded={isOpen}
          className="inline-flex p-0 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white"
        >
          <span className="sr-only">Ouvrir le menu principal</span>

          <div className="relative w-10 h-10">
            <span className="w-6 h-0.5 absolute top-3 left-2/4 -translate-2/4 block bg-neutral-700 dark:bg-zinc-200" />
            <span className="w-6 h-0.5 absolute top-5 left-2/4 -translate-2/4 block bg-neutral-700 dark:bg-zinc-200" />
            <span className="w-6 h-0.5 absolute top-7 left-2/4 -translate-2/4 block bg-neutral-700 dark:bg-zinc-200" />
          </div>
        </Button>
      </div>

      {/* MENU MOBILE */}
      <AnimatePresence mode="wait">
        {isOpen && (
          <motion.div
            variants={mobileMenu}
            initial="closed"
            animate="open"
            exit="closed"
            className="md:hidden z-50 fixed inset-0 w-full min-h-svh flex flex-col justify-between bg-background py-6 px-4 overflow-hidden"
          >
            <motion.div
              variants={fade}
              className="flex items-center justify-between"
            >
              <Link
                href="/"
                aria-label="retour vers la page d'accueil"
                prefetch={false}
                onClick={toggleMenu}
              >
                <Logo className="w-12 h-12 md:w-16 md:h-16" />
              </Link>
              <ToggleTheme />
            </motion.div>

            {/* PANNEAUX : menu principal <-> sous-liens */}
            <div className="my-6 pb-6 overflow-x-hidden overflow-y-auto">
              <AnimatePresence mode="wait" initial={false} custom={direction}>
                {!activeLink ? (
                  <motion.div
                    key="main-panel"
                    custom={direction}
                    variants={panelVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="space-y-3"
                  >
                    {navLinks.map((link) => (
                      <div key={link.href} className="overflow-y-hidden py-2">
                        <motion.div
                          variants={slideUpSkew}
                          initial="closed"
                          animate="open"
                          exit="closed"
                          style={{ transformOrigin: "left bottom" }}
                        >
                          {link.items ? (
                            <button
                              type="button"
                              onClick={() => openPanel(link.name)}
                              className={`${
                                pathname.startsWith(link.href)
                                  ? "text-primary"
                                  : ""
                              } flex w-full items-end justify-between text-left text-5xl font-semibold transition-colors focus:underline`}
                            >
                              {link.name}
                              <ChevronRight className="h-8 w-8 shrink-0 text-muted-foreground" />
                            </button>
                          ) : (
                            <Link
                              href={link.href}
                              onClick={toggleMenu}
                              className={`${
                                pathname === link.href ? "text-primary" : ""
                              } text-5xl transition-colors block font-semibold focus:underline`}
                            >
                              {link.name}
                            </Link>
                          )}
                        </motion.div>
                      </div>
                    ))}
                  </motion.div>
                ) : (
                  <motion.div
                    key={`panel-${activeLink.name}`}
                    custom={direction}
                    variants={panelVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                  >
                    <Button
                      variant="link"
                      type="button"
                      onClick={closePanel}
                      className="px-0 flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus:underline"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      Retour
                    </Button>

                    <ul className="mt-6 flex flex-col gap-3 pr-2">
                      {activeLink.items?.map((item, index) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={toggleMenu}
                            className="group block overflow-hidden rounded-lg border bg-card transition-colors active:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                          >
                            {/* En-tête : image + fondu vers la couleur de la carte */}
                            <div className="relative h-24 overflow-hidden">
                              <Image
                                src={item.picture}
                                alt=""
                                fill
                                sizes="(max-width: 767px) 100vw, 33vw"
                                style={{
                                  objectPosition:
                                    item.picturePosition ?? "center",
                                }}
                                className="object-cover grayscale sepia opacity-50 transition-transform duration-300 group-active:scale-105"
                              />
                              <div
                                aria-hidden="true"
                                className="absolute inset-0 bg-linear-to-b from-card/85 via-card/25 to-card"
                              />
                              <span
                                aria-hidden="true"
                                className="absolute left-3 top-3 rounded-md bg-background/70 px-2 py-0.5 font-mono text-xs text-primary backdrop-blur-sm"
                              >
                                {String(index + 1).padStart(2, "0")}
                              </span>
                              <span className="absolute right-3 top-3 grid size-8 place-items-center rounded-md bg-background/70 text-primary backdrop-blur-sm">
                                <item.icon
                                  aria-hidden="true"
                                  className="size-4"
                                />
                              </span>
                            </div>

                            {/* Texte : remonte légèrement dans le fondu */}
                            <div className="relative -mt-5 flex items-center gap-3 px-4 pb-4">
                              <div className="min-w-0 flex-1 space-y-1">
                                <p className="text-lg font-semibold">
                                  {item.name}
                                </p>
                                <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                  {item.description}
                                </p>
                              </div>
                              <ChevronRight
                                aria-hidden="true"
                                className="size-4 shrink-0 text-primary transition-transform group-active:translate-x-0.5"
                              />
                            </div>
                          </Link>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={activeLink.href}
                      onClick={toggleMenu}
                      className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-primary underline-offset-4 hover:underline"
                    >
                      Voir toutes les prestations
                      <ChevronRight aria-hidden="true" className="size-4" />
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* RÉSEAUX SOCIAUX MOBILE */}
            <div className="overflow-y-hidden flex items-center justify-between">
              <motion.div
                variants={slideUp}
                initial="closed"
                animate="open"
                exit="closed"
                className="flex items-center gap-2"
              >
                {socials.map(({ name, Icon, href }) => (
                  <Link
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Lien vers mon profil ${name}`}
                    className="text-muted-foreground transition-all hover:-translate-y-0.5 hover:text-primary"
                  >
                    <Icon className="w-4 h-4" />
                  </Link>
                ))}
              </motion.div>
              <motion.div
                variants={slideUp}
                initial="closed"
                animate="open"
                exit="closed"
              >
                <Button
                  variant="link"
                  className="p-0 text-sm font-normal text-muted-foreground"
                  onClick={toggleMenu}
                >
                  Fermer le menu
                </Button>
              </motion.div>
            </div>

            <div className="absolute -z-30 -right-44 -bottom-36 -rotate-44 w-124 overflow-y-hidden">
              <div className="space-y-1">
                <SquareEffect size="small" />
                <SquareEffect size="small" />
                <SquareEffect size="small" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </NavigationMenu>
  );
}
