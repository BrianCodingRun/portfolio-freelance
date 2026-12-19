"use client";

import { useState } from "react";

import Section from "@/components/Section";
import Subtitle from "@/components/Subtitle";
import Title from "@/components/Title";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Globe,
  LoaderCircle,
  Mail,
  ScanEye,
} from "lucide-react";

import Link from "next/link";

import {
  auditRequestSchema,
  type AuditRequestInput,
} from "@/lib/validations/audit";

interface AuditRequestFormProps {
  initialUrl: string;
}

type FormStatus = "idle" | "loading" | "success" | "error";

export default function AuditRequestForm({
  initialUrl,
}: AuditRequestFormProps) {
  const [websiteUrl, setWebsiteUrl] = useState(initialUrl);
  const [email, setEmail] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState("");
  const [errors, setErrors] = useState<
    Partial<Record<keyof AuditRequestInput, string>>
  >({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (status === "loading" || status === "success") return;

    const result = auditRequestSchema.safeParse({
      websiteUrl,
      email,
    });

    if (!result.success) {
      const nextErrors: Partial<Record<keyof AuditRequestInput, string>> = {};

      for (const issue of result.error.issues) {
        const field = issue.path[0];

        if (
          (field === "websiteUrl" || field === "email") &&
          !nextErrors[field]
        ) {
          nextErrors[field] = issue.message;
        }
      }

      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/audit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          websiteUrl: result.data.websiteUrl,
          email: result.data.email,
          companyWebsite,
        }),
      });

      const data: {
        success?: boolean;
        confirmationSent?: boolean;
        message?: string;
        errors?: Partial<Record<keyof AuditRequestInput, string[]>>;
      } = await response.json();

      if (!response.ok || !data.success) {
        if (response.status === 400 && data.errors) {
          const nextErrors: Partial<Record<keyof AuditRequestInput, string>> =
            {};

          for (const field of ["websiteUrl", "email"] as const) {
            const fieldError = data.errors[field]?.[0];

            if (fieldError) {
              nextErrors[field] = fieldError;
            }
          }

          setErrors(nextErrors);
        }

        throw new Error(
          data.message || "Impossible d'envoyer ta demande pour le moment.",
        );
      }

      setStatus("success");

      if (data.confirmationSent === false) {
        setMessage(
          "Ta demande a bien été transmise à Nexmyr, mais l'e-mail de confirmation n'a pas pu être envoyé. Tu peux être rassuré : ta demande a bien été reçue.",
        );
      } else {
        setMessage(
          "Ta demande a bien été reçue ! Tu recevras un e-mail de confirmation. Je reviendrai vers toi avec mes recommandations sous 48 heures ouvrées.",
        );
      }
    } catch (error) {
      setStatus("error");

      setMessage(
        error instanceof Error
          ? error.message
          : "Une erreur inattendue est survenue. Réessaie dans quelques instants.",
      );
    }
  }

  return (
    <Section className="relative isolate py-12 md:py-20">
      <div className="mx-auto flex w-full max-w-xl flex-col gap-8">
        {/* INTRODUCTION */}
        <div className="flex flex-col items-start gap-4">
          <Badge variant="secondary" className="font-normal">
            <ScanEye className="mr-1 size-3.5" />
            Audit de votre site web
          </Badge>

          <div className="space-y-3">
            <Title
              level={1}
              className="text-3xl font-extrabold uppercase leading-tight tracking-tight text-neutral-800 dark:text-zinc-300 md:text-4xl"
            >
              Donnons un nouveau regard à{" "}
              <span className="text-primary">ton site.</span>
            </Title>

            <Subtitle className="text-base leading-relaxed text-muted-foreground">
              Transmets-moi les informations nécessaires pour que je puisse
              examiner ton site personnellement et te partager mes
              recommandations sous 48 heures ouvrées.
            </Subtitle>
          </div>
        </div>

        {/* FORMULAIRE */}
        <form className="space-y-5" onSubmit={handleSubmit} noValidate>
          <div
            className="absolute -left-[9999px] h-px w-px overflow-hidden"
            aria-hidden="true"
          >
            <label htmlFor="company-website">Ne remplis pas ce champ</label>
            <input
              id="company-website"
              name="companyWebsite"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={companyWebsite}
              onChange={(event) => setCompanyWebsite(event.target.value)}
            />
          </div>

          <div className="space-y-4 rounded-sm border-2 border-secondary-foreground bg-secondary p-5 md:p-6">
            <Field className="gap-2">
              <FieldLabel htmlFor="website-url">
                Adresse de ton site web
              </FieldLabel>

              <div className="relative">
                <Globe
                  aria-hidden="true"
                  className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                />

                <Input
                  id="website-url"
                  name="websiteUrl"
                  type="url"
                  placeholder="https://tonsite.fr"
                  autoComplete="url"
                  required
                  value={websiteUrl}
                  onChange={(event) => setWebsiteUrl(event.target.value)}
                  className="h-12 border-secondary-foreground pl-10"
                  aria-invalid={!!errors.websiteUrl}
                  aria-describedby={
                    errors.websiteUrl ? "website-url-error" : undefined
                  }
                  disabled={status === "loading" || status === "success"}
                />

                {errors.websiteUrl && (
                  <p
                    id="website-url-error"
                    className="text-sm text-destructive"
                    role="alert"
                  >
                    {errors.websiteUrl}
                  </p>
                )}
              </div>
            </Field>

            <Field className="gap-2">
              <FieldLabel htmlFor="email">Ton adresse e-mail</FieldLabel>

              <div className="relative">
                <Mail
                  aria-hidden="true"
                  className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                />

                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="toi@exemple.fr"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="h-12 border-secondary-foreground pl-10"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  disabled={status === "loading" || status === "success"}
                />

                {errors.email && (
                  <p
                    id="email-error"
                    className="text-sm text-destructive"
                    role="alert"
                  >
                    {errors.email}
                  </p>
                )}
              </div>

              <p className="text-xs text-muted-foreground">
                Cette adresse me permettra de confirmer ta demande et de
                t'envoyer mes recommandations.
              </p>
            </Field>

            <Button
              type="submit"
              size="lg"
              className="w-full gap-2"
              disabled={status === "loading" || status === "success"}
            >
              {status === "loading" ? (
                <>
                  Envoi en cours
                  <LoaderCircle
                    className="size-4 animate-spin"
                    aria-hidden="true"
                  />
                </>
              ) : status === "success" ? (
                <>
                  Demande transmise
                  <CheckCircle2 className="size-4" aria-hidden="true" />
                </>
              ) : (
                <>
                  Envoyer ma demande
                  <ArrowRight className="size-4" aria-hidden="true" />
                </>
              )}
            </Button>
          </div>

          {/* RETOUR DE SOUMISSION */}
          {status === "success" && (
            <div
              className="flex items-start gap-3 rounded-sm border border-green-600/30 bg-green-600/5 p-4 text-sm text-green-700 dark:text-green-400"
              role="status"
              aria-live="polite"
            >
              <CheckCircle2
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0"
              />
              <p>{message}</p>
            </div>
          )}

          {status === "error" && (
            <div
              className="rounded-sm border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"
              role="alert"
            >
              {message}
            </div>
          )}

          {/* INFORMATIONS */}
          <div className="flex items-start gap-3 text-sm text-muted-foreground">
            <CheckCircle2
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-primary"
            />

            <p>
              Ta demande sera examinée personnellement. Tu recevras une
              confirmation par e-mail après son enregistrement.
            </p>
          </div>
        </form>
        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
          Tes informations (URL de ton site et adresse e-mail) sont utilisées
          uniquement pour réaliser ton audit gratuit et te recontacter. Elles
          sont conservées 3 ans maximum. Pour en savoir plus ou exercer tes
          droits, consulte la{" "}
          <Link
            href="/privacy"
            className="underline underline-offset-4 transition-colors hover:text-foreground"
          >
            politique de confidentialité
          </Link>
          .
        </p>

        {/* RETOUR */}
        <Link
          href="/"
          className="inline-flex w-fit items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Retour à l'accueil
        </Link>
      </div>
    </Section>
  );
}
