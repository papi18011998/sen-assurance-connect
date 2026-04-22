import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";
import { z } from "zod";
import { SiteLayout, PageHeader } from "@/components/site/SiteLayout";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — ASAC Sénégal" },
      {
        name: "description",
        content: "Contactez l'Association Professionnelle des Assureurs et Courtiers du Sénégal.",
      },
      { property: "og:title", content: "Contact — ASAC Sénégal" },
      { property: "og:description", content: "Adresse, téléphone et formulaire de contact." },
    ],
  }),
  component: ContactPage,
});

const contactSchema = z.object({
  name: z.string().trim().min(2, "Nom trop court").max(100),
  email: z.string().trim().email("Email invalide").max(255),
  subject: z.string().trim().min(3, "Sujet requis").max(200),
  message: z.string().trim().min(10, "Message trop court").max(2000),
});

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const result = contactSchema.safeParse(data);
    if (!result.success) {
      const flat: Record<string, string> = {};
      result.error.issues.forEach((i) => { flat[i.path[0] as string] = i.message; });
      setErrors(flat);
      return;
    }
    setErrors({});
    setSubmitted(true);
  }

  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Nous écrire"
        title="Contactez l'ASAC Sénégal"
        description="Notre équipe est à votre écoute pour toute question relative à l'association, à l'adhésion ou au secteur de l'assurance."
      />

      <section className="py-20">
        <div className="container-page grid gap-12 lg:grid-cols-3">
          {/* Coordonnées */}
          <div className="space-y-5 lg:col-span-1">
            {[
              { icon: MapPin, title: "Adresse", text: "Avenue Léopold Sédar Senghor\nImmeuble Fahd, 4ème étage\nPlateau, Dakar — Sénégal" },
              { icon: Phone, title: "Téléphone", text: "+221 33 821 00 00\n+221 77 555 12 34" },
              { icon: Mail, title: "Email", text: "contact@apac-senegal.sn\nadhesion@apac-senegal.sn" },
              { icon: Clock, title: "Horaires", text: "Lundi — Vendredi\n08h30 — 17h30" },
            ].map((c) => (
              <div key={c.title} className="rounded-lg border border-border bg-card p-6 shadow-[var(--shadow-card)]">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-md bg-primary text-gold">
                    <c.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold text-primary">{c.title}</h3>
                    <p className="mt-1.5 whitespace-pre-line text-sm text-muted-foreground">{c.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Formulaire */}
          <div className="lg:col-span-2">
            <div className="rounded-lg border border-border bg-card p-8 shadow-[var(--shadow-card)] md:p-10">
              <h2 className="font-display text-2xl font-bold text-primary">Envoyez-nous un message</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Nous nous engageons à vous répondre sous 48 heures ouvrées.
              </p>

              {submitted ? (
                <div className="mt-8 rounded-md border border-gold/40 bg-gold/10 p-6 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-gold" />
                  <h3 className="mt-4 font-display text-lg font-semibold text-primary">Message envoyé</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Merci pour votre message. Notre équipe vous recontactera très prochainement.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                  <div className="grid gap-5 md:grid-cols-2">
                    <Field label="Nom complet *" name="name" error={errors.name} />
                    <Field label="Email *" name="email" type="email" error={errors.email} />
                  </div>
                  <Field label="Sujet *" name="subject" error={errors.subject} />
                  <Field label="Message *" name="message" textarea error={errors.message} />

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-md bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground hover:bg-navy-light transition-colors"
                  >
                    <Send className="h-4 w-4" /> Envoyer le message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

function Field({
  label,
  name,
  type = "text",
  textarea,
  error,
}: {
  label: string;
  name: string;
  type?: string;
  textarea?: boolean;
  error?: string;
}) {
  const cls =
    "w-full rounded-md border border-border bg-background px-4 py-3 text-sm focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30";
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-foreground">{label}</span>
      {textarea ? (
        <textarea name={name} rows={5} maxLength={2000} className={cls} />
      ) : (
        <input name={name} type={type} maxLength={255} className={cls} />
      )}
      {error && <span className="mt-1 block text-xs text-destructive">{error}</span>}
    </label>
  );
}
