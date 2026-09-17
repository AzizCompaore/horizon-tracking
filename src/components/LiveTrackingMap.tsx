import React, { useState, useEffect } from 'react';
import { Vehicle, Language } from '../types';
import { translations } from '../data/translations';
import { INITIAL_VEHICLES } from '../data/mockData';
import {
  Truck,
  Navigation,
  Gauge,
  Droplet,
  Power,
  Eye,
  AlertTriangle,
  CheckCircle2,
  Maximize2,
  RefreshCw,
  Phone,
  UserCheck,
  Zap,
  Radio,
  SlidersHorizontal,
  ChevronRight,
  ShieldCheck,
  X,
  Volume2,
  Video,
  Camera,
} from 'lucide-react';

interface LiveTrackingMapProps {
  vehicles?: Vehicle[];
  onCutoffToggle?: (vehicleId: string) => void;
  language?: Language;
  onOpenQuoteModal?: () => void;
}

export const LiveTrackingMap: React.FC<LiveTrackingMapProps> = ({
  vehicles = INITIAL_VEHICLES,
  onCutoffToggle = (_id: string) => {},
  language = 'fr',
  onOpenQuoteModal = () => {},
}) => {
  const vehicleList = vehicles && vehicles.length > 0 ? vehicles : INITIAL_VEHICLES;
  const [selectedVehicleId, setSelectedVehicleId] = useState<string>(vehicleList[0]?.id || 'HT-01');
  const [filterType, setFilterType] = useState<string>('all');
  const [showDashcamModal, setShowDashcamModal] = useState<boolean>(false);
  const [cutoffConfirming, setCutoffConfirming] = useState<boolean>(false);
  const [simulationTick, setSimulationTick] = useState<number>(0);

  const currentLang = language in translations ? language : 'fr';
  const t = translations[currentLang]?.trackingMap || translations.fr.trackingMap;

  // Selected vehicle object
  const selectedVehicle = vehicleList.find((v) => v.id === selectedVehicleId) || vehicleList[0];

  // Micro animation loop for subtle live coordinates fluctuation
  useEffect(() => {
    const interval = setInterval(() => {
      setSimulationTick((prev) => prev + 1);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const filteredVehicles = vehicleList.filter((v) => {
    if (filterType === 'all') return true;
    if (filterType === 'truck') return v.type === 'truck';
    if (filterType === 'van') return v.type === 'van';
    if (filterType === 'heavy') return v.type === 'heavy';
    if (filterType === 'car') return v.type === 'car';
    if (filterType === 'moto') return v.type === 'moto';
    return true;
  });

  const getStatusColor = (status: Vehicle['status']) => {
    switch (status) {
      case 'moving':
        return 'text-emerald-700 bg-emerald-500/10 border-emerald-500/20';
      case 'idle':
        return 'text-amber-700 bg-amber-500/10 border-amber-500/20';
      case 'stopped':
        return 'text-slate-600 bg-black/[0.04] border-black/[0.06]';
      case 'alert':
        return 'text-rose-700 bg-rose-500/10 border-rose-500/20 animate-pulse';
    }
  };

  const getStatusLabel = (status: Vehicle['status']) => {
    switch (status) {
      case 'moving':
        return t.legendMoving;
      case 'idle':
        return t.legendIdle;
      case 'stopped':
        return t.legendStopped;
      case 'alert':
        return t.legendAlert;
    }
  };

  return (
    <section id="demo-section" className="relative bg-[#F5F5F7] py-16 px-4 sm:px-6 lg:px-8 border-y border-black/[0.05]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header - Apple Style */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-black/[0.06] text-[#1D1D1F] text-xs font-semibold uppercase tracking-wider mb-3 shadow-[0_1px_4px_rgba(0,0,0,0.04)]">
            <Radio className="w-3.5 h-3.5 animate-pulse text-emerald-600" />
            <span>{t.liveBadge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1D1D1F] tracking-tight">
            {t.title}
          </h2>
          <p className="mt-2.5 text-base text-[#6E6E73] leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Filter Toolbar - iOS Segmented Capsule */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 bg-white p-3 rounded-2xl border border-black/[0.06] shadow-[0_2px_8px_rgba(0,0,0,0.03)]">
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-black/[0.03] rounded-full border border-black/[0.04]">
            {[
              { id: 'all', label: t.filterAll },
              { id: 'truck', label: t.filterTrucks },
              { id: 'van', label: t.filterVans },
              { id: 'heavy', label: t.filterHeavy },
              { id: 'car', label: t.filterCars },
              { id: 'moto', label: t.filterMotos },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setFilterType(f.id)}
                className={`text-xs px-3.5 py-1.5 rounded-full font-semibold transition-all ${
                  filterType === f.id
                    ? 'bg-white text-[#1D1D1F] shadow-[0_2px_6px_rgba(0,0,0,0.08)]'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4 text-xs text-[#6E6E73]">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span>{t.legendMoving}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-500"></span>
              <span>{t.legendIdle}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
              <span>{t.legendAlert}</span>
            </div>
          </div>
        </div>

        {/* Main Map & Telemetry Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left / Center: Interactive Vector Map of Abidjan (8 cols) */}
          <div className="lg:col-span-8 bg-white rounded-3xl border border-black/[0.06] p-5 relative overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.04)] flex flex-col justify-between min-h-[520px]">
            {/* Map Top Bar */}
            <div className="flex items-center justify-between border-b border-black/[0.05] pb-3 mb-3 z-10">
              <div className="flex items-center gap-2">
                <Navigation className="w-4 h-4 text-emerald-600" />
                <span className="text-xs font-bold text-[#1D1D1F] tracking-tight">
                  Carte Satellite Télématique • Abidjan, CI
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#6E6E73]">
                <span className="bg-emerald-500/10 text-emerald-800 px-2.5 py-0.5 rounded-full border border-emerald-500/20 font-mono text-[11px] font-bold">
                  {filteredVehicles.length} balises actives
                </span>
                <button
                  onClick={() => setSimulationTick((p) => p + 1)}
                  className="p-1.5 text-[#6E6E73] hover:text-[#1D1D1F] rounded-full hover:bg-black/[0.04] transition-colors"
                  title="Rafraîchir les balises"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Apple Maps Style Bright Vector Map Canvas */}
            <div className="relative flex-1 w-full h-full min-h-[440px] bg-[#F9F9FB] rounded-2xl overflow-hidden border border-black/[0.05] flex items-center justify-center select-none">
              {/* Water Lagoon Bodies (Ébrié Lagoon) */}
              <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 1000 650">
                <defs>
                  <linearGradient id="lagoonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#C7E1FC" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#A8D2F8" stopOpacity="0.9" />
                  </linearGradient>
                  <linearGradient id="oceanGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#A8D2F8" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#7EBAF3" stopOpacity="0.95" />
                  </linearGradient>
                </defs>

                {/* Lagoon shapes */}
                <path
                  d="M 50 420 Q 200 380 350 400 T 600 380 T 850 410 T 1000 390 L 1000 500 Q 800 480 650 510 T 350 480 T 50 510 Z"
                  fill="url(#lagoonGrad)"
                />
                <path
                  d="M 300 280 Q 420 320 520 310 T 700 320 L 680 370 Q 520 350 400 360 T 300 340 Z"
                  fill="url(#lagoonGrad)"
                />
                {/* Atlantic Ocean */}
                <path
                  d="M 0 580 Q 300 560 600 570 T 1000 580 L 1000 650 L 0 650 Z"
                  fill="url(#oceanGrad)"
                />

                {/* Expressways */}
                <path d="M 360 0 L 360 220 L 400 320" stroke="#CBD5E1" strokeWidth="6" strokeDasharray="6 4" fill="none" />
                <path d="M 200 300 L 450 320 L 750 250 L 950 230" stroke="#CBD5E1" strokeWidth="5" fill="none" />
                <path d="M 520 330 L 530 460 L 550 560" stroke="#CBD5E1" strokeWidth="6" fill="none" />
                <path d="M 120 280 L 380 310" stroke="#CBD5E1" strokeWidth="4" fill="none" />

                {/* Bridges */}
                <line x1="520" y1="360" x2="520" y2="400" stroke="#F97316" strokeWidth="5" strokeLinecap="round" />
                <line x1="470" y1="365" x2="470" y2="395" stroke="#F97316" strokeWidth="4" strokeLinecap="round" />
                <line x1="620" y1="345" x2="620" y2="390" stroke="#10B981" strokeWidth="4" strokeLinecap="round" />
              </svg>

              {/* Geographic Labels of Abidjan */}
              <div className="absolute top-[8%] left-[32%] text-[10px] font-semibold text-[#1D1D1F] bg-white/90 backdrop-blur-md px-2 py-0.5 rounded-full border border-black/[0.06] shadow-xs">
                Autoroute du Nord (PK 24)
              </div>
              <div className="absolute top-[38%] left-[12%] text-[10px] font-semibold text-[#1D1D1F] bg-white/90 backdrop-blur-md px-2 py-0.5 rounded-full border border-black/[0.06] shadow-xs">
                Yopougon (Zone Industrielle)
              </div>
              <div className="absolute top-[46%] left-[45%] text-[11px] font-bold text-emerald-800 bg-emerald-50/90 backdrop-blur-md px-2.5 py-0.5 rounded-full border border-emerald-300 shadow-xs">
                Le Plateau (Centre Affaires)
              </div>
              <div className="absolute top-[34%] right-[22%] text-[10px] font-semibold text-[#1D1D1F] bg-white/90 backdrop-blur-md px-2 py-0.5 rounded-full border border-black/[0.06] shadow-xs">
                Cocody Riviera
              </div>
              <div className="absolute top-[58%] left-[46%] text-[10px] font-semibold text-[#1D1D1F] bg-white/90 backdrop-blur-md px-2 py-0.5 rounded-full border border-black/[0.06] shadow-xs">
                Treichville & Marcory VGE
              </div>
              <div className="absolute bottom-[22%] left-[34%] text-[10px] font-semibold text-cyan-800 bg-cyan-50/90 backdrop-blur-md px-2 py-0.5 rounded-full border border-cyan-300 shadow-xs">
                Port Autonome de Vridi
              </div>
              <div className="absolute bottom-[4%] right-[8%] text-[10px] font-medium text-blue-800 bg-blue-50/90 backdrop-blur-md px-2.5 py-0.5 rounded-full border border-blue-200 uppercase">
                Océan Atlantique • Golfe de Guinée
              </div>

              {/* Geofence boundary polygon */}
              <div className="absolute bottom-[20%] left-[32%] w-32 h-20 rounded-2xl border-2 border-dashed border-emerald-500 bg-emerald-500/10 pointer-events-none flex items-center justify-center">
                <span className="text-[9px] text-emerald-800 font-bold uppercase tracking-wider bg-white/95 px-2 py-0.5 rounded-full border border-emerald-200 shadow-xs">
                  Géozone Port Sécurisé
                </span>
              </div>

              {/* Render Animated Vehicles on the Map */}
              {filteredVehicles.map((vehicle) => {
                const isSelected = vehicle.id === selectedVehicleId;
                const xPos = vehicle.x + (vehicle.status === 'moving' ? Math.sin(simulationTick + vehicle.fuelLevel) * 0.4 : 0);
                const yPos = vehicle.y + (vehicle.status === 'moving' ? Math.cos(simulationTick + vehicle.fuelLevel) * 0.3 : 0);

                return (
                  <button
                    key={vehicle.id}
                    id={`vehicle-marker-${vehicle.id}`}
                    onClick={() => setSelectedVehicleId(vehicle.id)}
                    style={{ left: `${xPos}%`, top: `${yPos}%` }}
                    className={`absolute transform -translate-x-1/2 -translate-y-1/2 z-20 group transition-all duration-700 focus:outline-none`}
                    title={`${vehicle.name} (${vehicle.plate}) - ${vehicle.speed} km/h`}
                  >
                    {/* Radar pulse wave around active moving vehicle */}
                    {vehicle.status === 'moving' && (
                      <span className="absolute -inset-2 rounded-full bg-emerald-500/25 animate-ping-slow pointer-events-none"></span>
                    )}

                    {vehicle.status === 'alert' && (
                      <span className="absolute -inset-3 rounded-full bg-rose-500/35 animate-ping pointer-events-none"></span>
                    )}

                    {/* Apple Style Pin */}
                    <div
                      className={`relative flex items-center justify-center p-2 rounded-full shadow-lg transition-all duration-300 ${
                        isSelected
                          ? 'bg-[#1D1D1F] text-white ring-4 ring-emerald-400/40 scale-125'
                          : vehicle.status === 'alert'
                          ? 'bg-rose-600 text-white ring-2 ring-rose-400/50'
                          : vehicle.status === 'idle'
                          ? 'bg-amber-500 text-white'
                          : 'bg-white text-emerald-700 border border-black/[0.08] shadow-md group-hover:scale-110'
                      }`}
                    >
                      {vehicle.type === 'truck' ? (
                        <Truck className="w-4 h-4" />
                      ) : vehicle.type === 'heavy' ? (
                        <Gauge className="w-4 h-4" />
                      ) : vehicle.type === 'moto' ? (
                        <Navigation className="w-4 h-4" />
                      ) : (
                        <Navigation className="w-4 h-4" />
                      )}

                      {vehicle.status === 'moving' && (
                        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white"></span>
                      )}
                    </div>

                    {/* Floating Plate Capsule */}
                    <div
                      className={`mt-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold font-mono tracking-tight shadow-sm whitespace-nowrap transition-all ${
                        isSelected
                          ? 'bg-[#1D1D1F] text-white ring-2 ring-emerald-400/40 scale-105'
                          : 'bg-white/95 text-[#1D1D1F] border border-black/[0.08] group-hover:text-emerald-700'
                      }`}
                    >
                      {vehicle.plate} • {vehicle.speed} km/h
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Bottom Map Quick Stats Bar */}
            <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-black/[0.05] text-xs">
              <div className="bg-[#F5F5F7] p-2.5 rounded-2xl border border-black/[0.04]">
                <span className="text-[#86868B] block text-[10px] uppercase font-bold">Réseau Mobile CI</span>
                <span className="text-emerald-700 font-bold flex items-center gap-1 mt-0.5">
                  <Zap className="w-3 h-3 text-emerald-600" /> Orange/MTN 4G
                </span>
              </div>
              <div className="bg-[#F5F5F7] p-2.5 rounded-2xl border border-black/[0.04]">
                <span className="text-[#86868B] block text-[10px] uppercase font-bold">Latence Données</span>
                <span className="text-[#1D1D1F] font-bold font-mono mt-0.5 block">&lt; 0.8 seconde</span>
              </div>
              <div className="bg-[#F5F5F7] p-2.5 rounded-2xl border border-black/[0.04]">
                <span className="text-[#86868B] block text-[10px] uppercase font-bold">Véhicules Actifs</span>
                <span className="text-[#1D1D1F] font-bold mt-0.5 block">100% connectés</span>
              </div>
              <div className="bg-[#F5F5F7] p-2.5 rounded-2xl border border-black/[0.04]">
                <span className="text-[#86868B] block text-[10px] uppercase font-bold">Sécurité Relais</span>
                <span className="text-emerald-700 font-bold flex items-center gap-1 mt-0.5">
                  <ShieldCheck className="w-3 h-3 text-emerald-600" /> Chiffré AES-256
                </span>
              </div>
            </div>
          </div>

          {/* Right: Comprehensive Vehicle Telemetry HUD (4 cols) - Apple Bento Style */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="bg-white rounded-3xl border border-black/[0.06] p-5 shadow-[0_4px_24px_rgba(0,0,0,0.04)] flex-1 flex flex-col justify-between">
              <div>
                {/* Header of HUD */}
                <div className="flex items-start justify-between border-b border-black/[0.05] pb-4 mb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-black/[0.04] text-[#1D1D1F] border border-black/[0.06]">
                        {selectedVehicle.plate}
                      </span>
                      <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${getStatusColor(selectedVehicle.status)}`}>
                        {getStatusLabel(selectedVehicle.status)}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-[#1D1D1F] mt-1.5 tracking-tight">
                      {selectedVehicle.name}
                    </h3>
                    <p className="text-xs text-[#6E6E73] mt-0.5 flex items-center gap-1">
                      <Navigation className="w-3 h-3 text-emerald-600" />
                      {selectedVehicle.locationName}
                    </p>
                  </div>
                </div>

                {/* Key Telemetry Metrics Grid - Apple Widgets */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  {/* Speed */}
                  <div className="bg-[#F5F5F7] p-3 rounded-2xl border border-black/[0.04]">
                    <div className="flex items-center justify-between text-xs text-[#6E6E73] mb-1">
                      <span className="font-semibold">{t.speed}</span>
                      <Gauge className="w-3.5 h-3.5 text-emerald-600" />
                    </div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-black text-[#1D1D1F] font-mono">
                        {selectedVehicle.engineCutoff ? 0 : selectedVehicle.speed}
                      </span>
                      <span className="text-xs text-[#6E6E73] font-semibold">km/h</span>
                    </div>
                    <span className="text-[10px] text-[#86868B]">
                      Max autorisée: 70 km/h
                    </span>
                  </div>

                  {/* Fuel Tank & Anti-Theft Sensor */}
                  <div className="bg-[#F5F5F7] p-3 rounded-2xl border border-black/[0.04]">
                    <div className="flex items-center justify-between text-xs text-[#6E6E73] mb-1">
                      <span className="font-semibold">{t.fuel}</span>
                      <Droplet className="w-3.5 h-3.5 text-cyan-600" />
                    </div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-black text-[#1D1D1F] font-mono">
                        {selectedVehicle.fuelLevel}%
                      </span>
                      <span className="text-xs text-[#86868B]">
                        ({selectedVehicle.fuelLiters}L)
                      </span>
                    </div>
                    <div className="w-full bg-slate-200 h-1.5 rounded-full mt-1.5 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${
                          selectedVehicle.fuelLevel > 30 ? 'bg-cyan-500' : 'bg-rose-500'
                        }`}
                        style={{ width: `${selectedVehicle.fuelLevel}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Engine Status & Temperature */}
                  <div className="bg-[#F5F5F7] p-3 rounded-2xl border border-black/[0.04]">
                    <span className="text-[10px] text-[#86868B] block uppercase font-bold mb-1">Moteur & Temp.</span>
                    <span className="text-xs font-bold text-[#1D1D1F] flex items-center gap-1.5">
                      <span
                        className={`w-2 h-2 rounded-full ${
                          selectedVehicle.engineCutoff
                            ? 'bg-rose-500'
                            : selectedVehicle.status === 'stopped'
                            ? 'bg-slate-400'
                            : 'bg-emerald-500'
                        }`}
                      ></span>
                      {selectedVehicle.engineCutoff
                        ? 'Coupé à distance'
                        : selectedVehicle.status === 'stopped'
                        ? 'Contact Éteint'
                        : 'Contact Allumé'}
                    </span>
                    <span className="text-[10px] text-[#86868B] mt-1 block">
                      Temp : {selectedVehicle.engineTemp}°C
                    </span>
                  </div>

                  {/* Driver & Safety Score */}
                  <div className="bg-[#F5F5F7] p-3 rounded-2xl border border-black/[0.04]">
                    <span className="text-[10px] text-[#86868B] block uppercase font-bold mb-1">Conducteur</span>
                    <span className="text-xs font-bold text-[#1D1D1F] truncate block">
                      {selectedVehicle.driver.name}
                    </span>
                    <div className="flex items-center gap-1 mt-1 text-[11px] font-semibold text-emerald-700">
                      <UserCheck className="w-3 h-3 text-emerald-600" />
                      <span>{selectedVehicle.driver.score}/100</span>
                    </div>
                  </div>
                </div>

                {/* Route detail */}
                <div className="bg-[#F5F5F7] p-3.5 rounded-2xl border border-black/[0.04] mb-4 text-xs">
                  <span className="text-[#86868B] text-[10px] uppercase font-bold block mb-1">
                    {t.route}
                  </span>
                  <p className="text-[#1D1D1F] font-medium leading-relaxed">
                    {selectedVehicle.currentRoute}
                  </p>
                  <div className="flex items-center justify-between text-[11px] text-[#86868B] mt-2 pt-2 border-t border-black/[0.04]">
                    <span>Distance jour : <strong className="text-[#1D1D1F] font-mono">{selectedVehicle.todayKm} km</strong></span>
                    <span>{selectedVehicle.lastUpdate}</span>
                  </div>
                </div>

                {/* Priority Alert if any */}
                {selectedVehicle.alerts.length > 0 && (
                  <div className="mb-4 bg-rose-500/10 border border-rose-500/20 p-3 rounded-2xl text-xs flex items-start gap-2 text-rose-900">
                    <AlertTriangle className="w-4 h-4 text-rose-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold block">Alerte Prioritaire :</span>
                      <span>{selectedVehicle.alerts[0].message}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons: Remote Engine Cutoff & Dashcam Stream - Apple Pill Buttons */}
              <div className="space-y-2.5 pt-3 border-t border-black/[0.05]">
                {/* Dashcam button */}
                <button
                  id="btn-view-dashcam"
                  onClick={() => setShowDashcamModal(true)}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-[#1D1D1F] hover:bg-black text-xs font-semibold text-white transition-all shadow-[0_2px_8px_rgba(0,0,0,0.12)] active:scale-95"
                >
                  <Eye className="w-4 h-4 text-cyan-400" />
                  <span>{t.actionDashcam}</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse ml-auto"></span>
                </button>

                {/* Remote Engine Cutoff Simulator Button */}
                <div className="relative">
                  {!cutoffConfirming ? (
                    <button
                      id="btn-toggle-cutoff"
                      onClick={() => setCutoffConfirming(true)}
                      className={`w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-full text-xs font-semibold transition-all shadow-xs active:scale-95 ${
                        selectedVehicle.engineCutoff
                          ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                          : 'bg-white hover:bg-rose-50 text-rose-600 border border-rose-200'
                      }`}
                    >
                      <Power className="w-4 h-4" />
                      <span>
                        {selectedVehicle.engineCutoff ? t.actionRestore : t.actionCutoff}
                      </span>
                    </button>
                  ) : (
                    <div className="bg-white border border-rose-300 p-3.5 rounded-2xl text-xs space-y-2 shadow-lg">
                      <span className="font-bold text-rose-900 block">
                        Confirmer l’ordre télématique ?
                      </span>
                      <p className="text-[11px] text-[#6E6E73]">
                        {selectedVehicle.engineCutoff
                          ? 'Le démarreur sera réactivé via le relais sécurisé.'
                          : 'Le moteur sera stoppé dès que la vitesse passera sous 20 km/h.'}
                      </p>
                      <div className="flex gap-2 pt-1">
                        <button
                          onClick={() => {
                            onCutoffToggle(selectedVehicle.id);
                            setCutoffConfirming(false);
                          }}
                          className="flex-1 py-1.5 rounded-full bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs"
                        >
                          Oui, exécuter
                        </button>
                        <button
                          onClick={() => setCutoffConfirming(false)}
                          className="flex-1 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-[#1D1D1F] font-semibold text-xs"
                        >
                          Annuler
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Dashcam Video Modal - Apple iOS Modal Style */}
      {showDashcamModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xl">
          <div className="bg-white rounded-3xl border border-black/[0.08] shadow-2xl max-w-2xl w-full p-6 animate-in zoom-in-95 duration-200">
            {/* Grabber bar */}
            <div className="w-10 h-1 bg-black/20 rounded-full mx-auto mb-4"></div>

            <div className="flex items-center justify-between pb-3 border-b border-black/[0.06] mb-4">
              <div className="flex items-center gap-2">
                <Camera className="w-5 h-5 text-emerald-600" />
                <h3 className="text-base font-bold text-[#1D1D1F]">
                  Flux Vidéo IA Embarquée • {selectedVehicle.name} ({selectedVehicle.plate})
                </h3>
              </div>
              <button
                onClick={() => setShowDashcamModal(false)}
                className="p-1.5 rounded-full bg-black/[0.04] hover:bg-black/[0.08] text-[#1D1D1F] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Video Player Mockup with iOS Styling */}
            <div className="relative aspect-video bg-slate-950 rounded-2xl overflow-hidden border border-black/10 flex items-center justify-center">
              <div className="absolute top-3 left-3 flex items-center gap-2 z-10 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full text-white text-[11px] font-mono">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>DIRECT 4G • 1080p 30fps</span>
              </div>

              <div className="text-center p-6 space-y-2 text-white">
                <Video className="w-12 h-12 text-emerald-400 mx-auto animate-pulse" />
                <p className="text-sm font-semibold">Transmission cryptée en cours depuis Abidjan</p>
                <p className="text-xs text-slate-400">
                  Double objectif : Caméra route ADAS + Caméra cabine DMS vigilance conducteur
                </p>
              </div>

              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between bg-black/60 backdrop-blur-md px-3 py-2 rounded-xl text-white text-xs">
                <span>Vitesse : {selectedVehicle.speed} km/h</span>
                <span className="text-emerald-400">Statut : Conducteur attentif</span>
                <span>Réseau : Orange 4G+</span>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <span className="text-xs text-[#6E6E73]">
                Historique des séquences sauvegardé sur le Cloud 30 jours
              </span>
              <button
                onClick={() => setShowDashcamModal(false)}
                className="px-5 py-2 rounded-full bg-[#1D1D1F] hover:bg-black text-white text-xs font-semibold"
              >
                Fermer l’aperçu
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
