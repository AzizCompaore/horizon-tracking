import React, { useState } from 'react';
import { PRICING_TIERS } from '../data/mockData';
import { Language } from '../types';
import { translations } from '../data/translations';
import {
  Check,
  Calculator,
  ArrowRight,
  TrendingDown,
  Sparkles,
  CreditCard,
  Building2,
  FileCheck,
  ShieldCheck,
  Zap,
} from 'lucide-react';

interface PricingSectionProps {
  language: Language;
  onOpenQuoteModal: (initialFleetSize?: number, selectedFormula?: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  language,
  onOpenQuoteModal,
}) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

  // Interactive ROI Calculator State
  const [calcFleetSize, setCalcFleetSize] = useState<number>(8);
  const [calcFuelBudgetPerVehicle, setCalcFuelBudgetPerVehicle] = useState<number>(250000); // 250k FCFA per month
  const [calcFormula, setCalcFormula] = useState<'starter' | 'pro' | 'entreprise'>('pro');

  const t = translations[language].calculator;

  // Calculation Math:
  const savingsRate =
    calcFormula === 'starter' ? 0.10 : calcFormula === 'pro' ? 0.22 : 0.26;

  const totalMonthlyFuelSpent = calcFleetSize * calcFuelBudgetPerVehicle;
  const estimatedMonthlyFuelSaved = Math.round(totalMonthlyFuelSpent * savingsRate);
  const estimatedYearlyFuelSaved = estimatedMonthlyFuelSaved * 12;

  const formulaPriceMonthly =
    calcFormula === 'starter' ? 8500 : calcFormula === 'pro' ? 14500 : 22500;
  const totalMonthlyCost = calcFleetSize * formulaPriceMonthly;
  const netMonthlyGain = estimatedMonthlyFuelSaved - totalMonthlyCost;
  const roiMultiplier = (estimatedMonthlyFuelSaved / (totalMonthlyCost || 1)).toFixed(1);

  return (
    <section id="tarifs-section" className="py-20 bg-[#F5F5F7] px-4 sm:px-6 lg:px-8 border-b border-black/[0.05]">
      <div className="max-w-7xl mx-auto">
        {/* Header - Apple Style */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-black/[0.06] text-[#1D1D1F] text-xs font-semibold uppercase tracking-wider mb-3 shadow-[0_1px_4px_rgba(0,0,0,0.04)]">
            <CreditCard className="w-3.5 h-3.5 text-emerald-600" />
            <span>Formules Claires & Transparentes</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1D1D1F] tracking-tight">
            Tarifs Télématique & Abonnements Mensuels
          </h2>
          <p className="mt-3 text-base text-[#6E6E73] leading-relaxed">
            Des forfaits sans frais cachés en Francs CFA (XOF), incluant matériel garanti 2 ans, carte SIM data illimitée et plateforme cloud en continu.
          </p>

          {/* Billing Switch - Apple Capsule */}
          <div className="mt-6 inline-flex items-center p-1 rounded-full bg-black/[0.04] border border-black/[0.04] shadow-xs">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                billingCycle === 'monthly'
                  ? 'bg-white text-[#1D1D1F] shadow-[0_2px_6px_rgba(0,0,0,0.08)]'
                  : 'text-[#6E6E73] hover:text-[#1D1D1F]'
              }`}
            >
              Facturation Mensuelle
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 ${
                billingCycle === 'annual'
                  ? 'bg-white text-[#1D1D1F] shadow-[0_2px_6px_rgba(0,0,0,0.08)]'
                  : 'text-[#6E6E73] hover:text-[#1D1D1F]'
              }`}
            >
              <span>Facturation Annuelle</span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700">
                2 mois offerts
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mb-20">
          {PRICING_TIERS.map((tier) => {
            const price = billingCycle === 'annual' ? Math.round(tier.priceAnnualXOF / 12) : tier.priceMonthlyXOF;

            return (
              <div
                key={tier.id}
                className={`relative flex flex-col justify-between rounded-3xl p-7 transition-all duration-300 ${
                  tier.popular
                    ? 'bg-white border-2 border-emerald-500/50 shadow-[0_12px_36px_rgba(0,0,0,0.08)]'
                    : 'bg-white border border-black/[0.06] shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)]'
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#1D1D1F] text-white text-[11px] font-bold shadow-md uppercase tracking-wider flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-amber-400" />
                    <span>Recommandé Flottes CI</span>
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-[#1D1D1F] tracking-tight">{tier.name}</h3>
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-black/[0.04] text-[#6E6E73]">
                      {tier.badge}
                    </span>
                  </div>

                  <p className="text-xs text-[#6E6E73] mb-6 leading-relaxed">
                    {tier.description}
                  </p>

                  {/* Price */}
                  <div className="mb-6 p-4 rounded-2xl bg-[#F5F5F7] border border-black/[0.04]">
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl sm:text-4xl font-black text-[#1D1D1F] tracking-tight">
                        {price.toLocaleString('fr-FR')}
                      </span>
                      <span className="text-xs font-bold text-[#6E6E73]">
                        FCFA /mois
                      </span>
                    </div>
                    <span className="text-[11px] text-[#86868B] block mt-1">
                      Par véhicule équipé • SIM & Data incluses ({tier.target})
                    </span>
                  </div>

                  {/* Features List */}
                  <div className="space-y-3 mb-8">
                    <span className="text-[11px] font-bold text-[#86868B] uppercase tracking-wider block">
                      Fonctionnalités incluses :
                    </span>
                    {tier.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-[#1D1D1F]">
                        <div className="w-4 h-4 rounded-full bg-emerald-500/10 text-emerald-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="w-3 h-3 text-emerald-600" />
                        </div>
                        <span className="leading-snug">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Apple Pill CTA */}
                <button
                  onClick={() => onOpenQuoteModal(5, tier.id)}
                  className={`w-full py-3 px-4 rounded-full text-xs font-semibold flex items-center justify-center gap-2 transition-all active:scale-95 ${
                    tier.popular
                      ? 'bg-[#1D1D1F] hover:bg-black text-white shadow-[0_2px_8px_rgba(0,0,0,0.12)]'
                      : 'bg-black/[0.04] hover:bg-black/[0.08] text-[#1D1D1F]'
                  }`}
                >
                  <span>{tier.ctaText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Interactive ROI Calculator - Apple Bento Box */}
        <div id="calculator-section" className="bg-white rounded-3xl border border-black/[0.06] p-6 sm:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
          <div className="max-w-3xl mx-auto text-center mb-8">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-800 text-xs font-semibold mb-2">
              <Calculator className="w-3.5 h-3.5 text-emerald-600" />
              <span>{t.badge}</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#1D1D1F] tracking-tight">
              {t.title}
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-[#6E6E73]">
              {t.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Inputs (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              {/* Fleet Size Slider */}
              <div className="bg-[#F5F5F7] p-5 rounded-2xl border border-black/[0.04]">
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor="range-fleet" className="text-xs font-bold text-[#1D1D1F]">
                    {t.fleetSize}
                  </label>
                  <span className="text-base font-black text-[#1D1D1F] font-mono">
                    {calcFleetSize} véhicules
                  </span>
                </div>
                <input
                  id="range-fleet"
                  type="range"
                  min="1"
                  max="100"
                  value={calcFleetSize}
                  onChange={(e) => setCalcFleetSize(Number(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer h-2 bg-slate-200 rounded-lg"
                />
                <div className="flex justify-between text-[10px] text-[#86868B] mt-1 font-mono">
                  <span>1 véhicule</span>
                  <span>25</span>
                  <span>50</span>
                  <span>100+</span>
                </div>
              </div>

              {/* Fuel Budget Input */}
              <div className="bg-[#F5F5F7] p-5 rounded-2xl border border-black/[0.04]">
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor="range-fuel" className="text-xs font-bold text-[#1D1D1F]">
                    {t.fuelBudget}
                  </label>
                  <span className="text-base font-black text-[#1D1D1F] font-mono">
                    {calcFuelBudgetPerVehicle.toLocaleString('fr-FR')} FCFA
                  </span>
                </div>
                <input
                  id="range-fuel"
                  type="range"
                  min="50000"
                  max="800000"
                  step="25000"
                  value={calcFuelBudgetPerVehicle}
                  onChange={(e) => setCalcFuelBudgetPerVehicle(Number(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer h-2 bg-slate-200 rounded-lg"
                />
                <div className="flex justify-between text-[10px] text-[#86868B] mt-1 font-mono">
                  <span>50 000 FCFA</span>
                  <span>250 000 (Moyenne CI)</span>
                  <span>800 000 FCFA</span>
                </div>
              </div>

              {/* Formula Selector - Apple Capsule */}
              <div className="bg-[#F5F5F7] p-5 rounded-2xl border border-black/[0.04]">
                <span className="text-xs font-bold text-[#1D1D1F] block mb-2.5">
                  Formule Télématique Sélectionnée :
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'starter', name: 'Starter', desc: '~10% d’économie' },
                    { id: 'pro', name: 'Pro Anti-Vol', desc: '~22% d’économie' },
                    { id: 'entreprise', name: 'Entreprise IA', desc: '~26% d’économie' },
                  ].map((form) => (
                    <button
                      key={form.id}
                      onClick={() => setCalcFormula(form.id as any)}
                      className={`p-3 rounded-xl text-left transition-all ${
                        calcFormula === form.id
                          ? 'bg-white text-[#1D1D1F] shadow-[0_2px_8px_rgba(0,0,0,0.06)] ring-2 ring-emerald-500'
                          : 'bg-white/60 text-[#6E6E73] hover:bg-white'
                      }`}
                    >
                      <span className="text-xs font-bold block">{form.name}</span>
                      <span className="text-[10px] text-emerald-700 font-semibold">{form.desc}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Output: Apple Cupertino Big Number Card (5 cols) */}
            <div className="lg:col-span-5 bg-[#F5F5F7] rounded-3xl p-7 border border-black/[0.04] space-y-6">
              <div>
                <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider block mb-1">
                  Économie Nette Estimée
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl sm:text-4xl font-black text-[#1D1D1F] tracking-tight font-mono">
                    +{netMonthlyGain.toLocaleString('fr-FR')}
                  </span>
                  <span className="text-xs font-bold text-[#6E6E73]">
                    FCFA /mois
                  </span>
                </div>
                <span className="text-xs text-[#6E6E73] mt-1 block">
                  Soit environ <strong className="text-[#1D1D1F] font-mono font-bold">{(netMonthlyGain * 12).toLocaleString('fr-FR')} FCFA</strong> de trésorerie préservée par an.
                </span>
              </div>

              {/* Breakdown */}
              <div className="space-y-2.5 pt-4 border-t border-black/[0.06] text-xs">
                <div className="flex justify-between text-[#515154]">
                  <span>Carburant non gaspillé/volé :</span>
                  <span className="font-bold text-emerald-700">+{estimatedMonthlyFuelSaved.toLocaleString('fr-FR')} FCFA</span>
                </div>
                <div className="flex justify-between text-[#515154]">
                  <span>Coût abonnement Horizon ({calcFleetSize} véh.) :</span>
                  <span className="font-bold text-[#1D1D1F]">-{totalMonthlyCost.toLocaleString('fr-FR')} FCFA</span>
                </div>
                <div className="flex justify-between text-[#1D1D1F] font-bold pt-2 border-t border-black/[0.06]">
                  <span>Facteur Retour sur Investissement (ROI) :</span>
                  <span className="text-emerald-700 font-mono text-sm">{roiMultiplier}x rentable</span>
                </div>
              </div>

              {/* Apple Pill CTA */}
              <button
                onClick={() => onOpenQuoteModal(calcFleetSize, calcFormula)}
                className="w-full py-3.5 px-5 rounded-full bg-[#1D1D1F] hover:bg-black text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-[0_2px_8px_rgba(0,0,0,0.12)] active:scale-95 transition-all"
              >
                <span>Recevoir une proposition chiffrée</span>
                <ArrowRight className="w-4 h-4 text-emerald-400" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
