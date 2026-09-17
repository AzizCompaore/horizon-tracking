import React from 'react';
import { Logo } from './Logo';
import { Language, NavPage } from '../types';
import { translations } from '../data/translations';
import {
  MapPin,
  Phone,
  Mail,
  Shield,
  ArrowRight,
  Globe,
  Lock,
} from 'lucide-react';

interface FooterProps {
  language: Language;
  onNavigate: (page: NavPage) => void;
  onOpenLegal: (type: 'mentions' | 'privacy' | 'cgu') => void;
  onOpenQuoteModal: () => void;
  onOpenPortal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  language,
  onNavigate,
  onOpenLegal,
  onOpenQuoteModal,
  onOpenPortal,
}) => {
  const t = translations[language].footer;

  return (
    <footer className="bg-[#F5F5F7] text-[#6E6E73] border-t border-black/[0.05] pt-16 pb-12 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-black/[0.05]">
          {/* Col 1 & 2: Brand & Mission */}
          <div className="lg:col-span-2 space-y-4">
            <Logo variant="dark" size="sm" />
            <p className="text-[#6E6E73] text-xs leading-relaxed max-w-sm">
              {t.desc}
            </p>

            <div className="space-y-2 pt-2 text-[#515154]">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Abidjan, Côte d’Ivoire • Plateau & Cocody</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#1D1D1F] flex-shrink-0" />
                <a href="tel:+2250788442211" className="hover:text-emerald-700 font-mono font-semibold">
                  +225 07 88 44 22 11
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#86868B] flex-shrink-0" />
                <a href="mailto:contact@horizon-tracking.ci" className="hover:text-emerald-700 font-mono">
                  contact@horizon-tracking.ci
                </a>
              </div>
            </div>
          </div>

          {/* Col 3: Solutions */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-[#1D1D1F] uppercase tracking-wider">
              {t.solutionsTitle}
            </h4>
            <ul className="space-y-2.5">
              <li>
                <button
                  onClick={() => onNavigate('solutions')}
                  className="hover:text-[#1D1D1F] transition-colors text-left"
                >
                  Gestion de Flotte & Télématique
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('demo')}
                  className="hover:text-[#1D1D1F] transition-colors text-left"
                >
                  Carte GPS en Temps Réel
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('surveillance')}
                  className="hover:text-[#1D1D1F] transition-colors text-left"
                >
                  Vidéosurveillance & Dashcams IA
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('solutions')}
                  className="hover:text-[#1D1D1F] transition-colors text-left"
                >
                  Sondes Anti-Siphonnage
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Secteurs & Tarifs */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-[#1D1D1F] uppercase tracking-wider">
              Navigation
            </h4>
            <ul className="space-y-2.5">
              <li>
                <button
                  onClick={() => onNavigate('tarifs')}
                  className="hover:text-[#1D1D1F] transition-colors text-left"
                >
                  Tarifs & Abonnements
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('sectors')}
                  className="hover:text-[#1D1D1F] transition-colors text-left"
                >
                  Transport Routier & Chantiers
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-[#1D1D1F] transition-colors text-left"
                >
                  À Propos d’Horizon Tracking
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="hover:text-[#1D1D1F] transition-colors text-left"
                >
                  Nous Contacter à Abidjan
                </button>
              </li>
            </ul>
          </div>

          {/* Col 5: Actions Rapides */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-[#1D1D1F] uppercase tracking-wider">
              Accès
            </h4>
            <div className="space-y-2">
              <button
                onClick={onOpenQuoteModal}
                className="w-full flex items-center justify-between px-4 py-2.5 rounded-full bg-[#1D1D1F] hover:bg-black text-white font-semibold transition-all shadow-xs text-xs"
              >
                <span>Demander un Devis</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={onOpenPortal}
                className="w-full flex items-center justify-between px-4 py-2.5 rounded-full bg-white hover:bg-slate-50 text-[#1D1D1F] border border-black/[0.08] transition-colors shadow-xs font-semibold text-xs"
              >
                <span className="flex items-center gap-2">
                  <Shield className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Espace Client Flotte</span>
                </span>
                <ArrowRight className="w-3 h-3 text-[#86868B]" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[#86868B]">
          <p>© 2026 Horizon Tracking Côte d’Ivoire. Tous droits réservés.</p>
          <div className="flex items-center gap-6">
            <button
              onClick={() => onOpenLegal('mentions')}
              className="hover:text-[#1D1D1F] transition-colors"
            >
              Mentions Légales
            </button>
            <button
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-[#1D1D1F] transition-colors"
            >
              Confidentialité
            </button>
            <button
              onClick={() => onOpenLegal('cgu')}
              className="hover:text-[#1D1D1F] transition-colors"
            >
              Conditions Générales
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
