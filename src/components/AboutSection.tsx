import React from 'react';
import { TESTIMONIALS_DATA, FAQS } from '../data/mockData';
import { Language } from '../types';
import {
  Building,
  Users,
  Target,
  ShieldCheck,
  Star,
  MapPin,
  Clock,
  HelpCircle,
  ChevronDown,
  Award,
  Zap,
} from 'lucide-react';

interface AboutSectionProps {
  language: Language;
  onOpenQuoteModal: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  language,
  onOpenQuoteModal,
}) => {
  return (
    <section id="about-section" className="py-20 bg-slate-50 px-4 sm:px-6 lg:px-8 border-b border-slate-200">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold uppercase tracking-wider mb-4 shadow-xs">
            <Users className="w-3.5 h-3.5 text-emerald-600" />
            <span>Qui Sommes-Nous ?</span>
          </div>
          <h2
            className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Horizon Tracking — L’Intelligence au Service de la Mobilité
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Fondée à Abidjan par des ingénieurs et experts ivoiriens en télématique et IoT, notre mission est de fournir aux décideurs une visibilité totale, instantanée et fiable sur leurs actifs mobiles et sites physiques.
          </p>
        </div>

        {/* Story & Founders Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          {/* Story (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-2xl font-bold text-slate-900">
              Une Réponse Technologique Concrète aux Réalités Ivoiriennes
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Sur les routes et corridors de Côte d’Ivoire, les entreprises font face à des surcoûts majeurs : siphonnage de carburant, vitesses excessives causant des sinistres graves, et retards non maîtrisés dans le trafic urbain d’Abidjan.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Horizon Tracking allie le meilleur du matériel télématique européen et mondial aux spécificités de notre réseau télécom (Orange, MTN, Moov), avec une assistance locale 24h/24 basée au Plateau et à Cocody.
            </p>

            {/* 4 Core Pillars */}
            <div className="grid grid-cols-2 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
                <ShieldCheck className="w-5 h-5 text-emerald-600 mb-2" />
                <h4 className="text-xs font-bold text-slate-900 uppercase">Fiabilité & Précision</h4>
                <p className="text-[11px] text-slate-600 mt-1">Sondes calibrées et balises 4G haute fidélité.</p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
                <Clock className="w-5 h-5 text-amber-600 mb-2" />
                <h4 className="text-xs font-bold text-slate-900 uppercase">Réactivité Immédiate</h4>
                <p className="text-[11px] text-slate-600 mt-1">Intervention sur site à Abidjan en moins de 2h.</p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
                <Award className="w-5 h-5 text-cyan-600 mb-2" />
                <h4 className="text-xs font-bold text-slate-900 uppercase">Conformité ARTCI</h4>
                <p className="text-[11px] text-slate-600 mt-1">Respect strict de la loi sur les données personnelles.</p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
                <Zap className="w-5 h-5 text-emerald-600 mb-2" />
                <h4 className="text-xs font-bold text-slate-900 uppercase">Innovation IA Locale</h4>
                <p className="text-[11px] text-slate-600 mt-1">Dashcams intelligentes pour sauver des vies.</p>
              </div>
            </div>
          </div>

          {/* Founders & Leadership Card (5 cols) */}
          <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-md space-y-6">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block font-mono">
              Direction & Co-Fondateurs
            </span>

            {/* Founder 1 */}
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-800 font-bold flex items-center justify-center text-lg border border-emerald-200">
                BA
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">Ben Fréjus Anaset</h4>
                <p className="text-xs text-emerald-700 font-semibold">Fondateur & Directeur Général</p>
                <p className="text-[11px] text-slate-600 mt-0.5">Stratégie, partenariats institutionnels & B2B</p>
              </div>
            </div>

            {/* Founder 2 */}
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-800 font-bold flex items-center justify-center text-lg border border-amber-200">
                KM
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">Kouassi Marcel</h4>
                <p className="text-xs text-amber-700 font-semibold">Co-fondateur & Dir. des Opérations Techniques</p>
                <p className="text-[11px] text-slate-600 mt-0.5">Déploiement terrain, télématique & support 24/7</p>
              </div>
            </div>

            {/* National Coverage badge */}
            <div className="pt-4 border-t border-slate-200 text-xs text-slate-600">
              <span className="font-bold text-slate-900 block mb-1">
                Pôles d’intervention en Côte d’Ivoire :
              </span>
              <p className="text-[11px] leading-relaxed">
                Abidjan (Siège), San Pedro (Port), Bouaké, Yamoussoukro, Korhogo, Daloa.
              </p>
            </div>
          </div>
        </div>

        {/* Customer Testimonials in Ivory Coast */}
        <div className="mt-16 mb-20">
          <div className="text-center mb-10">
            <h3 className="text-2xl font-bold text-slate-900" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Ils Nous Font Confiance en Côte d’Ivoire
            </h3>
            <p className="text-xs text-slate-600 mt-1">
              Témoignages de directeurs logistiques et chefs d’entreprises équipés
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS_DATA.map((t) => (
              <div
                key={t.id}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 mb-3 text-amber-500">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-500" />
                    ))}
                  </div>
                  <p className="text-xs text-slate-700 italic leading-relaxed mb-6">
                    « {t.quote} »
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200">
                  <span className="text-xs font-bold text-slate-900 block">{t.author}</span>
                  <span className="text-[11px] text-emerald-700 font-semibold block">{t.role}</span>
                  <span className="text-[10px] text-slate-600 block">{t.company}</span>
                  <span className="text-[10px] text-slate-500 font-mono mt-1 block">
                    Taille du parc : {t.fleetSize}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Frequently Asked Questions */}
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-200 text-slate-700 text-xs font-semibold mb-2">
              <HelpCircle className="w-3.5 h-3.5 text-emerald-600" />
              <span>Questions Fréquentes</span>
            </div>
            <h3 className="text-2xl font-bold text-slate-900">Tout Savoir sur nos Solutions</h3>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, i) => (
              <details
                key={i}
                className="group bg-white p-5 rounded-2xl border border-slate-200 shadow-xs [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex items-center justify-between cursor-pointer font-bold text-sm text-slate-900 hover:text-emerald-700 transition-colors">
                  <span>{faq.q}</span>
                  <ChevronDown className="w-4 h-4 text-emerald-600 group-open:rotate-180 transition-transform flex-shrink-0 ml-2" />
                </summary>
                <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed pt-2 border-t border-slate-100">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
