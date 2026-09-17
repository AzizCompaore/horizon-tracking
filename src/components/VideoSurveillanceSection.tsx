import React, { useState } from 'react';
import { SURVEILLANCE_PACKAGES } from '../data/mockData';
import { Language, NavPage } from '../types';
import {
  Video,
  Eye,
  Shield,
  Sun,
  Camera,
  HardDrive,
  Cpu,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Phone,
  Sliders,
  Maximize2,
  AlertCircle,
} from 'lucide-react';

interface VideoSurveillanceSectionProps {
  language: Language;
  onOpenQuoteModal: () => void;
  onNavigate: (page: NavPage) => void;
}

export const VideoSurveillanceSection: React.FC<VideoSurveillanceSectionProps> = ({
  language,
  onOpenQuoteModal,
  onNavigate,
}) => {
  const [selectedPackId, setSelectedPackId] = useState<string>(SURVEILLANCE_PACKAGES[0].id);

  return (
    <section id="surveillance-section" className="py-20 bg-slate-50 px-4 sm:px-6 lg:px-8 border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold uppercase tracking-wider mb-4 shadow-xs">
            <Video className="w-3.5 h-3.5 text-amber-600" />
            <span>Sécurité Électronique & Vidéosurveillance Pro</span>
          </div>
          <h2
            className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Installation de Caméras & Vidéosurveillance Embarquée
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Sécurisez à la fois vos sites professionnels (entrepôts, chantiers BTP, locaux commerciaux, domiciles) et vos véhicules grâce aux caméras haute définition dotées d’intelligence artificielle.
          </p>
        </div>

        {/* 2 Core Pillars: Fixed Sites vs. Fleet Dashcam IA */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Pillar 1: Fixed Video Surveillance (Sites, Warehouses, Yards) */}
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-md relative overflow-hidden flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700">
                  <Camera className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-100 text-emerald-800 border border-slate-200">
                  Sites & Résidences
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                Vidéosurveillance de Sites, Entrepôts & Chantiers
              </h3>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                De la Zone Industrielle de Yopougon aux quais de Vridi et aux chantiers enclavés sans électricité : nous déployons des architectures fiables adaptées au climat tropical ivoirien.
              </p>

              <div className="space-y-2.5 pt-2 text-xs text-slate-700">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Caméras Dôme & Tube 4K avec vision nocturne en couleur (ColorVu)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Kits solaires 4G autonomes pour chantiers sans raccordement CIE</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Reconnaissance de plaques d’immatriculation (LPR) aux barrières</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Accès distant sécurisé smartphone 24h/24 sans abonnement mensuel obligatoire</span>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-200 mt-6 flex items-center justify-between">
              <span className="text-xs text-slate-500">Pose & câblage par nos techniciens à Abidjan</span>
              <button
                onClick={onOpenQuoteModal}
                className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 transition-colors"
              >
                Devis sur plan ➔
              </button>
            </div>
          </div>

          {/* Pillar 2: Embedded Dashcams with AI */}
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-md relative overflow-hidden flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-amber-700">
                  <Eye className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                  Télématique Vidéo IA
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                Dashcams IA Embarquées & Prévention des Risques
              </h3>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Des caméras intelligentes double optique montées sur le pare-brise analysant en continu le comportement du chauffeur et la route pour empêcher les accidents.
              </p>

              <div className="space-y-2.5 pt-2 text-xs text-slate-700">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-600 flex-shrink-0" />
                  <span>DMS (Driver Monitoring) : Alerte immédiate fatigue, yeux fermés & smartphone</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-600 flex-shrink-0" />
                  <span>ADAS (Anti-Collision) : Avertisseur de franchissement de ligne & distance</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-600 flex-shrink-0" />
                  <span>Sauvegarde Cloud automatique des 10s avant/après tout impact</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-600 flex-shrink-0" />
                  <span>Preuve juridique irréfutable en cas de litige avec les forces de l’ordre ou tiers</span>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-200 mt-6 flex items-center justify-between">
              <span className="text-xs text-slate-500">Compatible tous types de véhicules (12V / 24V)</span>
              <button
                onClick={() => onNavigate('demo')}
                className="text-xs font-bold text-amber-700 hover:text-amber-800 flex items-center gap-1 transition-colors"
              >
                Tester le flux vidéo démo ➔
              </button>
            </div>
          </div>
        </div>

        {/* Dedicated Packages Breakdown */}
        <div className="mt-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-slate-900" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Exemples de Configurations & Forfaits Clé en Main
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Tarifs transparents en Francs CFA (XOF) incluant matériel de marque, pose certifiée et formation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SURVEILLANCE_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className="bg-white p-6 rounded-2xl border border-slate-200 flex flex-col justify-between hover:border-emerald-300 hover:shadow-md transition-all shadow-sm"
              >
                <div>
                  <span className="text-[10px] uppercase font-bold text-emerald-700 tracking-wider">
                    {pkg.recommendedFor}
                  </span>
                  <h4 className="text-base font-bold text-slate-900 mt-1 mb-2">
                    {pkg.name}
                  </h4>
                  <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800 font-mono mb-4">
                    {pkg.priceXOF}
                  </div>

                  <span className="text-[11px] font-bold text-slate-700 block mb-2 uppercase">
                    Matériel & Équipements inclus :
                  </span>
                  <ul className="space-y-2 text-xs text-slate-600 mb-6">
                    {pkg.equipment.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <span className="text-[11px] font-bold text-slate-700 block mb-2 uppercase">
                    Points forts :
                  </span>
                  <ul className="space-y-1.5 text-xs text-slate-600 mb-6">
                    {pkg.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={onOpenQuoteModal}
                  className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white text-xs font-bold transition-all shadow-xs"
                >
                  Demander un devis pour ce pack
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Reassurance Banner */}
        <div className="mt-12 bg-emerald-50 border border-emerald-200 p-6 rounded-2xl flex flex-wrap items-center justify-between gap-4 shadow-xs">
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-emerald-900 flex items-center gap-2">
              <Shield className="w-4 h-4 text-emerald-700" />
              Audit de Sécurité & Visite Technique Gratuite à Abidjan
            </h4>
            <p className="text-xs text-emerald-800">
              Nos ingénieurs sécurité se déplacent sans engagement sur votre site pour concevoir le plan d’implantation optimal.
            </p>
          </div>
          <button
            onClick={onOpenQuoteModal}
            className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm"
          >
            Planifier un audit de site
          </button>
        </div>
      </div>
    </section>
  );
};
