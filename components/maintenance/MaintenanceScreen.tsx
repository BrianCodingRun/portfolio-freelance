"use client";

import { VERSION_HEADER } from "@/lib/maintenance/version";
import { getCountdown } from "@/lib/maintenance/countdown";
import { formatBack } from "@/lib/maintenance/dates";
import { cn } from "@/lib/utils";
import type { MaintenanceContent } from "@/types/maintenance";
import { useEffect, useState } from "react";
import styles from "./maintenance.module.css";

const BOOKING_URL = "https://calendly.com/nexmyr/premier-echange";
const EMAIL = "contact@nexmyr.com";
const CHECK_MS = 20_000;

type MaintenanceScreenProps = MaintenanceContent & {
  /** Heure du serveur : l'horloge du visiteur peut être décalée. */
  now: number;
};

export function MaintenanceScreen({
  title,
  message,
  booking,
  email,
  backAt,
  now: initialNow,
}: MaintenanceScreenProps) {
  const [now, setNow] = useState(initialNow);
  const remaining = backAt
    ? Math.max(0, Math.ceil((Date.parse(backAt) - now) / 1000))
    : 0;
  const over = remaining === 0;

  useEffect(() => {
    const offset = initialNow - Date.now();
    const timer = setInterval(() => setNow(Date.now() + offset), 1000);
    return () => clearInterval(timer);
  }, [initialNow]);

  // Recharge la page quand le site rouvre, ou quand son texte ou l'heure de
  // retour ont changé. Vérifie aussi juste après la fin du compte à rebours.
  useEffect(() => {
    let version: string | null = null;
    const check = async () => {
      try {
        const response = await fetch(window.location.pathname, {
          method: "HEAD",
          cache: "no-store",
        });
        const current = response.headers.get(VERSION_HEADER);
        version ??= current;
        if (response.ok || (response.status === 503 && current !== version))
          window.location.reload();
      } catch {
        // Hors ligne : nouvel essai au prochain passage.
      }
    };
    const first = setTimeout(() => void check(), 1500);
    const timer = setInterval(() => void check(), CHECK_MS);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, [over]);

  return (
    <div className={styles.page}>
      <div className={styles.main}>
        <Logo />
        <h1 className={styles.title}>{title}</h1>
        {message && <p className={styles.message}>{message}</p>}

        {backAt && !over ? (
          <>
            <Countdown remaining={remaining} />
            <p className={styles.back}>{formatBack(backAt, now)}</p>
            <p>Heure de La Réunion</p>
          </>
        ) : (
          <>
            <div className={styles.wait} aria-hidden>
              <span />
            </div>
            <p className={styles.back}>
              {backAt ? "Encore quelques instants" : "Retour dès que possible"}
            </p>
            <p>Cette page s&apos;actualisera toute seule.</p>
          </>
        )}

        {(booking || email) && (
          <div className={styles.actions}>
            {booking && (
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                Réserver un échange
              </a>
            )}
            {email && <a href={`mailto:${EMAIL}`}>{EMAIL}</a>}
          </div>
        )}
      </div>
      <nav aria-label="Informations légales" className={styles.legal}>
        <a href="/legal">Mentions légales</a>
        <a href="/privacy">Politique de confidentialité</a>
      </nav>
    </div>
  );
}

const SQUARES = [
  [0, 0],
  [3, 0],
  [0, 1],
  [1, 1],
  [3, 1],
  [0, 2],
  [2, 2],
  [3, 2],
  [0, 3],
  [3, 3],
];

function Logo() {
  return (
    <svg
      viewBox="0 0 350 350"
      role="img"
      aria-label="Nexmyr"
      className={styles.logo}
    >
      {SQUARES.map(([x, y]) => (
        <rect
          key={`${x}${y}`}
          x={x * 90}
          y={y * 90}
          width="80"
          height="80"
          fill="currentColor"
        />
      ))}
    </svg>
  );
}

/** Masqué aux lecteurs d'écran : l'heure de retour est écrite dessous. */
function Countdown({ remaining }: { remaining: number }) {
  const { units, withDays } = getCountdown(remaining);

  return (
    <div
      className={cn(styles.countdown, withDays && styles.withDays)}
      aria-hidden
    >
      {units.map(({ label, digits }) => (
        <div key={label} className={styles.unit}>
          <span className={styles.digits}>
            {digits.map(({ value, previous }, index) => (
              <span key={index} className={styles.digit}>
                {/* La clé relance l'animation quand le chiffre change. */}
                <span key={`out${value}`} className={styles.out}>
                  {previous}
                </span>
                <span key={`in${value}`} className={styles.in}>
                  {value}
                </span>
              </span>
            ))}
          </span>
          <small>{label}</small>
        </div>
      ))}
    </div>
  );
}
