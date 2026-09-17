import React, { useState } from 'react';
import { Language, NavPage, Vehicle } from './types';
import { INITIAL_VEHICLES } from './data/mockData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SolutionsSection } from './components/SolutionsSection';
import { LiveTrackingMap } from './components/LiveTrackingMap';
import { VideoSurveillanceSection } from './components/VideoSurveillanceSection';
import { SectorsSection } from './components/SectorsSection';
import { PricingSection } from './components/PricingSection';
import { ClientPortalDemo } from './components/ClientPortalDemo';
import { BlogSection } from './components/BlogSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ChatWidget } from './components/ChatWidget';
import { QuoteModal } from './components/QuoteModal';
import { LegalModal } from './components/LegalModal';
import {
  MapPin,
  Droplet,
  Eye,
  ArrowRight,
  Radio,
  Shield,
  Truck,
  CheckCircle2,
} from 'lucide-react';

export default function App() {
  const [language, setLanguage] = useState<Language>('fr');
  const [currentPage, setCurrentPage] = useState<NavPage>('home');
  const [vehicles, setVehicles] = useState<Vehicle[]>(INITIAL_VEHICLES);
  const [isPortalOpen, setIsPortalOpen] = useState<boolean>(false);
  const [quoteModalOpen, setQuoteModalOpen] = useState<boolean>(false);
  const [quoteFleetSize, setQuoteFleetSize] = useState<number>(5);
  const [quoteFormula, setQuoteFormula] = useState<string>('pro');
  const [legalType, setLegalType] = useState<'mentions' | 'privacy' | 'cgu' | null>(null);

  const handleCutoffToggle = (vehicleId: string) => {
    setVehicles((prev) =>
      prev.map((v) =>
        v.id === vehicleId ? { ...v, engineCutoff: !v.engineCutoff } : v
      )
    );
  };

  const handleNavigate = (page: NavPage) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenQuoteModal = (fleetSize?: number, formula?: string) => {
    if (fleetSize) setQuoteFleetSize(fleetSize);
    if (formula) setQuoteFormula(formula);
    setQuoteModalOpen(true);
  };

  const scrollToCalculator = () => {
    setCurrentPage('tarifs');
    setTimeout(() => {
      const el = document.getElementById('calculator-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F] flex flex-col selection:bg-emerald-500 selection:text-white font-sans">
      {/* Global Navigation Header - Apple Frosted Header */}
      <Navbar
        currentPage={currentPage}
        language={language}
        onNavigate={handleNavigate}
        onToggleLanguage={setLanguage}
        onOpenPortal={() => setIsPortalOpen(true)}
        onOpenQuoteModal={() => handleOpenQuoteModal()}
      />

      {/* Main Content Area */}
      <main className="flex-grow">
        {/* HOMEPAGE - STREAMLINED & AIRY APPLE EXPERIENCE */}
        {currentPage === 'home' && (
          <>
            <HeroSection
              language={language}
              onNavigate={handleNavigate}
              onOpenQuoteModal={() => handleOpenQuoteModal()}
              onOpenCalculator={scrollToCalculator}
            />

            {/* 3 Core Pillars Bento Section - Airy & Minimalist */}
            <section className="py-20 bg-white px-4 sm:px-6 lg:px-8 border-b border-black/[0.05]">
              <div className="max-w-7xl mx-auto">
                <div className="text-center max-w-2xl mx-auto mb-14">
                  <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider block mb-2">
                    L'Écosystème Horizon Tracking
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-bold text-[#1D1D1F] tracking-tight">
                    Trois piliers pour la maîtrise totale de vos véhicules.
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-[#6E6E73] leading-relaxed">
                    Une technologie éprouvée pour les transporteurs, entreprises de BTP et flottes commerciales en Côte d’Ivoire.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Pillar 1: GPS & Antivol */}
                  <div className="bg-[#F5F5F7] rounded-3xl p-8 border border-black/[0.04] flex flex-col justify-between hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all">
                    <div>
                      <div className="w-12 h-12 rounded-2xl bg-white border border-black/[0.06] flex items-center justify-center text-emerald-600 mb-6 shadow-xs">
                        <MapPin className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl font-bold text-[#1D1D1F] tracking-tight mb-2">
                        Géolocalisation & Sécurité Antivol
                      </h3>
                      <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed mb-6">
                        Traçabilité satellite continue toutes les 10 secondes avec coupure moteur antivol à distance commandable depuis votre smartphone.
                      </p>
                      <ul className="space-y-2 text-xs text-[#515154] mb-6">
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                          <span>SIM 4G multi-opérateurs Orange / MTN</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                          <span>Historique de circulation sur 12 mois</span>
                        </li>
                      </ul>
                    </div>
                    <button
                      onClick={() => handleNavigate('solutions')}
                      className="text-xs font-semibold text-[#1D1D1F] hover:text-emerald-700 flex items-center gap-1.5 self-start pt-4 border-t border-black/[0.04] w-full"
                    >
                      <span>En savoir plus</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Pillar 2: Carburant & Anti-Siphonnage */}
                  <div className="bg-[#F5F5F7] rounded-3xl p-8 border border-black/[0.04] flex flex-col justify-between hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all">
                    <div>
                      <div className="w-12 h-12 rounded-2xl bg-white border border-black/[0.06] flex items-center justify-center text-sky-600 mb-6 shadow-xs">
                        <Droplet className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl font-bold text-[#1D1D1F] tracking-tight mb-2">
                        Audit Carburant & Anti-Siphonnage
                      </h3>
                      <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed mb-6">
                        Sondes de niveau capacitives de haute précision (98.5%) installées dans vos réservoirs pour stopper les vols de gasoil immédiatement.
                      </p>
                      <ul className="space-y-2 text-xs text-[#515154] mb-6">
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                          <span>Alertes instantanées WhatsApp et SMS</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                          <span>Économie moyenne constatée : -22%</span>
                        </li>
                      </ul>
                    </div>
                    <button
                      onClick={() => handleNavigate('solutions')}
                      className="text-xs font-semibold text-[#1D1D1F] hover:text-emerald-700 flex items-center gap-1.5 self-start pt-4 border-t border-black/[0.04] w-full"
                    >
                      <span>En savoir plus</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Pillar 3: Vidéosurveillance & Dashcam IA */}
                  <div className="bg-[#F5F5F7] rounded-3xl p-8 border border-black/[0.04] flex flex-col justify-between hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all">
                    <div>
                      <div className="w-12 h-12 rounded-2xl bg-white border border-black/[0.06] flex items-center justify-center text-amber-600 mb-6 shadow-xs">
                        <Eye className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl font-bold text-[#1D1D1F] tracking-tight mb-2">
                        Vidéosurveillance & Dashcams IA
                      </h3>
                      <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed mb-6">
                        Dashcams intelligentes avec détection de fatigue chauffeur (DMS/ADAS) et caméras 4G solaires pour sécuriser vos entrepôts et chantiers.
                      </p>
                      <ul className="space-y-2 text-xs text-[#515154] mb-6">
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                          <span>Flux vidéo direct 4G à la demande</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                          <span>Preuve irréfutable en cas d'incident</span>
                        </li>
                      </ul>
                    </div>
                    <button
                      onClick={() => handleNavigate('solutions')}
                      className="text-xs font-semibold text-[#1D1D1F] hover:text-emerald-700 flex items-center gap-1.5 self-start pt-4 border-t border-black/[0.04] w-full"
                    >
                      <span>En savoir plus</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Apple Cupertino Style Interactive Teaser Banner */}
            <section className="py-16 bg-[#F5F5F7] px-4 sm:px-6 lg:px-8 border-b border-black/[0.05]">
              <div className="max-w-7xl mx-auto">
                <div className="bg-white rounded-3xl p-8 sm:p-12 border border-black/[0.06] shadow-[0_4px_24px_rgba(0,0,0,0.03)] flex flex-col md:flex-row items-center justify-between gap-8">
                  <div className="max-w-2xl">
                    <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider block mb-2">
                      Simulation en Direct
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold text-[#1D1D1F] tracking-tight">
                      Testez notre carte télématique interactive sur Abidjan.
                    </h3>
                    <p className="mt-2 text-sm text-[#6E6E73] leading-relaxed">
                      Accédez à la simulation en temps réel : visualisez les véhicules en mouvement sur l'Autoroute du Nord et au Port d'Abidjan, testez la coupure moteur et observez les alertes de carburant.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => handleNavigate('demo')}
                      className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#1D1D1F] hover:bg-black text-white font-semibold text-xs shadow-[0_2px_8px_rgba(0,0,0,0.12)] active:scale-95 transition-all"
                    >
                      <Radio className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                      <span>Ouvrir la Carte en Direct</span>
                    </button>
                    <button
                      onClick={() => setIsPortalOpen(true)}
                      className="flex items-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-slate-50 text-[#1D1D1F] font-semibold text-xs border border-black/[0.08] shadow-xs active:scale-95 transition-all"
                    >
                      <Shield className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Espace Client Démo</span>
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Pricing Section with ROI Simulator */}
            <PricingSection
              language={language}
              onOpenQuoteModal={handleOpenQuoteModal}
            />

            {/* Clean Contact & Quote Section */}
            <ContactSection
              language={language}
              initialFleetSize={quoteFleetSize}
              initialFormula={quoteFormula}
            />
          </>
        )}

        {/* SOLUTIONS DEDICATED PAGE */}
        {currentPage === 'solutions' && (
          <div className="pt-4">
            <SolutionsSection
              language={language}
              onNavigate={handleNavigate}
              onOpenQuoteModal={() => handleOpenQuoteModal()}
            />
            <VideoSurveillanceSection
              language={language}
              onOpenQuoteModal={() => handleOpenQuoteModal()}
              onNavigate={handleNavigate}
            />
            <SectorsSection
              language={language}
              onOpenQuoteModal={() => handleOpenQuoteModal()}
              onNavigate={handleNavigate}
            />
            <ContactSection language={language} />
          </div>
        )}

        {/* DEMO DEDICATED PAGE */}
        {currentPage === 'demo' && (
          <div className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-6">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20 font-mono">
                Centre d’Essais Virtuel • Abidjan, Côte d’Ivoire
              </span>
              <h1 className="text-3xl font-bold text-[#1D1D1F] tracking-tight mt-2.5">
                Simulation de Flotte & Télématique Satellite
              </h1>
              <p className="text-xs sm:text-sm text-[#6E6E73] mt-1 max-w-2xl">
                Cliquez sur n’importe quel véhicule pour afficher sa télémétrie complète, tester la coupure moteur à distance, surveiller le réservoir anti-vol ou visionner le flux Dashcam IA.
              </p>
            </div>

            <LiveTrackingMap
              vehicles={vehicles}
              onCutoffToggle={handleCutoffToggle}
              language={language}
              onOpenQuoteModal={() => handleOpenQuoteModal()}
            />

            <div className="mt-12 text-center flex items-center justify-center gap-3">
              <button
                onClick={() => setIsPortalOpen(true)}
                className="px-5 py-2.5 rounded-full bg-white hover:bg-slate-50 text-[#1D1D1F] font-semibold text-xs border border-black/[0.08] shadow-[0_1px_4px_rgba(0,0,0,0.04)] active:scale-95 transition-all"
              >
                Basculer vers l'Espace Client Démo
              </button>
              <button
                onClick={() => handleOpenQuoteModal()}
                className="px-5 py-2.5 rounded-full bg-[#1D1D1F] hover:bg-black text-white font-semibold text-xs shadow-[0_2px_8px_rgba(0,0,0,0.12)] active:scale-95 transition-all"
              >
                Demander un devis pour mes véhicules
              </button>
            </div>
          </div>
        )}

        {/* TARIFS DEDICATED PAGE */}
        {currentPage === 'tarifs' && (
          <div className="pt-4">
            <PricingSection
              language={language}
              onOpenQuoteModal={handleOpenQuoteModal}
            />
            <ContactSection language={language} />
          </div>
        )}

        {/* CONTACT DEDICATED PAGE */}
        {currentPage === 'contact' && (
          <div className="pt-4">
            <ContactSection
              language={language}
              initialFleetSize={quoteFleetSize}
              initialFormula={quoteFormula}
            />
          </div>
        )}

        {/* OTHER PAGES IF TRIGGERED */}
        {currentPage === 'surveillance' && (
          <div className="pt-4">
            <VideoSurveillanceSection
              language={language}
              onOpenQuoteModal={() => handleOpenQuoteModal()}
              onNavigate={handleNavigate}
            />
            <ContactSection language={language} />
          </div>
        )}

        {currentPage === 'sectors' && (
          <div className="pt-4">
            <SectorsSection
              language={language}
              onOpenQuoteModal={() => handleOpenQuoteModal()}
              onNavigate={handleNavigate}
            />
            <ContactSection language={language} />
          </div>
        )}

        {currentPage === 'blog' && (
          <div className="pt-4">
            <BlogSection language={language} />
            <ContactSection language={language} />
          </div>
        )}

        {currentPage === 'about' && (
          <div className="pt-4">
            <AboutSection
              language={language}
              onOpenQuoteModal={() => handleOpenQuoteModal()}
            />
            <ContactSection language={language} />
          </div>
        )}
      </main>

      {/* Global Footer */}
      <Footer
        language={language}
        onNavigate={handleNavigate}
        onOpenLegal={(type) => setLegalType(type)}
        onOpenQuoteModal={() => handleOpenQuoteModal()}
        onOpenPortal={() => setIsPortalOpen(true)}
      />

      {/* Floating Apple-styled Interactive AI/WhatsApp Assistant */}
      <ChatWidget language={language} onOpenQuoteModal={() => handleOpenQuoteModal()} />

      {/* Interactive Free Quote Form Modal */}
      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        initialFleetSize={quoteFleetSize}
        initialFormula={quoteFormula}
        language={language}
      />

      {/* Enterprise SaaS Client Portal Demonstration */}
      {isPortalOpen && (
        <ClientPortalDemo
          vehicles={vehicles}
          language={language}
          onCutoffToggle={handleCutoffToggle}
          onClose={() => setIsPortalOpen(false)}
        />
      )}

      {/* Legal & Regulatory Modal */}
      <LegalModal
        type={legalType}
        isOpen={legalType !== null}
        onClose={() => setLegalType(null)}
        language={language}
      />
    </div>
  );
}
