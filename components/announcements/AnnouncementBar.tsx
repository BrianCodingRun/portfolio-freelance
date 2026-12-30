"use client";

import { dismissAnnouncement } from "@/app/actions/announcementActions";
import { formatRemaining, getVisible } from "@/lib/announcements";
import { cn } from "@/lib/utils";
import type { Announcement } from "@/types/announcement";
import {
  ArrowRight,
  Info,
  Tag,
  TriangleAlert,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const TURN_MS = 8_000;
const CLOCK_MS = 10_000;

const ICONS: Record<Announcement["kind"], LucideIcon> = {
  offer: Tag,
  info: Info,
  maintenance: Wrench,
  incident: TriangleAlert,
};

const COLORS: Record<Announcement["color"], string> = {
  gold: "bg-primary text-primary-foreground",
  sand: "bg-accent text-foreground",
  blue: "bg-[#2b4a66] text-[#f5eedc]",
  red: "bg-[#af1d1d] text-[#f5eedc]",
};

type AnnouncementBarProps = {
  announcements: Announcement[];
  /** Messages que ce visiteur a déjà fermés. */
  dismissed: string[];
  /** Heure du serveur, pour un premier affichage identique. */
  now: number;
};

/** Bandeau en haut du site : ses messages passent à tour de rôle. */
export function AnnouncementBar({
  announcements,
  dismissed: initialDismissed,
  now: initialNow,
}: AnnouncementBarProps) {
  const [now, setNow] = useState(initialNow);
  const [dismissed, setDismissed] = useState(initialDismissed);
  const [turn, setTurn] = useState(0);
  const [paused, setPaused] = useState(false);

  const visible = getVisible(
    announcements.filter(({ id }) => !dismissed.includes(id)),
    now,
  );
  const count = visible.length;

  // Une page restée ouverte suit les dates des messages.
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), CLOCK_MS);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (count < 2 || paused) return;
    const timer = setInterval(() => setTurn((value) => value + 1), TURN_MS);
    return () => clearInterval(timer);
  }, [count, paused]);

  if (count === 0) return null;

  const close = (id: string) => {
    setDismissed((ids) => [...ids, id]);
    void dismissAnnouncement(id).catch(console.error);
  };

  return (
    // Les messages sont superposés : la page ne bouge pas quand ils changent.
    <section
      aria-label="Informations"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="grid"
    >
      {visible.map((announcement, index) => (
        <Message
          key={announcement.id}
          announcement={announcement}
          active={index === turn % count}
          now={now}
          onClose={() => close(announcement.id)}
        />
      ))}
    </section>
  );
}

function Message({
  announcement,
  active,
  now,
  onClose,
}: {
  announcement: Announcement;
  active: boolean;
  now: number;
  onClose: () => void;
}) {
  const { kind, title, message, color, countdownTo, button, closable } =
    announcement;
  const Icon = ICONS[kind];

  return (
    <div
      className={cn(
        "col-start-1 row-start-1 min-w-0 transition-[opacity,visibility] duration-500 motion-reduce:transition-none",
        COLORS[color],
        !active && "invisible opacity-0",
      )}
    >
      <div className="mx-auto flex h-full max-w-screen-2xl items-start gap-2.5 px-4 py-2 text-sm font-medium lg:min-h-12 lg:items-center lg:gap-5 lg:px-6 lg:text-base">
        <Icon className="mt-0.5 size-[18px] shrink-0 lg:mt-0" aria-hidden />
        <div className="flex min-w-0 flex-1 flex-col gap-x-5 gap-y-0.5 wrap-anywhere lg:flex-row lg:items-center">
          <p className="flex min-w-0 flex-1 flex-col gap-x-2 gap-y-0.5 lg:flex-row lg:flex-wrap lg:justify-center lg:text-center">
            <strong className="font-bold">{title}</strong>
            <span>{message}</span>
          </p>
          {(countdownTo || button) && (
            <div className="flex flex-wrap items-center gap-x-4 lg:shrink-0 lg:gap-x-5">
              {countdownTo && (
                <span className="whitespace-nowrap tabular-nums">
                  <span className="sr-only">Se termine dans </span>
                  {formatRemaining(countdownTo, now)}
                </span>
              )}
              {button && <BarLink {...button} />}
            </div>
          )}
        </div>
        {closable && (
          <button
            type="button"
            aria-label={`Fermer le message : ${title}`}
            onClick={onClose}
            className="-my-1.5 -mr-3 grid size-11 shrink-0 cursor-pointer place-items-center rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-inset lg:-my-1"
          >
            <X className="size-[18px]" aria-hidden />
          </button>
        )}
      </div>
    </div>
  );
}

function BarLink({ text, href }: { text: string; href: string }) {
  const className =
    "group inline-flex min-h-8 items-center gap-1.5 rounded-sm font-semibold underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-current";
  const content = (
    <>
      {text}
      <ArrowRight
        className="size-4 shrink-0 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
        aria-hidden
      />
    </>
  );

  return href.startsWith("/") ? (
    <Link href={href} className={className}>
      {content}
    </Link>
  ) : (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {content}
    </a>
  );
}
