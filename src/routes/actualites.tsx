import { createFileRoute } from "@tanstack/react-router";
import { Calendar, ArrowRight } from "lucide-react";
import { SiteLayout, PageHeader } from "@/components/site/SiteLayout";

export const Route = createFileRoute("/actualites")({
  head: () => ({
    meta: [
      { title: "Actualités — ASAC Sénégal" },
      {
        name: "description",
        content: "Suivez les dernières actualités du secteur de l'assurance au Sénégal et en Afrique de l'Ouest.",
      },
      { property: "og:title", content: "Actualités — ASAC Sénégal" },
      { property: "og:description", content: "Actualités du secteur de l'assurance au Sénégal." },
    ],
  }),
  component: NewsPage,
});

const articles = [
  {
    date: "15 Mars 2026",
    category: "Réglementation",
    title: "Nouvelles dispositions du Code CIMA : ce qui change pour les courtiers",
    excerpt: "Le règlement n°005/CIMA/PCMA/PCE/2024 introduit de nouvelles obligations en matière de transparence, de gouvernance et de protection des assurés que tous les acteurs doivent intégrer avant fin 2026.",
  },
  {
    date: "02 Mars 2026",
    category: "Événement",
    title: "Forum annuel de l'assurance à Dakar : retour sur une édition record",
    excerpt: "Plus de 400 professionnels réunis au King Fahd Palace pour deux jours d'échanges autour de l'inclusion financière et des nouvelles technologies assurantielles.",
  },
  {
    date: "20 Février 2026",
    category: "Marché",
    title: "Le marché sénégalais de l'assurance enregistre une croissance de 12 %",
    excerpt: "Les chiffres consolidés 2025 confirment la dynamique du secteur, porté par l'assurance vie, la microassurance et les nouvelles offres digitales.",
  },
  {
    date: "10 Février 2026",
    category: "Formation",
    title: "Lancement du certificat ASAC en gestion des risques entreprise",
    excerpt: "En partenariat avec l'ISM Dakar, l'ASAC propose un nouveau cursus certifiant de 120 heures destiné aux cadres du secteur.",
  },
  {
    date: "28 Janvier 2026",
    category: "Partenariat",
    title: "Signature d'un protocole avec la BCEAO sur l'inclusion assurantielle",
    excerpt: "L'ASAC et la Banque Centrale s'associent pour démocratiser l'accès à l'assurance dans les zones rurales du pays.",
  },
  {
    date: "15 Janvier 2026",
    category: "International",
    title: "L'ASAC Sénégal présente à la 49ème Assemblée Générale de la FANAF",
    excerpt: "Notre délégation a participé activement aux travaux de la Fédération des Sociétés d'Assurances de Droit National Africaines à Marrakech.",
  },
];

function NewsPage() {
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Blog & Actualités"
        title="Actualités du secteur"
        description="Veille réglementaire, événements, analyses de marché et communiqués de l'association."
      />

      <section className="py-20">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-3">
            {articles.map((a) => (
              <article key={a.title} className="hover-lift group flex flex-col rounded-lg border border-border bg-card overflow-hidden shadow-[var(--shadow-card)]">
                <div className="aspect-[16/10] bg-gradient-to-br from-primary to-navy-light p-6 flex items-end">
                  <span className="rounded-full bg-gold px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-foreground">
                    {a.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar className="h-3.5 w-3.5 text-gold" />
                    {a.date}
                  </div>
                  <h2 className="mt-4 font-display text-xl font-semibold leading-snug text-primary group-hover:text-navy-light">
                    {a.title}
                  </h2>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">{a.excerpt}</p>
                  <button className="mt-6 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-gold hover:gap-2.5 transition-all">
                    Lire l'article <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16 rounded-lg border border-gold/30 bg-gradient-to-br from-primary to-navy-light p-10 text-center text-primary-foreground">
            <h3 className="font-display text-2xl font-bold">Recevez notre newsletter mensuelle</h3>
            <p className="mt-3 text-primary-foreground/80">
              L'essentiel de l'actualité du secteur dans votre boîte mail, chaque mois.
            </p>
            <form className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row">
              <input
                type="email"
                required
                placeholder="votre@email.sn"
                className="flex-1 rounded-md border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-3 text-sm text-primary-foreground placeholder:text-primary-foreground/50 focus:border-gold focus:outline-none"
              />
              <button type="submit" className="rounded-md bg-gold px-6 py-3 text-sm font-semibold text-gold-foreground hover:shadow-[var(--shadow-gold)] transition-shadow">
                S'abonner
              </button>
            </form>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
