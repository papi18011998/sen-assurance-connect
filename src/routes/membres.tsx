import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search, MapPin, Phone, Mail, Building2 } from "lucide-react";
import { SiteLayout, PageHeader } from "@/components/site/SiteLayout";

export const Route = createFileRoute("/membres")({
  head: () => ({
    meta: [
      { title: "Annuaire des membres — ASAC Sénégal" },
      {
        name: "description",
        content:
          "Découvrez les compagnies d'assurance et cabinets de courtage membres de l'ASAC Sénégal.",
      },
      { property: "og:title", content: "Annuaire des membres — ASAC Sénégal" },
      { property: "og:description", content: "Annuaire officiel des assureurs et courtiers membres." },
    ],
  }),
  component: MembersPage,
});

type Member = {
  name: string;
  type: "Assureur" | "Courtier" | "Réassureur";
  city: string;
  phone: string;
  email: string;
};

const members: Member[] = [
  { name: "AXA Assurances Sénégal", type: "Assureur", city: "Dakar", phone: "+221 33 839 90 90", email: "contact@axa.sn" },
  { name: "Allianz Sénégal", type: "Assureur", city: "Dakar", phone: "+221 33 889 70 70", email: "info@allianz.sn" },
  { name: "SUNU Assurances", type: "Assureur", city: "Dakar", phone: "+221 33 869 30 30", email: "contact@sunu-group.com" },
  { name: "NSIA Assurances", type: "Assureur", city: "Dakar", phone: "+221 33 889 88 00", email: "info@nsia.sn" },
  { name: "Saham Assurance", type: "Assureur", city: "Dakar", phone: "+221 33 859 12 12", email: "contact@sahamassurance.sn" },
  { name: "Cabinet Ascoma Sénégal", type: "Courtier", city: "Dakar", phone: "+221 33 849 56 56", email: "dakar@ascoma.com" },
  { name: "Marsh Sénégal", type: "Courtier", city: "Dakar", phone: "+221 33 821 78 78", email: "marsh.senegal@marsh.com" },
  { name: "Gras Savoye Willis Tower", type: "Courtier", city: "Dakar", phone: "+221 33 869 12 34", email: "contact@grassavoye.sn" },
  { name: "Cabinet Coris Courtage", type: "Courtier", city: "Thiès", phone: "+221 33 952 45 67", email: "info@coris-courtage.sn" },
  { name: "Africa Re Sénégal", type: "Réassureur", city: "Dakar", phone: "+221 33 889 22 11", email: "contact@africa-re.com" },
  { name: "CICA-RE", type: "Réassureur", city: "Dakar", phone: "+221 33 859 88 99", email: "dakar@cica-re.com" },
  { name: "Cabinet Touba Courtage", type: "Courtier", city: "Touba", phone: "+221 33 974 12 12", email: "contact@toubacourtage.sn" },
];

const filters = ["Tous", "Assureur", "Courtier", "Réassureur"] as const;

function MembersPage() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("Tous");
  const [query, setQuery] = useState("");

  const filtered = members.filter((m) => {
    const matchType = filter === "Tous" || m.type === filter;
    const matchQuery = m.name.toLowerCase().includes(query.toLowerCase()) || m.city.toLowerCase().includes(query.toLowerCase());
    return matchType && matchQuery;
  });

  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Annuaire"
        title="Nos membres"
        description="Retrouvez l'ensemble des compagnies d'assurance, cabinets de courtage et réassureurs membres de l'ASAC Sénégal."
      />

      <section className="py-16">
        <div className="container-page">
          {/* Filters */}
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-2">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                    filter === f
                      ? "bg-primary text-primary-foreground"
                      : "border border-border bg-card text-foreground/70 hover:border-gold hover:text-primary"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher un membre, une ville…"
                className="w-full rounded-md border border-border bg-card py-2.5 pl-10 pr-4 text-sm focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
              />
            </div>
          </div>

          <p className="mt-6 text-sm text-muted-foreground">
            <span className="font-semibold text-primary">{filtered.length}</span> membre{filtered.length > 1 ? "s" : ""} trouvé{filtered.length > 1 ? "s" : ""}
          </p>

          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((m) => (
              <article key={m.name} className="hover-lift rounded-lg border border-border bg-card p-6 shadow-[var(--shadow-card)]">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary text-gold">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-gold/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-gold">
                    {m.type}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-primary">{m.name}</h3>
                <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-gold" />{m.city}</li>
                  <li className="flex items-center gap-2"><Phone className="h-3.5 w-3.5 text-gold" />{m.phone}</li>
                  <li className="flex items-center gap-2"><Mail className="h-3.5 w-3.5 text-gold" />{m.email}</li>
                </ul>
              </article>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="py-20 text-center text-muted-foreground">Aucun membre trouvé pour cette recherche.</p>
          )}
        </div>
      </section>
    </SiteLayout>
  );
}
