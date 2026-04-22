import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Shield, Users, Calendar, Award, TrendingUp, HandshakeIcon, BookOpen } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import heroImage from "@/assets/hero-dakar.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ASAC Sénégal — Fédérer les assureurs et courtiers du Sénégal" },
      {
        name: "description",
        content:
          "L'Association Professionnelle des Assureurs et Courtiers du Sénégal — Unis pour protéger, ensemble pour avancer.",
      },
      { property: "og:title", content: "ASAC Sénégal — Assureurs & Courtiers" },
      {
        property: "og:description",
        content: "Fédérer, représenter et promouvoir le secteur de l'assurance au Sénégal.",
      },
    ],
  }),
  component: HomePage,
});

const stats = [
  { value: "75+", label: "Membres actifs" },
  { value: "20", label: "Années d'expérience" },
  { value: "120 Mds", label: "FCFA de primes annuelles" },
  { value: "14", label: "Régions couvertes" },
];

const missions = [
  {
    icon: Shield,
    title: "Représenter la profession",
    text: "Porter la voix unifiée des assureurs et courtiers auprès des autorités, régulateurs et institutions publiques.",
  },
  {
    icon: Award,
    title: "Promouvoir l'éthique",
    text: "Veiller au respect des règles déontologiques et à la protection des assurés sur l'ensemble du territoire.",
  },
  {
    icon: BookOpen,
    title: "Former et informer",
    text: "Renforcer les compétences des professionnels par la formation continue et le partage d'expertise.",
  },
  {
    icon: HandshakeIcon,
    title: "Fédérer les acteurs",
    text: "Créer un espace de dialogue, de collaboration et d'échange entre tous les acteurs du marché.",
  },
];

const news = [
  {
    date: "15 Mars 2026",
    category: "Réglementation",
    title: "Nouvelles dispositions du Code CIMA : ce qui change pour les courtiers",
    excerpt:
      "Le règlement n°005/CIMA/PCMA/PCE/2024 introduit de nouvelles obligations en matière de transparence...",
  },
  {
    date: "02 Mars 2026",
    category: "Événement",
    title: "Forum annuel de l'assurance à Dakar : retour sur une édition record",
    excerpt:
      "Plus de 400 professionnels réunis au King Fahd Palace pour deux jours d'échanges autour de l'inclusion...",
  },
  {
    date: "20 Février 2026",
    category: "Marché",
    title: "Le marché sénégalais de l'assurance enregistre une croissance de 12 %",
    excerpt:
      "Les chiffres consolidés 2025 confirment la dynamique du secteur, porté par l'assurance vie et la microassurance...",
  },
];

