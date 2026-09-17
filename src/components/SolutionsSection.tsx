import React, { useState } from 'react';
import { SOLUTIONS_DATA } from '../data/mockData';
import { Language, NavPage } from '../types';
import {
  LayoutDashboard,
  MapPin,
  Video,
  Eye,
  BellRing,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Zap,
} from 'lucide-react';

interface SolutionsSectionProps {
  language: Language;
  onNavigate: (page: NavPage) => void;
  onOpenQuoteModal: () => void;
}

export const SolutionsSection: React.FC<SolutionsSectionProps> = ({
  language,
  onNavigate,
  onOpenQuoteModal,
}) => {
  const [activeSolutionId, setActiveSolutionId] = useState<string>(SOLUTIONS_DATA[0].id);

  const activeSolution =
    SOLUTIONS_DATA.find((s) => s.id === activeSolutionId) || SOLUTIONS_DATA[0];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'LayoutDashboard':
        return <LayoutDashboard className="w-4 h-4" />;
      case 'MapPin':
        return <MapPin className="w-4 h-4" />;
      case 'Video':
        return <Video className="w-4 h-4" />;
      case 'Eye':
        return <Eye className="w-4 h-4" />;
      case 'BellRing':
        return <BellRing className="w-4 h-4" />;
      default:
        return <ShieldCheck className="w-4 h-4" />;
    }
  };

  return (
    <section id="solutions-section" className="py-20 bg-white px-4 sm:px-6 lg:px-8 border-b border-black/[0.05]">
      <div className="max-w-7xl mx-auto">
        {/* Header - Apple Style */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5F5F7] border border-black/[0.06] text-[#1D1D1F] text-xs font-semibold uppercase tracking-wider mb-3 shadow-[0_1px_4px_rgba(0,0,0,0.04)]">
            <Zap className="w-3.5 h-3.5 text-emerald-600" />
            <span>Technologies & Services de Pointe</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1D1D1F] tracking-tight">
            Nos Solutions Télématiques & Sécurité Connectée
          </h2>
          <p className="mt-3 text-base text-[#6E6E73] leading-relaxed">
            De la traçabilité satellite de vos camions au déploiement de caméras intelligentes sur vos entrepôts à Abidjan : découvrez l’écosystème Horizon Tracking.
          </p>
        </div>

        {/* Tab Pills - Apple Segmented Capsule */}
        <div className="flex items-center justify-start lg:justify-center gap-1.5 overflow-x-auto pb-4 mb-8 p-1 bg-black/[0.03] rounded-full max-w-fit mx-auto border border-black/[0.04]">
          {SOLUTIONS_DATA.map((solution) => {
            const isSelected = solution.id === activeSolutionId;
            return (
              <button
                key={solution.id}
                id={`solution-tab-${solution.id}`}
                onClick={() => setActiveSolutionId(solution.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  isSelected
                    ? 'bg-white text-[#1D1D1F] shadow-[0_2px_8px_rgba(0,0,0,0.08)]'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                {getIcon(solution.iconName)}
                <span>{solution.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Solution Showcase - Apple Bento Card */}
        <div className="bg-[#F5F5F7] rounded-3xl border border-black/[0.05] p-6 sm:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.03)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-800 border border-emerald-500/20">
                  {activeSolution.badge}
                </span>
                <span className="text-xs text-[#86868B] font-mono font-medium">
                  {activeSolution.highlight}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-[#1D1D1F] tracking-tight">
                {activeSolution.title}
              </h3>

              <p className="text-sm sm:text-base text-[#515154] leading-relaxed">
                {activeSolution.summary}
              </p>

              {/* Key Benefits List */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold text-[#1D1D1F] uppercase tracking-wider">
                  Bénéfices Opérationnels Immédiats :
                </h4>
                {activeSolution.benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-[#515154]">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>

              {/* CTAs - Apple Pill Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-4 border-t border-black/[0.05]">
                <button
                  onClick={onOpenQuoteModal}
                  className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#1D1D1F] hover:bg-black text-white font-semibold text-xs transition-all shadow-[0_2px_8px_rgba(0,0,0,0.12)] active:scale-95"
                >
                  <span>Demander un devis pour cette solution</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {activeSolution.id === 'videosurveillance-sites' || activeSolution.id === 'dashcams-ia' ? (
                  <button
                    onClick={() => onNavigate('surveillance')}
                    className="flex items-center gap-1.5 px-5 py-3 rounded-full bg-white hover:bg-slate-50 text-[#1D1D1F] text-xs font-semibold border border-black/[0.08] shadow-[0_1px_4px_rgba(0,0,0,0.04)] active:scale-95"
                  >
                    <span>Voir les forfaits caméras</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    onClick={() => onNavigate('demo')}
                    className="flex items-center gap-1.5 px-5 py-3 rounded-full bg-white hover:bg-slate-50 text-[#1D1D1F] text-xs font-semibold border border-black/[0.08] shadow-[0_1px_4px_rgba(0,0,0,0.04)] active:scale-95"
                  >
                    <span>Tester sur la carte démo</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Right Card: Technical Highlights Box (5 cols) - Apple Card */}
            <div className="lg:col-span-5 bg-white p-7 rounded-3xl border border-black/[0.06] shadow-[0_4px_24px_rgba(0,0,0,0.04)] space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-black/[0.05]">
                <span className="text-xs font-bold text-[#86868B] uppercase tracking-wider">
                  Spécifications Techniques
                </span>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-500/10 px-2.5 py-0.5 rounded-full">
                  100% Conforme CI
                </span>
              </div>

              <div className="space-y-3 text-xs">
                <div className="p-3 bg-[#F5F5F7] rounded-2xl border border-black/[0.04]">
                  <span className="text-[#86868B] block text-[10px] uppercase font-bold">Réseau Télécom</span>
                  <span className="text-[#1D1D1F] font-bold mt-0.5 block">SIM Multi-Opérateur Orange / MTN 4G</span>
                </div>
                <div className="p-3 bg-[#F5F5F7] rounded-2xl border border-black/[0.04]">
                  <span className="text-[#86868B] block text-[10px] uppercase font-bold">Précision Satellite</span>
                  <span className="text-[#1D1D1F] font-bold mt-0.5 block">GNSS multi-constellation (GPS + GLONASS &lt; 2.5m)</span>
                </div>
                <div className="p-3 bg-[#F5F5F7] rounded-2xl border border-black/[0.04]">
                  <span className="text-[#86868B] block text-[10px] uppercase font-bold">Sauvegarde Locale</span>
                  <span className="text-[#1D1D1F] font-bold mt-0.5 block">Mémoire flash interne 64 Mo en zone blanche</span>
                </div>
                <div className="p-3 bg-[#F5F5F7] rounded-2xl border border-black/[0.04]">
                  <span className="text-[#86868B] block text-[10px] uppercase font-bold">Batterie Secours</span>
                  <span className="text-[#1D1D1F] font-bold mt-0.5 block">Autonomie interne jusqu’à 48h en cas de coupure batterie</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
