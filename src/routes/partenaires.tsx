import { createFileRoute, Link } from "@tanstack/react-router";
import { Building2, GraduationCap, Landmark, Globe } from "lucide-react";
import { SiteLayout, PageHeader } from "@/components/site/SiteLayout";

export const Route = createFileRoute("/partenaires")({
  head: () => ({
    meta: [
      { title: "Partenaires — ASAC Sénégal" },
      {
        name: "description",
        content: "Institutions, organisations et entreprises qui accompagnent l'ASAC Sénégal.",
      },
      { property: "og:title", content: "Partenaires — ASAC Sénégal" },
      { property: "og:description", content: "Nos partenaires institutionnels et techniques." },
    ],
  }),
  component: PartnersPage,
});

const categories = [
  {
    icon: Landmark,
    title: "Institutions publiques",
    partners: ["Ministère des Finances et du Budget", "Direction des Assurances", "BCEAO", "Trésor Public du Sénégal"],
  },
  {
    icon: Globe,
    title: "Organisations régionales",
    partners: ["CIMA — Conférence Interafricaine des Marchés d'Assurances", "FANAF", "UEMOA", "CIPRES"],
  },
  {
    icon: GraduationCap,
    title: "Partenaires académiques",
    partners: ["ISM Dakar", "Université Cheikh Anta Diop", "IIA — Institut International de l'Assurance", "BEM Dakar"],
  },
  {
    icon: Building2,
    title: "Partenaires techniques",
    partners: ["Cabinets d'expertise comptable", "Cabinets d'avocats spécialisés", "Éditeurs logiciels assurance", "Bureaux d'expertise"],
  },
];

function PartnersPage() {
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Écosystème"
        title="Nos partenaires"
        description="L'ASAC Sénégal s'appuie sur un large réseau d'institutions, d'organisations régionales et de partenaires techniques pour porter ses missions."
      />

      <section className="py-20">
        <div className="container-page">
          <div className="grid gap-8 md:grid-cols-2">
            {categories.map((c) => (
              <div key={c.title} className="rounded-lg border border-border bg-card p-8 shadow-[var(--shadow-card)]">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary text-gold">
                    <c.icon className="h-5 w-5" />
                  </div>
                  <h2 className="font-display text-xl font-bold text-primary">{c.title}</h2>
                </div>
                <div className="gold-divider mt-5" />
                <ul className="mt-6 space-y-3">
                  {c.partners.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-sm text-foreground/80">
                      <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gold" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Logo grid placeholder */}
          <div className="mt-16">
            <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Ils nous font confiance
            </p>
            <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
              {Array.from({ length: 12 }).map((_, i) => (
                <div
                  key={i}
                  className="flex aspect-[3/2] items-center justify-center rounded-md border border-border bg-card text-xs font-semibold text-muted-foreground"
                >
                  Logo {i + 1}
                </div>
              ))}
            </div>
          </div>

          {/* CTA Become partner */}
          <div className="mt-20 rounded-lg bg-primary p-10 text-primary-foreground md:p-14">
            <div className="grid items-center gap-8 md:grid-cols-3">
              <div className="md:col-span-2">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Partenariat</p>
                <h3 className="mt-3 font-display text-2xl font-bold md:text-3xl">
                  Devenez partenaire de l'ASAC Sénégal
                </h3>
                <p className="mt-4 text-primary-foreground/80">
                  Associez votre marque à l'organisation de référence du secteur de l'assurance au
                  Sénégal et bénéficiez d'une visibilité exclusive auprès de notre communauté.
                </p>
              </div>
              <div className="md:text-right">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-md bg-gold px-7 py-3.5 text-sm font-semibold text-gold-foreground hover:shadow-[var(--shadow-gold)] transition-shadow"
                >
                  Nous contacter
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
