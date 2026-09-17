import React, { useState } from 'react';
import { Vehicle, Language } from '../types';
import { translations } from '../data/translations';
import { INITIAL_VEHICLES } from '../data/mockData';
import {
  Shield,
  LayoutDashboard,
  Truck,
  Droplet,
  AlertTriangle,
  TrendingDown,
  Wrench,
  Download,
  Search,
  CheckCircle,
  Eye,
  LogOut,
  Power,
  Zap,
  Clock,
  ChevronRight,
  FileText,
  User,
  Lock,
  ArrowRight,
  X,
  Radio,
} from 'lucide-react';

interface ClientPortalDemoProps {
  vehicles?: Vehicle[];
  language?: Language;
  onCutoffToggle?: (vehicleId: string) => void;
  onClose?: () => void;
}

export const ClientPortalDemo: React.FC<ClientPortalDemoProps> = ({
  vehicles = INITIAL_VEHICLES,
  language = 'fr',
  onCutoffToggle = (_id: string) => {},
  onClose,
}) => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'overview' | 'vehicles' | 'fuel' | 'maintenance'>('overview');
  const [loginEmail, setLoginEmail] = useState('demo.logistique@entreprise-ci.com');
  const [loginPassword, setLoginPassword] = useState('••••••••••••');

  const currentLang = language in translations ? language : 'fr';
  const t = translations[currentLang]?.portal || translations.fr.portal;

  const vehicleList = vehicles && vehicles.length > 0 ? vehicles : INITIAL_VEHICLES;

  const filteredVehicles = vehicleList.filter(
    (v) =>
      v.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.plate.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.driver.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const movingCount = vehicleList.filter((v) => v.status === 'moving').length;
  const alertCount = vehicleList.filter((v) => v.status === 'alert').length;
  const avgScore = vehicleList.length > 0
    ? Math.round(vehicleList.reduce((acc, v) => acc + (v.driver?.score || 0), 0) / vehicleList.length)
    : 85;

  return (
    <div id="portal-view" className="fixed inset-0 z-50 overflow-y-auto bg-[#F5F5F7] text-[#1D1D1F] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Navigation Breadcrumb / Top Bar - Apple Frosted Glass Header */}
        <div className="bg-white/85 backdrop-blur-2xl rounded-3xl border border-black/[0.06] p-4 sm:p-5 shadow-[0_4px_24px_rgba(0,0,0,0.04)] flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3.5">
            <div className="p-2.5 rounded-2xl bg-emerald-500/10 text-emerald-700 shadow-xs border border-emerald-500/20">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold text-[#1D1D1F] tracking-tight">
                  Horizon Cloud • Espace Client Démo
                </h1>
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-800 border border-emerald-500/20">
                  Accès Entreprise
                </span>
              </div>
              <p className="text-xs text-[#6E6E73] mt-0.5">
                Supervision télématique en direct, traçabilité et gestion des coûts de carburant en Côte d’Ivoire
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {isLoggedIn ? (
              <div className="flex items-center gap-3">
                <div className="hidden sm:flex flex-col text-right">
                  <span className="text-xs font-bold text-[#1D1D1F]">Société Ivoirienne de Transit</span>
                  <span className="text-[11px] text-emerald-700 font-semibold">Superviseur Flotte (Abidjan)</span>
                </div>
                <button
                  onClick={() => setIsLoggedIn(false)}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-black/[0.04] hover:bg-black/[0.08] text-xs font-semibold text-[#1D1D1F] transition-all"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Déconnexion</span>
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsLoggedIn(true)}
                className="flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#1D1D1F] hover:bg-black text-white font-semibold text-xs shadow-md"
              >
                <span>Accéder à la Démo Immédiate</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
            {onClose && (
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-full bg-white border border-black/[0.08] text-xs font-semibold text-[#1D1D1F] hover:bg-slate-50 shadow-xs"
              >
                Retour au site
              </button>
            )}
          </div>
        </div>

        {/* If Logged Out: Show Apple Style Auth Card */}
        {!isLoggedIn ? (
          <div className="max-w-md mx-auto my-12 bg-white border border-black/[0.06] p-8 rounded-3xl shadow-[0_12px_36px_rgba(0,0,0,0.08)]">
            <div className="text-center mb-6">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-700 mx-auto flex items-center justify-center mb-3">
                <Lock className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-[#1D1D1F]">{t.loginTitle}</h2>
              <p className="text-xs text-[#6E6E73] mt-1">
                Portail réservé aux clients détenteurs de balises Horizon Tracking
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setIsLoggedIn(true);
              }}
              className="space-y-4 text-xs"
            >
              <div>
                <label className="block text-[#1D1D1F] font-semibold mb-1">
                  {t.emailLabel}
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#86868B] absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    className="w-full bg-[#F5F5F7] border border-black/[0.06] rounded-xl pl-9 pr-3 py-2 text-[#1D1D1F] focus:outline-none focus:border-emerald-600 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#1D1D1F] font-semibold mb-1">
                  {t.passwordLabel}
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#86868B] absolute left-3 top-2.5" />
                  <input
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full bg-[#F5F5F7] border border-black/[0.06] rounded-xl pl-9 pr-3 py-2 text-[#1D1D1F] focus:outline-none focus:border-emerald-600 focus:bg-white"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] text-[#6E6E73]">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" defaultChecked className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500" />
                  <span>{t.rememberMe}</span>
                </label>
                <a href="#contact" className="text-emerald-700 hover:underline font-semibold">
                  {t.forgotPassword}
                </a>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-[#1D1D1F] hover:bg-black text-white font-semibold text-xs shadow-md transition-all active:scale-95"
              >
                {t.signInBtn}
              </button>
            </form>

            <div className="mt-6 pt-4 border-t border-black/[0.05] text-center">
              <p className="text-xs text-[#6E6E73] mb-2">Pas encore client Horizon Tracking ?</p>
              <button
                onClick={() => setIsLoggedIn(true)}
                className="w-full py-2.5 rounded-full bg-black/[0.04] hover:bg-black/[0.08] text-[#1D1D1F] font-semibold text-xs transition-colors"
              >
                Tester en Mode Démonstration Gratuite
              </button>
            </div>
          </div>
        ) : (
          /* Logged In: Apple Style Fleet Console */
          <div>
            {/* Tab Bar - Apple Segmented Capsule */}
            <div className="flex items-center gap-1.5 p-1 bg-black/[0.03] rounded-full max-w-fit mb-6 border border-black/[0.04] overflow-x-auto">
              <button
                onClick={() => setActiveTab('overview')}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  activeTab === 'overview'
                    ? 'bg-white text-[#1D1D1F] shadow-[0_2px_8px_rgba(0,0,0,0.08)]'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>Tableau de Bord</span>
              </button>

              <button
                onClick={() => setActiveTab('vehicles')}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  activeTab === 'vehicles'
                    ? 'bg-white text-[#1D1D1F] shadow-[0_2px_8px_rgba(0,0,0,0.08)]'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                <Truck className="w-4 h-4" />
                <span>Gestion du Parc ({vehicleList.length})</span>
              </button>

              <button
                onClick={() => setActiveTab('fuel')}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  activeTab === 'fuel'
                    ? 'bg-white text-[#1D1D1F] shadow-[0_2px_8px_rgba(0,0,0,0.08)]'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                <Droplet className="w-4 h-4" />
                <span>Surveillance Carburant</span>
              </button>

              <button
                onClick={() => setActiveTab('maintenance')}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  activeTab === 'maintenance'
                    ? 'bg-white text-[#1D1D1F] shadow-[0_2px_8px_rgba(0,0,0,0.08)]'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                <Wrench className="w-4 h-4" />
                <span>Entretiens & Visite SICTA</span>
              </button>
            </div>

            {/* Overview Tab Content */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* 4 Apple Bento Metric Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-white border border-black/[0.06] p-5 rounded-3xl shadow-[0_4px_24px_rgba(0,0,0,0.03)]">
                    <div className="flex items-center justify-between text-[#6E6E73] text-xs mb-2">
                      <span className="font-semibold">Véhicules Déployés</span>
                      <Truck className="w-4 h-4 text-emerald-600" />
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-black text-[#1D1D1F]">{vehicleList.length}</span>
                      <span className="text-xs text-emerald-700 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full">100% connectés</span>
                    </div>
                    <span className="text-[11px] text-[#86868B] mt-1.5 block">
                      {movingCount} en roulage • {vehicleList.length - movingCount} à l’arrêt
                    </span>
                  </div>

                  <div className="bg-white border border-black/[0.06] p-5 rounded-3xl shadow-[0_4px_24px_rgba(0,0,0,0.03)]">
                    <div className="flex items-center justify-between text-[#6E6E73] text-xs mb-2">
                      <span className="font-semibold">Score Conduite Moyen</span>
                      <Shield className="w-4 h-4 text-sky-600" />
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-black text-[#1D1D1F]">{avgScore}</span>
                      <span className="text-xs text-[#86868B] font-semibold">/100</span>
                    </div>
                    <span className="text-[11px] text-emerald-700 font-semibold mt-1.5 block">
                      +4.2 pts depuis le mois dernier
                    </span>
                  </div>

                  <div className="bg-white border border-black/[0.06] p-5 rounded-3xl shadow-[0_4px_24px_rgba(0,0,0,0.03)]">
                    <div className="flex items-center justify-between text-[#6E6E73] text-xs mb-2">
                      <span className="font-semibold">Économies Carburant (Mois)</span>
                      <TrendingDown className="w-4 h-4 text-emerald-600" />
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-black text-emerald-700 font-mono">640 000</span>
                      <span className="text-xs text-[#6E6E73] font-bold">FCFA</span>
                    </div>
                    <span className="text-[11px] text-[#86868B] mt-1.5 block">
                      Grâce aux alertes siphonnage & ralenti
                    </span>
                  </div>

                  <div className="bg-white border border-black/[0.06] p-5 rounded-3xl shadow-[0_4px_24px_rgba(0,0,0,0.03)]">
                    <div className="flex items-center justify-between text-[#6E6E73] text-xs mb-2">
                      <span className="font-semibold">Alertes de Sécurité</span>
                      <AlertTriangle className="w-4 h-4 text-rose-500" />
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-black text-rose-600">{alertCount}</span>
                      <span className="text-xs text-[#86868B] font-semibold">en cours</span>
                    </div>
                    <span className="text-[11px] text-rose-700 font-semibold mt-1.5 block">
                      1 excès de vitesse autoroute
                    </span>
                  </div>
                </div>

                {/* Live Alerts & Recent Fleet Activity */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Left (2 cols): Quick Fleet Status Table */}
                  <div className="lg:col-span-2 bg-white border border-black/[0.06] rounded-3xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.03)]">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-sm font-bold text-[#1D1D1F] flex items-center gap-2">
                        <Truck className="w-4 h-4 text-emerald-600" />
                        {t.fleetTable}
                      </h3>
                      <button
                        onClick={() => setActiveTab('vehicles')}
                        className="text-xs text-emerald-700 hover:text-emerald-800 font-semibold flex items-center gap-1"
                      >
                        Voir tout le parc <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="border-b border-black/[0.05] text-[#86868B] uppercase text-[10px]">
                            <th className="pb-3">Véhicule</th>
                            <th className="pb-3">Chauffeur</th>
                            <th className="pb-3">Localisation</th>
                            <th className="pb-3">Vitesse</th>
                            <th className="pb-3">Carburant</th>
                            <th className="pb-3 text-right">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-black/[0.04]">
                          {vehicleList.slice(0, 4).map((v) => (
                            <tr key={v.id} className="hover:bg-[#F5F5F7]/80 transition-colors">
                              <td className="py-3.5">
                                <span className="font-bold text-[#1D1D1F] block">{v.name}</span>
                                <span className="font-mono text-[10px] text-[#86868B]">{v.plate}</span>
                              </td>
                              <td className="py-3.5 text-[#515154]">
                                <span className="font-medium">{v.driver.name}</span>
                              </td>
                              <td className="py-3.5 text-[#6E6E73] max-w-[150px] truncate">
                                {v.locationName}
                              </td>
                              <td className="py-3.5">
                                <span className="font-mono font-bold text-[#1D1D1F]">
                                  {v.engineCutoff ? 0 : v.speed} km/h
                                </span>
                              </td>
                              <td className="py-3.5">
                                <span className="font-mono font-bold text-sky-700">{v.fuelLevel}%</span>
                              </td>
                              <td className="py-3.5 text-right">
                                <button
                                  onClick={() => onCutoffToggle(v.id)}
                                  className={`p-2 rounded-full text-[11px] font-bold transition-all ${
                                    v.engineCutoff
                                      ? 'bg-emerald-600 text-white shadow-xs'
                                      : 'bg-black/[0.04] hover:bg-black/[0.08] text-[#1D1D1F]'
                                  }`}
                                  title="Coupure moteur à distance"
                                >
                                  <Power className="w-3.5 h-3.5" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Right (1 col): Alerts & WhatsApp stream */}
                  <div className="bg-white border border-black/[0.06] rounded-3xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.03)] flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-sm font-bold text-[#1D1D1F] flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4 text-amber-500" />
                          Flux d’Alertes WhatsApp & SMS
                        </h3>
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                      </div>
                      <p className="text-xs text-[#6E6E73] mb-4">
                        Événements notifiés en temps réel aux gestionnaires d’Abidjan
                      </p>

                      <div className="space-y-3 text-xs">
                        <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-900">
                          <div className="flex items-center justify-between text-[10px] text-rose-700 font-bold mb-0.5">
                            <span>VITESSE EXCESSIVE (82 km/h)</span>
                            <span>11:58</span>
                          </div>
                          <p className="text-[11px]">
                            Mercedes Actros (9934-KL-01) sur Autoroute du Nord PK 24.
                          </p>
                        </div>

                        <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-900">
                          <div className="flex items-center justify-between text-[10px] text-emerald-700 font-bold mb-0.5">
                            <span>GÉOZONE RESPECTÉE</span>
                            <span>11:42</span>
                          </div>
                          <p className="text-[11px]">
                            Scania Citerne (8492-KH-01) entré au Port Autonome de Vridi.
                          </p>
                        </div>

                        <div className="p-3.5 rounded-2xl bg-[#F5F5F7] border border-black/[0.04] text-[#515154]">
                          <div className="flex items-center justify-between text-[10px] text-[#86868B] font-bold mb-0.5">
                            <span>ENTRETIEN PRÉVENTIF</span>
                            <span>10:15</span>
                          </div>
                          <p className="text-[11px]">
                            Pelle CAT 320 : Vidange programmée dans 40 heures.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-black/[0.05] flex justify-between items-center text-[11px] text-[#6E6E73]">
                      <span>Notification WhatsApp : <strong className="text-emerald-700 font-bold">Active</strong></span>
                      <button className="text-emerald-700 hover:underline font-semibold">
                        Configurer
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Vehicles Tab Content */}
            {activeTab === 'vehicles' && (
              <div className="bg-white border border-black/[0.06] rounded-3xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.03)]">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                  <div>
                    <h2 className="text-base font-bold text-[#1D1D1F]">
                      Inventaire Complet du Parc de Véhicules
                    </h2>
                    <p className="text-xs text-[#6E6E73]">
                      {filteredVehicles.length} véhicules répertoriés avec télématique active
                    </p>
                  </div>

                  <div className="relative">
                    <Search className="w-4 h-4 text-[#86868B] absolute left-3 top-2.5" />
                    <input
                      type="text"
                      placeholder="Rechercher immat, chauffeur..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="bg-[#F5F5F7] border border-black/[0.06] rounded-full pl-9 pr-4 py-2 text-xs text-[#1D1D1F] focus:outline-none focus:bg-white w-64"
                    />
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-black/[0.05] text-[#86868B] uppercase text-[10px]">
                        <th className="pb-3">Véhicule & Plaque</th>
                        <th className="pb-3">Chauffeur</th>
                        <th className="pb-3">Localisation Actuelle</th>
                        <th className="pb-3">Vitesse</th>
                        <th className="pb-3">Réservoir</th>
                        <th className="pb-3">Relais Moteur</th>
                        <th className="pb-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-black/[0.04]">
                      {filteredVehicles.map((v) => (
                        <tr key={v.id} className="hover:bg-[#F5F5F7]/80 transition-colors">
                          <td className="py-3.5">
                            <span className="font-bold text-[#1D1D1F] block">{v.name}</span>
                            <span className="font-mono text-[10px] text-[#86868B]">{v.plate}</span>
                          </td>
                          <td className="py-3.5">
                            <span className="font-medium text-[#1D1D1F]">{v.driver.name}</span>
                            <span className="text-[10px] text-emerald-700 block font-semibold">
                              Score: {v.driver.score}/100
                            </span>
                          </td>
                          <td className="py-3.5 text-[#6E6E73] max-w-[180px]">
                            {v.locationName}
                          </td>
                          <td className="py-3.5">
                            <span className="font-mono font-bold text-[#1D1D1F]">
                              {v.engineCutoff ? 0 : v.speed} km/h
                            </span>
                          </td>
                          <td className="py-3.5">
                            <div className="flex items-center gap-1.5">
                              <span className="font-mono font-bold text-sky-700">{v.fuelLevel}%</span>
                              <span className="text-[10px] text-[#86868B]">({v.fuelLiters}L)</span>
                            </div>
                          </td>
                          <td className="py-3.5">
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                v.engineCutoff
                                  ? 'bg-rose-500/10 text-rose-700'
                                  : 'bg-emerald-500/10 text-emerald-700'
                              }`}
                            >
                              {v.engineCutoff ? 'Coupé' : 'Actif'}
                            </span>
                          </td>
                          <td className="py-3.5 text-right">
                            <button
                              onClick={() => onCutoffToggle(v.id)}
                              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                                v.engineCutoff
                                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                                  : 'bg-black/[0.04] hover:bg-rose-50 hover:text-rose-600 text-[#1D1D1F]'
                              }`}
                            >
                              {v.engineCutoff ? 'Rétablir' : 'Couper'}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Fuel Tab Content */}
            {activeTab === 'fuel' && (
              <div className="space-y-6">
                <div className="bg-white border border-black/[0.06] rounded-3xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.03)]">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-base font-bold text-[#1D1D1F] flex items-center gap-2">
                        <Droplet className="w-5 h-5 text-cyan-600" />
                        Audit des Réservoirs & Détection Anti-Siphonnage
                      </h3>
                      <p className="text-xs text-[#6E6E73] mt-0.5">
                        Données en temps réel transmises par les sondes capacitives étalonnées au millilitre près
                      </p>
                    </div>
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-700">
                      Zéro vol détecté ces dernières 24h
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="p-4 rounded-2xl bg-[#F5F5F7] border border-black/[0.04]">
                      <span className="text-xs text-[#6E6E73] font-semibold block mb-1">Volume Total Actuel</span>
                      <span className="text-2xl font-black text-[#1D1D1F] font-mono">1 840 Litres</span>
                      <span className="text-[10px] text-[#86868B] block mt-1">Sur l’ensemble des 6 réservoirs</span>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#F5F5F7] border border-black/[0.04]">
                      <span className="text-xs text-[#6E6E73] font-semibold block mb-1">Consommation Moyenne Flotte</span>
                      <span className="text-2xl font-black text-cyan-700 font-mono">29.4 L / 100km</span>
                      <span className="text-[10px] text-emerald-700 font-semibold block mt-1">-3.1 L grâce aux alertes ralenti</span>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#F5F5F7] border border-black/[0.04]">
                      <span className="text-xs text-[#6E6E73] font-semibold block mb-1">Plein le plus récent</span>
                      <span className="text-2xl font-black text-[#1D1D1F] font-mono">350 Litres</span>
                      <span className="text-[10px] text-[#86868B] block mt-1">Station TotalEnergies Vridi (Aujourd’hui)</span>
                    </div>
                  </div>

                  {/* Vehicle Fuel Progress */}
                  <div className="space-y-4">
                    {vehicleList.map((v) => (
                      <div key={v.id} className="p-3.5 bg-[#F5F5F7] rounded-2xl border border-black/[0.04]">
                        <div className="flex items-center justify-between text-xs mb-1.5">
                          <span className="font-bold text-[#1D1D1F]">{v.name} ({v.plate})</span>
                          <span className="font-mono font-bold text-cyan-700">{v.fuelLevel}% ({v.fuelLiters}L / {v.fuelCapacity}L)</span>
                        </div>
                        <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all ${
                              v.fuelLevel > 30 ? 'bg-cyan-500' : 'bg-rose-500'
                            }`}
                            style={{ width: `${v.fuelLevel}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Maintenance Tab Content */}
            {activeTab === 'maintenance' && (
              <div className="bg-white border border-black/[0.06] rounded-3xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.03)]">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-base font-bold text-[#1D1D1F] flex items-center gap-2">
                      <Wrench className="w-5 h-5 text-amber-600" />
                      Planificateur d'Entretien & Conformité SICTA
                    </h3>
                    <p className="text-xs text-[#6E6E73] mt-0.5">
                      Suivi automatique des kilométrages pour vidanges, pneus et visites techniques obligatoires en CI
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="p-4 rounded-2xl bg-[#F5F5F7] border border-black/[0.04] flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-[#1D1D1F] block">Visite Technique SICTA - Citerne Scania (8492-KH-01)</span>
                      <span className="text-[11px] text-[#6E6E73]">Échéance réglementaire dans 28 jours</span>
                    </div>
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-amber-500/10 text-amber-700">
                      À renouveler
                    </span>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#F5F5F7] border border-black/[0.04] flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-[#1D1D1F] block">Vidange & Filtres - Mercedes Actros (9934-KL-01)</span>
                      <span className="text-[11px] text-[#6E6E73]">Dans 1 450 km (Seuil : 20 000 km)</span>
                    </div>
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-700">
                      Programmé
                    </span>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#F5F5F7] border border-black/[0.04] flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-[#1D1D1F] block">Assurance Flotte CEMAC - Tout le parc</span>
                      <span className="text-[11px] text-[#6E6E73]">Valide jusqu'au 31 Décembre 2026</span>
                    </div>
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-700">
                      Conforme
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
