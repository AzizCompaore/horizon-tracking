import React from 'react';
import { Language, NavPage } from '../types';
import { translations } from '../data/translations';
import {
  ArrowRight,
  Radio,
  Wifi,
  Battery,
  Shield,
  MapPin,
  TrendingDown,
  Truck,
  CheckCircle2,
} from 'lucide-react';

interface HeroSectionProps {
  language: Language;
  onNavigate: (page: NavPage) => void;
  onOpenQuoteModal: () => void;
  onOpenCalculator: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  language,
  onNavigate,
  onOpenQuoteModal,
  onOpenCalculator,
}) => {
  const t = translations[language].hero;

  return (
    <section className="relative overflow-hidden bg-[#F5F5F7] pt-12 pb-16 lg:pt-20 lg:pb-24 border-b border-black/[0.05]">
      {/* Subtle Apple Ambient Glow */}
      <div className="absolute top-0 left-1/3 w-[600px] h-[400px] bg-emerald-500/[0.04] rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Hero Content (7 cols) - Clean Apple Display */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Minimalist Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-black/[0.06] text-[#1D1D1F] text-xs font-semibold shadow-[0_1px_4px_rgba(0,0,0,0.03)]">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Télématique & Gestion de Flotte • Côte d'Ivoire</span>
            </div>

            {/* Apple Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1D1D1F] tracking-tight leading-[1.12]">
              Supervisez votre flotte en temps réel avec une{' '}
              <span className="text-emerald-600">précision absolue.</span>
            </h1>

            {/* Clean Subtitle */}
            <p className="text-base sm:text-lg text-[#6E6E73] max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Localisation GPS instantanée, détection anti-siphonnage de carburant et coupure moteur antivol à distance à Abidjan et dans toute la sous-région.
            </p>

            {/* 2 Clean Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <button
                id="hero-quote-btn"
                onClick={onOpenQuoteModal}
                className="flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#1D1D1F] hover:bg-black text-white font-semibold text-sm transition-all shadow-[0_4px_16px_rgba(0,0,0,0.12)] active:scale-95"
              >
                <span>Demander un devis</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                id="hero-demo-btn"
                onClick={() => onNavigate('demo')}
                className="flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-slate-50 text-[#1D1D1F] font-semibold text-sm transition-all border border-black/[0.08] shadow-[0_1px_4px_rgba(0,0,0,0.04)] active:scale-95"
              >
                <Radio className="w-4 h-4 text-emerald-600" />
                <span>Voir la carte en direct</span>
              </button>
            </div>

            {/* Calmed Stat Strip */}
            <div className="pt-8 border-t border-black/[0.05] grid grid-cols-2 sm:grid-cols-4 gap-6 text-center lg:text-left">
              <div>
                <span className="text-2xl sm:text-3xl font-bold text-[#1D1D1F] tracking-tight block">
                  +2 500
                </span>
                <span className="text-xs text-[#86868B] mt-0.5 block">
                  Véhicules connectés
                </span>
              </div>
              <div>
                <span className="text-2xl sm:text-3xl font-bold text-emerald-600 tracking-tight block">
                  -22%
                </span>
                <span className="text-xs text-[#86868B] mt-0.5 block">
                  Frais de carburant
                </span>
              </div>
              <div>
                <span className="text-2xl sm:text-3xl font-bold text-[#1D1D1F] tracking-tight block">
                  99.8%
                </span>
                <span className="text-xs text-[#86868B] mt-0.5 block">
                  Disponibilité 4G CI
                </span>
              </div>
              <div>
                <span className="text-2xl sm:text-3xl font-bold text-[#1D1D1F] tracking-tight block">
                  24h/7
                </span>
                <span className="text-xs text-[#86868B] mt-0.5 block">
                  Support Abidjan
                </span>
              </div>
            </div>
          </div>

          {/* Right Hero Visual: iPhone 16 Pro Minimal Mockup (5 cols) */}
          <div className="lg:col-span-5 relative flex justify-center">
            {/* iPhone Frame */}
            <div className="relative w-full max-w-[320px] sm:max-w-[340px] rounded-[50px] p-3 bg-gradient-to-b from-[#ECECEE] via-[#F4F4F6] to-[#E2E2E6] border-2 border-[#D6D6DC] shadow-[0_20px_50px_-10px_rgba(0,0,0,0.15)] ring-1 ring-black/5 select-none">
              {/* iPhone Inner Screen Canvas */}
              <div className="relative bg-[#F5F5F7] rounded-[40px] overflow-hidden border border-black/5 flex flex-col justify-between min-h-[540px]">
                {/* iPhone Status Bar + Dynamic Island */}
                <div className="pt-2.5 px-6 pb-2 bg-white/90 backdrop-blur-md relative z-20 border-b border-black/[0.04]">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-[#1D1D1F]">
                    <span>9:41</span>
                    {/* Dynamic Island */}
                    <div className="w-20 h-4 bg-black rounded-full mx-auto"></div>
                    <div className="flex items-center gap-1.5 text-[#1D1D1F]">
                      <span className="text-[10px] font-bold">5G</span>
                      <Wifi className="w-3.5 h-3.5" />
                      <Battery className="w-4 h-4 fill-emerald-500 text-emerald-500" />
                    </div>
                  </div>
                </div>

                {/* iPhone Screen Content: Clean Map & Floating Info Card */}
                <div className="relative flex-grow flex flex-col justify-between p-4">
                  {/* Subtle Vector Map Background */}
                  <div className="absolute inset-0 bg-[#E8ECEF] opacity-90">
                    <svg className="w-full h-full text-white/60" xmlns="http://www.w3.org/2000/svg">
                      <line x1="0" y1="80" x2="350" y2="120" stroke="currentColor" strokeWidth="12" />
                      <line x1="120" y1="0" x2="160" y2="540" stroke="currentColor" strokeWidth="16" />
                      <line x1="0" y1="260" x2="350" y2="280" stroke="currentColor" strokeWidth="14" />
                      <line x1="220" y1="0" x2="250" y2="540" stroke="currentColor" strokeWidth="10" />
                      {/* Lagoon Blue Area */}
                      <path d="M 0 350 Q 120 320 200 370 T 350 400 L 350 540 L 0 540 Z" fill="#D2E3FC" />
                    </svg>
                  </div>

                  {/* Top Minimal Map Badge */}
                  <div className="relative z-10 self-start bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full border border-black/[0.06] shadow-xs flex items-center gap-1.5 text-[11px] font-semibold text-[#1D1D1F]">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                    <span>Abidjan Flotte • 6 actifs</span>
                  </div>

                  {/* Vehicle Pin on Map */}
                  <div className="relative z-10 self-center my-auto flex flex-col items-center">
                    <div className="px-2.5 py-1 rounded-full bg-[#1D1D1F] text-white text-[10px] font-bold shadow-md mb-1 flex items-center gap-1">
                      <Truck className="w-3 h-3 text-emerald-400" />
                      <span>Actros • 82 km/h</span>
                    </div>
                    <div className="w-5 h-5 rounded-full bg-emerald-500 ring-4 ring-white shadow-md flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-white"></div>
                    </div>
                  </div>

                  {/* Bottom Apple iOS Card */}
                  <div className="relative z-10 bg-white rounded-3xl p-4 border border-black/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.08)] space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-xs font-bold text-[#1D1D1F] block">
                          Tracteur Mercedes Actros
                        </span>
                        <span className="text-[10px] text-[#86868B] font-mono">
                          9934-KL-01 • Autoroute du Nord
                        </span>
                      </div>
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                        En Ligne
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-1 border-t border-black/[0.04] text-[11px]">
                      <div className="bg-[#F5F5F7] p-2 rounded-xl">
                        <span className="text-[#86868B] block text-[9px] uppercase font-bold">Carburant</span>
                        <span className="font-mono font-bold text-[#1D1D1F]">186L (31%)</span>
                      </div>
                      <div className="bg-[#F5F5F7] p-2 rounded-xl">
                        <span className="text-[#86868B] block text-[9px] uppercase font-bold">Sécurité</span>
                        <span className="font-bold text-emerald-700">Conforme</span>
                      </div>
                    </div>

                    <button
                      onClick={() => onNavigate('demo')}
                      className="w-full py-2 rounded-full bg-[#1D1D1F] text-white text-[11px] font-semibold text-center block shadow-xs active:scale-95 transition-transform"
                    >
                      Ouvrir la télématique complète
                    </button>
                  </div>
                </div>

                {/* iPhone Home Indicator */}
                <div className="pb-2 pt-1 flex justify-center bg-white">
                  <div className="w-28 h-1 bg-black/20 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