function HomePage() {
  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Quartier d'affaires de Dakar"
            width={1920}
            height={1080}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0" style={{ background: "var(--gradient-overlay)" }} />
        </div>

        <div className="container-page relative grid gap-12 py-24 md:py-32 lg:grid-cols-12 lg:py-40">
          <div className="lg:col-span-8">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              Association reconnue d'utilité professionnelle
            </p>
            <h1 className="font-display text-4xl font-bold leading-[1.05] md:text-6xl lg:text-7xl">
              Unis pour protéger,<br />
              <span className="text-gold">ensemble pour avancer.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-primary-foreground/85">
              L'ASAC Sénégal réunit les assureurs et courtiers engagés à bâtir un secteur de
              l'assurance moderne, transparent et au service du développement de notre nation.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/devenir-membre"
                className="inline-flex items-center gap-2 rounded-md bg-gold px-7 py-3.5 text-sm font-semibold text-gold-foreground shadow-[var(--shadow-gold)] transition-transform hover:-translate-y-0.5"
              >
                Devenir membre
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/a-propos"
                className="inline-flex items-center gap-2 rounded-md border border-primary-foreground/30 bg-primary-foreground/5 px-7 py-3.5 text-sm font-semibold text-primary-foreground backdrop-blur transition-colors hover:bg-primary-foreground/10"
              >
                Découvrir l'association
              </Link>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="relative border-t border-primary-foreground/10 bg-primary/40 backdrop-blur">
          <div className="container-page grid grid-cols-2 gap-6 py-8 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center md:text-left">
                <div className="font-display text-3xl font-bold text-gold md:text-4xl">{s.value}</div>
                <div className="mt-1 text-xs uppercase tracking-wider text-primary-foreground/75">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MISSIONS */}
      <section className="py-24 md:py-32">
        <div className="container-page">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Nos missions</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-primary md:text-5xl">
              Une voix forte pour un secteur en pleine mutation
            </h2>
            <div className="gold-divider mx-auto mt-6" />
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              Depuis sa création, l'ASAC Sénégal s'engage à structurer la profession et à
              accompagner ses membres dans leur croissance.
            </p>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {missions.map((m) => (
              <div
                key={m.title}
                className="hover-lift group rounded-lg border border-border bg-card p-7 shadow-[var(--shadow-card)]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary text-gold transition-colors group-hover:bg-gold group-hover:text-primary">
                  <m.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-primary">{m.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Membership band */}
      <section className="bg-primary py-20 text-primary-foreground">
        <div className="container-page grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Rejoignez la communauté
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
              Devenez membre de l'ASAC Sénégal
            </h2>
            <p className="mt-5 leading-relaxed text-primary-foreground/80">
              Accédez à un réseau d'experts, à des événements exclusifs, à une visibilité accrue
              et à des ressources métier de premier plan.
            </p>
          </div>
          <div className="rounded-lg border border-gold/30 bg-primary-foreground/5 p-8 backdrop-blur">
            <ul className="space-y-3 text-sm">
              {[
                "Réseau de plus de 75 professionnels du secteur",
                "Représentation auprès des autorités CIMA et FANAF",
                "Formations certifiantes et veille réglementaire",
                "Visibilité sur l'annuaire officiel des membres",
              ].map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gold" />
                  <span className="text-primary-foreground/90">{b}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/devenir-membre"
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-md bg-gold px-6 py-3 text-sm font-semibold text-gold-foreground transition-transform hover:-translate-y-0.5"
            >
              Démarrer mon adhésion
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* NEWS */}
      <section className="py-24">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Actualités</p>
              <h2 className="mt-3 font-display text-3xl font-bold text-primary md:text-4xl">
                Dernières nouvelles du secteur
              </h2>
              <div className="gold-divider mt-5" />
            </div>
            <Link
              to="/actualites"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-gold"
            >
              Toutes les actualités <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {news.map((n) => (
              <article
                key={n.title}
                className="hover-lift group flex flex-col rounded-lg border border-border bg-card p-7 shadow-[var(--shadow-card)]"
              >
                <div className="flex items-center gap-3 text-xs">
                  <span className="rounded-full bg-gold/15 px-2.5 py-1 font-semibold uppercase tracking-wider text-gold">
                    {n.category}
                  </span>
                  <span className="text-muted-foreground">{n.date}</span>
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold leading-snug text-primary group-hover:text-navy-light">
                  {n.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {n.excerpt}
                </p>
                <Link to="/actualites" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold">
                  Lire l'article <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Quick links */}
      <section className="border-t border-border bg-muted/40 py-20">
        <div className="container-page grid gap-6 md:grid-cols-3">
          {[
            { icon: Users, title: "Annuaire des membres", text: "Retrouvez les compagnies et cabinets adhérents.", to: "/membres" as const },
            { icon: Calendar, title: "Événements à venir", text: "Forums, conférences, ateliers de formation.", to: "/evenements" as const },
            { icon: TrendingUp, title: "Nos partenaires", text: "Institutions et entreprises qui nous accompagnent.", to: "/partenaires" as const },
          ].map((c) => (
            <Link
              key={c.title}
              to={c.to}
              className="hover-lift group flex items-start gap-5 rounded-lg border border-border bg-card p-7"
            >
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-md bg-primary text-gold">
                <c.icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-primary group-hover:text-gold">
                  {c.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{c.text}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
