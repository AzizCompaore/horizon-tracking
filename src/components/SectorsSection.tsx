import React, { useState } from 'react';
import { SECTORS_DATA } from '../data/mockData';
import { Language, NavPage } from '../types';
import {
  Truck,
  HardHat,
  Store,
  Landmark,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  AlertCircle,
} from 'lucide-react';

interface SectorsSectionProps {
  language: Language;
  onOpenQuoteModal: () => void;
  onNavigate: (page: NavPage) => void;
}

export const SectorsSection: React.FC<SectorsSectionProps> = ({
  language,
  onOpenQuoteModal,
  onNavigate,
}) => {
  const [activeSectorId, setActiveSectorId] = useState<string>(SECTORS_DATA[0].id);

  const activeSector =
    SECTORS_DATA.find((s) => s.id === activeSectorId) || SECTORS_DATA[0];

  const getSectorIcon = (iconName: string) => {
    switch (iconName) {
      case 'Truck':
        return <Truck className="w-5 h-5" />;
      case 'HardHat':
        return <HardHat className="w-5 h-5" />;
      case 'Store':
        return <Store className="w-5 h-5" />;
      case 'Landmark':
        return <Landmark className="w-5 h-5" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5" />;
      default:
        return <Truck className="w-5 h-5" />;
    }
  };

  return (
    <section id="sectors-section" className="py-20 bg-white px-4 sm:px-6 lg:px-8 border-b border-slate-200">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold uppercase tracking-wider mb-4 shadow-xs">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
            <span>Secteurs & Métiers d’Afrique de l’Ouest</span>
          </div>
          <h2
            className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Des Solutions Dédiées à Chaque Métier
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Chaque activité fait face à des défis spécifiques sur le terrain en Côte d’Ivoire. Découvrez comment nos technologies apportent des réponses sur-mesure.
          </p>
        </div>

        {/* Sector Tabs Bar */}
        <div className="flex items-center justify-start lg:justify-center gap-2 overflow-x-auto pb-4 mb-8">
          {SECTORS_DATA.map((sector) => {
            const isSelected = sector.id === activeSectorId;
            return (
              <button
                key={sector.id}
                onClick={() => setActiveSectorId(sector.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  isSelected
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20 scale-105'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                }`}
              >
                {getSectorIcon(sector.iconName)}
                <span>{sector.title}</span>
              </button>
            );
          })}
        </div>

        {/* Sector In-Depth Card */}
        <div className="bg-slate-50/80 rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content (7 cols) */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-2 text-emerald-700 text-xs font-bold uppercase tracking-wider">
                <span>Cas d’usage métier</span>
                <span>•</span>
                <span>{activeSector.subtitle}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-slate-900">
                {activeSector.title}
              </h3>

              <p className="text-sm text-slate-600 leading-relaxed">
                {activeSector.description}
              </p>

              {/* Challenges Addressed */}
              <div className="space-y-2 pt-2">
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                  Défis majeurs résolus en Côte d’Ivoire :
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                  {activeSector.challenges.map((c, i) => (
                    <div key={i} className="flex items-start gap-2 bg-white p-2.5 rounded-lg border border-slate-200 shadow-xs">
                      <span className="text-amber-500 font-bold">•</span>
                      <span>{c}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* ROI banner */}
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 shadow-xs">
                <span className="font-bold text-emerald-950 block mb-0.5">Impact Financier Constaté :</span>
                <span>{activeSector.solutionRoi}</span>
              </div>

              <div className="flex items-center gap-4 pt-2">
                <button
                  onClick={onOpenQuoteModal}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-600/20"
                >
                  <span>Étudier mon parc {activeSector.title}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Side: Recommended Architecture (5 cols) */}
            <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block font-mono">
                Configuration Recommandée
              </span>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-2">
                <span className="text-emerald-800 font-bold block text-sm">
                  {activeSector.recommendedPackage}
                </span>
                <p className="text-slate-600 text-xs leading-relaxed">
                  Comprend l’équipement durci garanti 2 ans, le paramétrage des alertes spécifiques à votre secteur et la formation complète de vos équipes à Abidjan.
                </p>
              </div>

              <div className="space-y-2 text-xs text-slate-700">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Installation rapide sans immobiliser votre activité</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Rapports automatiques conformes aux normes d’audit</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Paiement flexible par virement ou prélèvement périodique</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
