import { GLOBAL_INFOS } from "@/constants/global-infos";
import { Link } from "@tanstack/react-router";
import { Shield, Mail, Phone, MapPin, Linkedin, Facebook } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-page grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-md bg-gold text-primary">
              <Shield className="h-5 w-5" strokeWidth={2.2} />
            </div>
            <div className="leading-tight">
              <div className="font-display text-lg font-bold">{GLOBAL_INFOS.title}</div>
              <div className="text-[11px] uppercase tracking-wider text-primary-foreground/70">
                {GLOBAL_INFOS.subtitle}
              </div>
            </div>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-primary-foreground/75">
            L'Association Professionnelle des Assureurs et Courtiers du Sénégal œuvre depuis sa
            création pour la promotion d'un secteur de l'assurance solide, éthique et au service
            des populations.
          </p>
          <div className="mt-5 flex gap-3">
            <a href="#" aria-label="LinkedIn" className="rounded-full border border-primary-foreground/20 p-2 hover:bg-gold hover:text-primary hover:border-gold transition-colors">
              <Linkedin className="h-4 w-4" />
            </a>
            <a href="#" aria-label="Facebook" className="rounded-full border border-primary-foreground/20 p-2 hover:bg-gold hover:text-primary hover:border-gold transition-colors">
              <Facebook className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-display text-base font-semibold text-gold">Navigation</h4>
          <div className="gold-divider mt-2 mb-4" />
          <ul className="space-y-2.5 text-sm text-primary-foreground/80">
            <li><Link to="/a-propos" className="hover:text-gold">À propos</Link></li>
            <li><Link to="/membres" className="hover:text-gold">Annuaire des membres</Link></li>
            <li><Link to="/actualites" className="hover:text-gold">Actualités</Link></li>
            <li><Link to="/evenements" className="hover:text-gold">Événements</Link></li>
            <li><Link to="/partenaires" className="hover:text-gold">Partenaires</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-base font-semibold text-gold">Adhésion</h4>
          <div className="gold-divider mt-2 mb-4" />
          <ul className="space-y-2.5 text-sm text-primary-foreground/80">
            <li><Link to="/devenir-membre" className="hover:text-gold">Devenir membre</Link></li>
            <li><Link to="/devenir-membre" hash="conditions" className="hover:text-gold">Conditions d'adhésion</Link></li>
            <li><Link to="/devenir-membre" hash="avantages" className="hover:text-gold">Avantages membres</Link></li>
            <li><Link to="/devenir-membre" hash="formulaire" className="hover:text-gold">Formulaire d'inscription</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-base font-semibold text-gold">Contact</h4>
          <div className="gold-divider mt-2 mb-4" />
          <ul className="space-y-3 text-sm text-primary-foreground/80">
            <li className="flex gap-3">
              <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0 text-gold" />
              <span>Avenue Léopold Sédar Senghor<br />Plateau, Dakar — Sénégal</span>
            </li>
            <li className="flex gap-3">
              <Phone className="h-4 w-4 mt-0.5 flex-shrink-0 text-gold" />
              <span>+221 33 821 00 00</span>
            </li>
            <li className="flex gap-3">
              <Mail className="h-4 w-4 mt-0.5 flex-shrink-0 text-gold" />
              <span>contact@apac-senegal.sn</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-6 text-xs text-primary-foreground/60 sm:flex-row">
          <p>© {new Date().getFullYear()} ASAC Sénégal — Tous droits réservés.</p>
          <p className="font-display italic text-gold/80">« Unis pour protéger, ensemble pour avancer »</p>
        </div>
      </div>
    </footer>
  );
}
