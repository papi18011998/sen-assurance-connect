import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  CheckCircle2,
  Building2,
  Briefcase,
  Globe,
  Award,
  Users,
  TrendingUp,
  BookOpen,
  Eye,
  FileText,
  Send,
  ArrowRight,
} from "lucide-react";
import { z } from "zod";
import { SiteLayout, PageHeader } from "@/components/site/SiteLayout";

export const Route = createFileRoute("/devenir-membre")({
  head: () => ({
    meta: [
      { title: "Devenir membre — ASAC Sénégal" },
      {
        name: "description",
        content:
          "Rejoignez l'ASAC Sénégal : conditions d'adhésion, types de membres, avantages et processus d'inscription complet.",
      },
      { property: "og:title", content: "Devenir membre — ASAC Sénégal" },
      {
        property: "og:description",
        content: "Tout savoir sur l'adhésion à l'Association Professionnelle des Assureurs et Courtiers du Sénégal.",
      },
    ],
  }),
  component: BecomeMemberPage,
});

const memberTypes = [
  {
    icon: Building2,
    title: "Membre Assureur",
    desc: "Compagnies d'assurance agréées au Sénégal exerçant en assurance vie, non-vie ou réassurance.",
    fee: "1 500 000 FCFA / an",
  },
  {
    icon: Briefcase,
    title: "Membre Courtier",
    desc: "Cabinets de courtage enregistrés disposant d'un agrément délivré par la Direction des Assurances.",
    fee: "750 000 FCFA / an",
  },
  {
    icon: Globe,
    title: "Membre Partenaire",
    desc: "Cabinets d'expertise, prestataires technologiques, institutions ou organismes du secteur.",
    fee: "500 000 FCFA / an",
  },
  {
    icon: Award,
    title: "Membre d'Honneur",
    desc: "Personnalités ayant contribué de manière exceptionnelle au développement du secteur.",
    fee: "Sur invitation",
  },
];

const conditions = [
  "Disposer d'un agrément valide délivré par la Direction des Assurances du Sénégal",
  "Exercer son activité dans le respect du Code CIMA et de la réglementation en vigueur",
  "Adhérer à la Charte d'éthique et au Règlement intérieur de l'ASAC Sénégal",
  "Justifier d'au moins 12 mois d'activité effective sur le marché sénégalais",
  "Être à jour de ses obligations fiscales et sociales",
  "Être parrainé par deux membres actifs de l'association",
];

const advantages = [
  { icon: Users, title: "Réseau professionnel", text: "Accès à plus de 75 acteurs majeurs du marché et à des opportunités de business exclusives." },
  { icon: Eye, title: "Visibilité accrue", text: "Présence sur l'annuaire officiel et mise en avant lors de nos événements et publications." },
  { icon: Award, title: "Crédibilité renforcée", text: "Le label APAC, gage de sérieux et de conformité reconnu par les institutions et les clients." },
  { icon: BookOpen, title: "Formations exclusives", text: "Accès privilégié aux formations certifiantes, ateliers techniques et webinaires métiers." },
  { icon: TrendingUp, title: "Veille & expertise", text: "Notes réglementaires, études de marché et analyses sectorielles diffusées en avant-première." },
  { icon: Globe, title: "Représentation institutionnelle", text: "Votre voix portée auprès des autorités, de la CIMA, de la FANAF et des pouvoirs publics." },
];

const steps = [
  { n: "01", title: "Téléchargez le dossier", text: "Récupérez le dossier d'adhésion comprenant le formulaire et la liste des pièces à fournir." },
  { n: "02", title: "Constituez votre dossier", text: "Rassemblez les documents requis et faites parrainer votre demande par deux membres actifs." },
  { n: "03", title: "Déposez votre candidature", text: "Envoyez le dossier complet à adhesion@apac-senegal.sn ou déposez-le au siège de l'association." },
  { n: "04", title: "Examen par le Conseil", text: "Le Conseil d'Administration examine votre dossier lors de sa session mensuelle (délai 30 à 60 jours)." },
  { n: "05", title: "Validation et cotisation", text: "Suite à la validation, vous recevez votre certificat d'adhésion et procédez au règlement de la cotisation." },
  { n: "06", title: "Bienvenue à l'APAC", text: "Vous êtes officiellement membre et accédez à l'ensemble des services et événements de l'association." },
];

const documents = [
  "Formulaire d'adhésion dûment rempli et signé",
  "Copie de l'agrément délivré par la Direction des Assurances",
  "Statuts à jour de la société (copie certifiée conforme)",
  "Registre de Commerce et NINEA",
  "Attestation de régularité fiscale (de moins de 3 mois)",
  "États financiers certifiés des deux derniers exercices",
  "Attestation de couverture en Responsabilité Civile Professionnelle",
  "Lettre de motivation du dirigeant",
  "Lettres de parrainage de deux membres actifs",
  "Engagement signé sur la Charte d'éthique APAC",
];

