"use client";

import { useId, useState, type FormEvent } from "react";
import { Magnetic } from "@/components/motion/Magnetic";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { subscribeToNewsletter } from "@/lib/newsletter";

export type NewsletterProps = {
  /** Optional small label above the heading; leave out when the heading already names the section. */
  eyebrow?: string;
  title: string;
  text: string;
  emailLabel: string;
  consentLabel: string;
  submitLabel: string;
  successText: string;
};

type Status = { state: "idle" | "loading" | "success" } | { state: "error"; message: string };

/** VIP list sign-up. Front-end only: submission goes through lib/newsletter.ts (a stub). */
export function Newsletter({ eyebrow, title, text, emailLabel, consentLabel, submitLabel, successText }: NewsletterProps) {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const id = useId();

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setStatus({ state: "loading" });
    const result = await subscribeToNewsletter(String(form.get("email") ?? ""), form.get("consent") === "on");
    setStatus(result.ok ? { state: "success" } : { state: "error", message: result.error });
  }

  const error = status.state === "error";

  return (
    <section id="vip" aria-labelledby={`${id}-title`} className="on-dark bg-velvet py-(--space-section) text-cream">
      <div className="container-page grid gap-12 md:grid-cols-2 md:items-end">
        <div className="flex flex-col gap-4">
          {eyebrow && <p className="eyebrow text-peach">{eyebrow}</p>}
          <SplitReveal as="h2" id={`${id}-title`} className="font-display text-h1">
            {title}
          </SplitReveal>
          <p className="max-w-md text-body text-peach">{text}</p>
        </div>

        {status.state === "success" ? (
          <p role="status" className="font-display text-h2 motion-safe:animate-[fade-in_var(--dur-base)_var(--ease-out)]">
            <span aria-hidden className="mr-3 text-brass">✓</span>
            {successText}
          </p>
        ) : (
          <form onSubmit={onSubmit} noValidate={false} className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor={`${id}-email`} className="eyebrow text-peach">
                {emailLabel}
              </label>
              <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
                <input
                  id={`${id}-email`}
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  aria-invalid={error || undefined}
                  aria-describedby={`${id}-msg`}
                  placeholder="you@example.com"
                  className="min-h-12 min-w-0 flex-1 border-b border-line-light bg-transparent px-0 text-h3 text-cream placeholder:text-peach/60 focus:border-cream focus:outline-none focus-visible:border-b-2"
                />
                <Magnetic className="self-start">
                <button
                  type="submit"
                  disabled={status.state === "loading"}
                  className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-pill bg-cream px-7 text-small font-semibold text-velvet transition-[color,background-color,transform,scale] duration-(--dur-fast) hover:bg-peach active:scale-[0.97] disabled:opacity-70"
                >
                  {status.state === "loading" ? "Joining…" : submitLabel}
                  {status.state === "loading" ? (
                    <span aria-hidden className="size-4 rounded-full border-2 border-velvet/30 border-t-velvet motion-safe:animate-spin" />
                  ) : (
                    <span aria-hidden className="transition-transform duration-(--dur-fast) group-hover:translate-x-1">
                      →
                    </span>
                  )}
                </button>
                </Magnetic>
              </div>
            </div>
            <label className="flex items-start gap-3 text-small text-peach">
              <input name="consent" type="checkbox" required className="mt-0.5 size-5 shrink-0 accent-coral" />
              <span>{consentLabel}</span>
            </label>
            <p id={`${id}-msg`} role={error ? "alert" : undefined} className="min-h-6 text-small text-coral">
              {error ? status.message : ""}
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
