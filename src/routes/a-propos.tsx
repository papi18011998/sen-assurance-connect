import { createFileRoute } from "@tanstack/react-router";
import { Eye, Target, History, Users } from "lucide-react";
import { SiteLayout, PageHeader } from "@/components/site/SiteLayout";
import aboutImg from "@/assets/about-meeting.jpg";

export const Route = createFileRoute("/a-propos")({
  head: () => ({
    meta: [
      { title: "À propos — ASAC Sénégal" },
      {
        name: "description",
        content:
          "Mission, vision et historique de l'Association Professionnelle des Assureurs et Courtiers du Sénégal.",
      },
      { property: "og:title", content: "À propos — ASAC Sénégal" },
      { property: "og:description", content: "Mission, vision, historique et gouvernance." },
    ],
  }),
  component: AboutPage,
});

const timeline = [
  { year: "2005", text: "Création officielle de l'association sous l'impulsion de dix compagnies fondatrices." },
  { year: "2010", text: "Reconnaissance d'utilité professionnelle et signature de la charte d'éthique du secteur." },
  { year: "2015", text: "Lancement du Forum annuel de l'assurance, devenu la référence en Afrique de l'Ouest." },
  { year: "2020", text: "Adhésion à la FANAF et création du programme national de microassurance." },
  { year: "2025", text: "Plus de 75 membres et un secteur consolidé représentant 120 milliards FCFA de primes." },
];

const board = [
  { name: "M. Abdoulaye Diop", role: "Président" },
  { name: "Mme Aïssatou Sarr", role: "Vice-Présidente" },
  { name: "M. Cheikh Mbaye", role: "Secrétaire Général" },
  { name: "Mme Fatou Ndiaye", role: "Trésorière" },
];

function AboutPage() {
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="L'association"
        title="Au service du secteur de l'assurance sénégalais depuis 2005"
        description="L'ASAC Sénégal est l'organisation professionnelle de référence regroupant les compagnies d'assurance et les cabinets de courtage agréés au Sénégal."
      />

      {/* Mission / Vision */}
      <section className="py-24">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <img
              src={aboutImg}
              alt="Réunion professionnelle"
              width={1600}
              height={1000}
              loading="lazy"
              className="rounded-lg shadow-[var(--shadow-elegant)]"
            />
          </div>
          <div className="space-y-10">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-md bg-primary text-gold">
                  <Target className="h-5 w-5" />
                </div>
                <h2 className="font-display text-2xl font-bold text-primary">Notre mission</h2>
              </div>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Fédérer, représenter et défendre les intérêts des assureurs et courtiers du
                Sénégal, tout en promouvant les meilleures pratiques professionnelles et la
                protection des assurés. Nous œuvrons pour un secteur transparent, innovant et
                inclusif.
              </p>
            </div>

            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-md bg-primary text-gold">
                  <Eye className="h-5 w-5" />
                </div>
                <h2 className="font-display text-2xl font-bold text-primary">Notre vision</h2>
              </div>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Faire du Sénégal un pôle régional d'excellence en matière d'assurance, où chaque
                citoyen et chaque entreprise dispose des protections nécessaires pour entreprendre,
                investir et vivre sereinement.
              </p>
            </div>

            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-md bg-primary text-gold">
                  <Users className="h-5 w-5" />
                </div>
                <h2 className="font-display text-2xl font-bold text-primary">Nos valeurs</h2>
              </div>
              <ul className="mt-4 grid grid-cols-2 gap-3 text-sm text-foreground/80">
                {["Intégrité", "Professionnalisme", "Solidarité", "Innovation", "Transparence", "Engagement"].map((v) => (
                  <li key={v} className="flex items-center gap-2 rounded-md border border-border bg-card px-4 py-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold" /> {v}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Historique */}
      <section className="bg-muted/40 py-24">
        <div className="container-page">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-md bg-primary text-gold">
              <History className="h-5 w-5" />
            </div>
            <h2 className="mt-5 font-display text-3xl font-bold text-primary md:text-4xl">
              Notre histoire
            </h2>
            <div className="gold-divider mx-auto mt-5" />
            <p className="mt-5 text-muted-foreground">
              Vingt années au service de la profession et du développement du marché sénégalais.
            </p>
          </div>

          <div className="mx-auto mt-16 max-w-3xl">
            <ol className="relative border-l-2 border-gold/40 pl-8">
              {timeline.map((t) => (
                <li key={t.year} className="mb-10 last:mb-0">
                  <span className="absolute -left-[11px] flex h-5 w-5 items-center justify-center rounded-full bg-gold ring-4 ring-background" />
                  <div className="font-display text-2xl font-bold text-primary">{t.year}</div>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{t.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Bureau */}
      <section className="py-24">
        <div className="container-page">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Gouvernance</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-primary md:text-4xl">
              Le Bureau exécutif
            </h2>
            <div className="gold-divider mx-auto mt-5" />
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {board.map((m) => (
              <div key={m.name} className="rounded-lg border border-border bg-card p-7 text-center shadow-[var(--shadow-card)]">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-primary to-navy-light font-display text-2xl font-bold text-gold">
                  {m.name.split(" ").slice(-1)[0][0]}
                </div>
                <h3 className="mt-5 font-display text-base font-semibold text-primary">{m.name}</h3>
                <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