const adhesionSchema = z.object({
  company: z.string().trim().min(2, "Raison sociale requise").max(200),
  type: z.string().min(1, "Sélectionnez un type"),
  representative: z.string().trim().min(2, "Nom du dirigeant requis").max(150),
  function: z.string().trim().min(2, "Fonction requise").max(100),
  email: z.string().trim().email("Email invalide").max(255),
  phone: z.string().trim().min(8, "Téléphone invalide").max(30),
  address: z.string().trim().min(5, "Adresse requise").max(300),
  ninea: z.string().trim().min(5, "NINEA requis").max(50),
  agrement: z.string().trim().min(3, "N° d'agrément requis").max(50),
  message: z.string().trim().max(1000).optional(),
  consent: z.literal("on", { message: "Vous devez accepter la Charte d'éthique" }),
});

function BecomeMemberPage() {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const result = adhesionSchema.safeParse(data);
    if (!result.success) {
      const flat: Record<string, string> = {};
      result.error.issues.forEach((i) => { flat[i.path[0] as string] = i.message; });
      setErrors(flat);
      window.scrollTo({ top: document.getElementById("formulaire")?.offsetTop ?? 0, behavior: "smooth" });
      return;
    }
    setErrors({});
    setSubmitted(true);
  }

  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Adhésion"
        title="Devenez membre de l'ASAC Sénégal"
        description="Rejoignez l'organisation de référence du secteur de l'assurance au Sénégal et bénéficiez d'un écosystème unique pour faire grandir votre activité."
      />

      {/* Anchor nav */}
      <section className="border-b border-border bg-card">
        <div className="container-page flex flex-wrap gap-2 py-4 text-sm">
          {[
            ["#types", "Types de membres"],
            ["#conditions", "Conditions"],
            ["#avantages", "Avantages"],
            ["#processus", "Processus"],
            ["#documents", "Documents"],
            ["#formulaire", "Formulaire"],
          ].map(([href, label]) => (
            <a key={href} href={href} className="rounded-full border border-border px-4 py-1.5 font-medium text-foreground/70 hover:border-gold hover:text-primary transition-colors">
              {label}
            </a>
          ))}
        </div>
      </section>

      {/* TYPES */}
      <section id="types" className="py-20">
        <div className="container-page">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Catégories</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-primary md:text-4xl">Types de membres</h2>
            <div className="gold-divider mx-auto mt-5" />
            <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">
              L'ASAC Sénégal propose quatre catégories d'adhésion adaptées aux différents profils
              d'acteurs du secteur.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {memberTypes.map((t) => (
              <div key={t.title} className="hover-lift rounded-lg border border-border bg-card p-7 shadow-[var(--shadow-card)]">
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary text-gold">
                  <t.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-primary">{t.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t.desc}</p>
                <div className="mt-5 border-t border-border pt-4">
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">Cotisation</div>
                  <div className="mt-1 font-display text-base font-bold text-gold">{t.fee}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONDITIONS */}
      <section id="conditions" className="bg-muted/40 py-20">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Éligibilité</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-primary md:text-4xl">Conditions d'adhésion</h2>
            <div className="gold-divider mt-5" />
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Pour garantir la qualité et le sérieux de notre communauté, l'adhésion à l'APAC
              Sénégal est encadrée par des critères précis évalués par notre Conseil d'Administration.
            </p>
          </div>
          <ul className="space-y-3">
            {conditions.map((c) => (
              <li key={c} className="flex items-start gap-3 rounded-md border border-border bg-card p-4">
                <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-gold" />
                <span className="text-sm leading-relaxed text-foreground/85">{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* AVANTAGES */}
      <section id="avantages" className="py-20">
        <div className="container-page">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Bénéfices</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-primary md:text-4xl">
              Les avantages d'être membre
            </h2>
            <div className="gold-divider mx-auto mt-5" />
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {advantages.map((a) => (
              <div key={a.title} className="hover-lift rounded-lg border border-border bg-card p-7 shadow-[var(--shadow-card)]">
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-gold text-gold-foreground">
                  <a.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-primary">{a.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESSUS */}
      <section id="processus" className="bg-primary py-20 text-primary-foreground">
        <div className="container-page">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Démarches</p>
            <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">Processus d'inscription</h2>
            <div className="gold-divider mx-auto mt-5" />
            <p className="mx-auto mt-5 max-w-2xl text-primary-foreground/80">
              Six étapes claires pour rejoindre la communauté ASAC Sénégal.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {steps.map((s) => (
              <div key={s.n} className="rounded-lg border border-primary-foreground/10 bg-primary-foreground/5 p-7 backdrop-blur">
                <div className="font-display text-4xl font-bold text-gold">{s.n}</div>
                <h3 className="mt-3 font-display text-lg font-semibold">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-primary-foreground/75">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DOCUMENTS */}
      <section id="documents" className="py-20">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-start">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Pièces à fournir</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-primary md:text-4xl">Documents requis</h2>
            <div className="gold-divider mt-5" />
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Votre dossier d'adhésion doit comprendre l'ensemble des pièces ci-contre. Tout dossier
              incomplet sera retourné à l'expéditeur.
            </p>
            <a
              href="#formulaire"
              className="mt-7 inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-navy-light transition-colors"
            >
              <FileText className="h-4 w-4" /> Démarrer mon adhésion
            </a>
          </div>
          <ul className="space-y-2.5">
            {documents.map((d, i) => (
              <li key={d} className="flex items-start gap-3 rounded-md border border-border bg-card p-4">
                <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-gold/15 text-xs font-bold text-gold">
                  {i + 1}
                </span>
                <span className="text-sm leading-relaxed text-foreground/85">{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FORMULAIRE */}
      <section id="formulaire" className="bg-muted/40 py-20">
        <div className="container-page max-w-4xl">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Pré-inscription</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-primary md:text-4xl">
              Formulaire de demande d'adhésion
            </h2>
            <div className="gold-divider mx-auto mt-5" />
            <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">
              Remplissez ce formulaire de pré-inscription. Notre équipe vous transmettra ensuite le
              dossier complet et vous accompagnera dans les démarches.
            </p>
          </div>

          {submitted ? (
            <div className="mt-10 rounded-lg border border-gold/40 bg-card p-10 text-center shadow-[var(--shadow-card)]">
              <CheckCircle2 className="mx-auto h-14 w-14 text-gold" />
              <h3 className="mt-5 font-display text-2xl font-bold text-primary">Demande enregistrée</h3>
              <p className="mx-auto mt-3 max-w-md text-muted-foreground">
                Merci pour votre intérêt. Notre équipe Adhésions vous contactera sous 48 heures
                ouvrées avec le dossier complet et les prochaines étapes.
              </p>
              <div className="mt-6 inline-flex items-center gap-2 text-sm text-muted-foreground">
                Référence : <span className="font-mono font-semibold text-primary">APAC-{Date.now().toString().slice(-6)}</span>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-10 rounded-lg border border-border bg-card p-8 shadow-[var(--shadow-card)] md:p-10">
              <h3 className="font-display text-lg font-semibold text-primary">Informations sur la structure</h3>
              <div className="mt-5 grid gap-5 md:grid-cols-2">
                <Field label="Raison sociale *" name="company" error={errors.company} />
                <SelectField label="Type d'adhésion *" name="type" error={errors.type} options={["Assureur", "Courtier", "Partenaire"]} />
                <Field label="N° d'agrément *" name="agrement" error={errors.agrement} />
                <Field label="NINEA *" name="ninea" error={errors.ninea} />
                <Field label="Adresse du siège *" name="address" error={errors.address} fullWidth />
              </div>

              <h3 className="mt-10 font-display text-lg font-semibold text-primary">Représentant légal</h3>
              <div className="mt-5 grid gap-5 md:grid-cols-2">
                <Field label="Nom et prénom *" name="representative" error={errors.representative} />
                <Field label="Fonction *" name="function" error={errors.function} />
                <Field label="Email professionnel *" name="email" type="email" error={errors.email} />
                <Field label="Téléphone *" name="phone" error={errors.phone} />
              </div>

              <h3 className="mt-10 font-display text-lg font-semibold text-primary">Message complémentaire</h3>
              <div className="mt-5">
                <Field label="Précisions sur votre demande (optionnel)" name="message" textarea error={errors.message} />
              </div>

              <label className="mt-6 flex items-start gap-3 rounded-md border border-border bg-muted/40 p-4">
                <input type="checkbox" name="consent" className="mt-1 h-4 w-4 accent-[var(--gold)]" />
                <span className="text-sm text-foreground/85">
                  Je m'engage à respecter la <a href="#" className="font-semibold text-gold underline">Charte d'éthique</a> et le Règlement intérieur de l'ASAC Sénégal, et certifie l'exactitude des informations fournies.
                </span>
              </label>
              {errors.consent && <p className="mt-2 text-xs text-destructive">{errors.consent}</p>}

              <button
                type="submit"
                className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-md bg-gold px-7 py-4 text-sm font-semibold text-gold-foreground hover:shadow-[var(--shadow-gold)] transition-shadow md:w-auto"
              >
                <Send className="h-4 w-4" /> Envoyer ma demande d'adhésion
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          )}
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
  fullWidth,
}: {
  label: string;
  name: string;
  type?: string;
  textarea?: boolean;
  error?: string;
  fullWidth?: boolean;
}) {
  const cls =
    "w-full rounded-md border border-border bg-background px-4 py-3 text-sm focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30";
  return (
    <label className={`block ${fullWidth ? "md:col-span-2" : ""}`}>
      <span className="mb-1.5 block text-sm font-medium text-foreground">{label}</span>
      {textarea ? (
        <textarea name={name} rows={4} maxLength={1000} className={cls} />
      ) : (
        <input name={name} type={type} maxLength={255} className={cls} />
      )}
      {error && <span className="mt-1 block text-xs text-destructive">{error}</span>}
    </label>
  );
}

function SelectField({
  label,
  name,
  options,
  error,
}: {
  label: string;
  name: string;
  options: string[];
  error?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-foreground">{label}</span>
      <select
        name={name}
        defaultValue=""
        className="w-full rounded-md border border-border bg-background px-4 py-3 text-sm focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
      >
        <option value="" disabled>Sélectionnez…</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
      {error && <span className="mt-1 block text-xs text-destructive">{error}</span>}
    </label>
  );
}
