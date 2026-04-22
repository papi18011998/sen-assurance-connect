import { createFileRoute } from "@tanstack/react-router";
import { Calendar, MapPin, Clock, ArrowRight } from "lucide-react";
import { SiteLayout, PageHeader } from "@/components/site/SiteLayout";
import eventsImg from "@/assets/events-conference.jpg";

export const Route = createFileRoute("/evenements")({
  head: () => ({
    meta: [
      { title: "Événements — ASAC Sénégal" },
      {
        name: "description",
        content: "Forums, conférences, ateliers et formations organisés par l'ASAC Sénégal.",
      },
      { property: "og:title", content: "Événements — ASAC Sénégal" },
      { property: "og:description", content: "Calendrier des événements de l'ASAC Sénégal." },
      { property: "og:image", content: eventsImg },
    ],
  }),
  component: EventsPage,
});

const upcoming = [
  {
    date: "12 Mai 2026",
    time: "08h30 — 18h00",
    location: "King Fahd Palace, Dakar",
    title: "Forum National de l'Assurance 2026",
    desc: "Deux jours d'échanges autour du thème : « Assurance, climat et résilience africaine ». Plus de 500 participants attendus, avec des intervenants de la CIMA, de la FANAF, du gouvernement et des plus grandes compagnies du continent.",
    type: "Forum",
  },
  {
    date: "08 Juin 2026",
    time: "09h00 — 13h00",
    location: "Siège APAC, Plateau Dakar",
    title: "Atelier — Conformité LCB-FT pour les courtiers",
    desc: "Atelier pratique animé par la CENTIF sur les obligations de lutte contre le blanchiment de capitaux et le financement du terrorisme dans le secteur de l'assurance.",
    type: "Atelier",
  },
  {
    date: "20 Juin 2026",
    time: "18h00 — 21h00",
    location: "Hôtel Radisson Blu, Dakar",
    title: "Soirée annuelle des membres",
    desc: "Notre traditionnelle soirée de gala et remise des Trophées de l'Assurance Sénégalaise. Sur invitation réservée aux adhérents et partenaires.",
    type: "Networking",
  },
];

const past = [
  { date: "Mars 2026", title: "Forum annuel — édition 2025", attendees: "400+ participants" },
  { date: "Février 2026", title: "Webinaire — Nouveautés CIMA 2026", attendees: "180 professionnels" },
  { date: "Décembre 2025", title: "Assemblée Générale Ordinaire", attendees: "75 membres" },
];

function EventsPage() {
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Calendrier"
        title="Nos événements"
        description="Rencontres, forums, ateliers et formations qui rythment la vie de l'association tout au long de l'année."
      />

      {/* Featured upcoming */}
      <section className="py-20">
        <div className="container-page">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">À venir</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-primary md:text-4xl">
            Prochains événements
          </h2>
          <div className="gold-divider mt-5" />

          <div className="mt-12 space-y-6">
            {upcoming.map((e, idx) => (
              <article
                key={e.title}
                className={`hover-lift grid gap-8 rounded-lg border border-border bg-card p-8 shadow-[var(--shadow-card)] lg:grid-cols-12 ${
                  idx === 0 ? "border-gold/50" : ""
                }`}
              >
                <div className="lg:col-span-3">
                  <div className="rounded-lg bg-primary p-6 text-center text-primary-foreground">
                    <div className="text-xs uppercase tracking-wider text-gold">
                      {e.date.split(" ")[1]}
                    </div>
                    <div className="mt-1 font-display text-5xl font-bold">{e.date.split(" ")[0]}</div>
                    <div className="mt-1 text-sm text-primary-foreground/80">{e.date.split(" ")[2]}</div>
                  </div>
                </div>
                <div className="lg:col-span-9">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-gold/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold">
                      {e.type}
                    </span>
                    {idx === 0 && (
                      <span className="rounded-full bg-primary px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold">
                        Événement phare
                      </span>
                    )}
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-primary">{e.title}</h3>
                  <div className="mt-3 flex flex-wrap gap-5 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-gold" />{e.time}</span>
                    <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-gold" />{e.location}</span>
                  </div>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{e.desc}</p>
                  <button className="mt-6 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-navy-light transition-colors">
                    S'inscrire <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Past events */}
      <section className="bg-muted/40 py-20">
        <div className="container-page">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Rétrospective</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-primary md:text-4xl">
            Événements récents
          </h2>
          <div className="gold-divider mt-5" />

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {past.map((p) => (
              <div key={p.title} className="rounded-lg border border-border bg-card p-6">
                <Calendar className="h-5 w-5 text-gold" />
                <p className="mt-3 text-xs uppercase tracking-wider text-muted-foreground">{p.date}</p>
                <h3 className="mt-2 font-display text-base font-semibold text-primary">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.attendees}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
