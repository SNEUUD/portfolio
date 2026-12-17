"use client";

import { useState } from "react";
import { ArrowUpRight, Send } from "lucide-react";
import { toast } from "sonner";
import { basePath } from "@/lib/utils";
import { monoLabel, pillSolid } from "@/lib/styles";
import type { profile as profileContent } from "@/lib/content";

const fieldClass =
  "w-full rounded-[10px] border border-border-strong bg-background px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-faint focus:border-gold focus-visible:outline-none";

function ContactForm() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = {
      email: formData.get("email"),
      message: formData.get("message"),
      website: formData.get("website"),
    };

    try {
      const res = await fetch(`${basePath}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Erreur lors de l'envoi");
      }

      toast.success("Message envoyé !");
      form.reset();
    } catch (err) {
      const message = err instanceof Error ? err.message : undefined;
      toast.error(message || "Mince, ça n'a pas marché...");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="relative grid gap-5 rounded-[26px] border border-border bg-card p-6 sm:p-8"
    >
      {/* Champ piège pour les robots, invisible pour les visiteurs. */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="grid gap-2">
        <label htmlFor="email" className={`${monoLabel} text-[10px] text-faint`}>
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="vous@exemple.fr"
          autoComplete="email"
          maxLength={254}
          required
          className={fieldClass}
        />
      </div>
      <div className="grid gap-2">
        <label htmlFor="message" className={`${monoLabel} text-[10px] text-faint`}>
          Message
        </label>
        <textarea
          id="message"
          name="message"
          placeholder="Quelques lignes suffisent."
          rows={6}
          maxLength={1000}
          required
          className={`${fieldClass} resize-y`}
        />
      </div>
      <p className="text-xs leading-relaxed text-faint">
        Votre email et votre message ne sont utilisés que pour répondre à votre
        demande. Aucune donnée n&apos;est cédée à des tiers. Voir les mentions
        légales pour en savoir plus.
      </p>
      <button type="submit" disabled={loading} className={`${pillSolid} justify-self-start`}>
        {loading ? "Envoi…" : "Envoyer le message"}
        <Send className="size-4" aria-hidden="true" />
      </button>
    </form>
  );
}

// Section contact : coordonnées à gauche, formulaire à droite.
export function ContactSection({ profile }: { profile: typeof profileContent }) {
  const elsewhere = [
    { href: profile.linkedin_url, label: "LinkedIn" },
    { href: profile.github_url, label: "GitHub" },
    { href: profile.forgejo_url, label: "Forgejo" },
  ].filter((link) => link.href);

  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
      <div>
        <p className="max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
          Un projet, une question ou simplement envie d&apos;échanger ? Envoyez-moi
          quelques lignes via le formulaire ou par email.
        </p>
        <dl className="mt-10 grid gap-6 text-sm">
          <div>
            <dt className={`${monoLabel} text-[10px] text-faint`}>Email</dt>
            <dd className="mt-1.5">
              <a
                href={`mailto:${profile.email}`}
                className="break-all transition-colors hover:text-gold"
              >
                {profile.email}
              </a>
            </dd>
          </div>
          {profile.location && (
            <div>
              <dt className={`${monoLabel} text-[10px] text-faint`}>Basé à</dt>
              <dd className="mt-1.5">{profile.location}</dd>
            </div>
          )}
          <div>
            <dt className={`${monoLabel} text-[10px] text-faint`}>Ailleurs</dt>
            <dd className="mt-1.5 flex flex-wrap gap-x-5 gap-y-2">
              {elsewhere.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-gold"
                >
                  {link.label}
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              ))}
            </dd>
          </div>
        </dl>
      </div>
      <ContactForm />
    </div>
  );
}
