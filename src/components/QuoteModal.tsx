import React, { useState } from 'react';
import { X, Send, CheckCircle2, Building, User, Phone, Mail, ArrowRight } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  initialFleetSize?: number;
  initialFormula?: string;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  onClose,
  language,
  initialFleetSize = 5,
  initialFormula = 'pro',
}) => {
  const [submitted, setSubmitted] = useState(false);
  const [fleetSize, setFleetSize] = useState(initialFleetSize);
  const [formula, setFormula] = useState(initialFormula);
  const [company, setCompany] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Abidjan');
  const [selectedNeeds, setSelectedNeeds] = useState<string[]>([
    'Suivi GPS temps réel',
    'Sonde anti-vol carburant',
  ]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const toggleNeed = (need: string) => {
    setSelectedNeeds((prev) =>
      prev.includes(need) ? prev.filter((n) => n !== need) : [...prev, need]
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white border border-black/[0.08] w-full max-w-xl rounded-3xl p-6 sm:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.15)] max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between border-b border-black/[0.05] pb-4 mb-6">
          <div>
            <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider block">
              Étude Personnalisée Gratuite
            </span>
            <h3 className="text-xl font-bold text-[#1D1D1F] mt-1 tracking-tight">
              Demande de Devis — Horizon Tracking
            </h3>
            <p className="text-xs text-[#6E6E73] mt-0.5">
              Recevez sous 2 heures une proposition commerciale chiffrée en FCFA
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-[#86868B] hover:text-[#1D1D1F] hover:bg-black/[0.04] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="bg-[#F5F5F7] border border-black/[0.04] p-8 rounded-3xl text-center space-y-4 animate-in fade-in shadow-xs">
            <div className="w-14 h-14 rounded-full bg-emerald-500/10 text-emerald-700 flex items-center justify-center mx-auto border border-emerald-500/20">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-lg font-bold text-[#1D1D1F]">Demande Enregistrée avec Succès !</h4>
            <p className="text-xs text-[#515154] max-w-sm mx-auto leading-relaxed">
              Un chargé d’affaires de notre agence d’Abidjan prendra contact avec vous au <strong>{phone}</strong> pour vous transmettre le devis détaillé avec calendrier d’installation.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="px-6 py-2.5 rounded-full bg-[#1D1D1F] hover:bg-black text-white font-semibold text-xs shadow-xs"
            >
              Fermer
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[#1D1D1F] font-semibold mb-1">
                  Société / Raison Sociale *
                </label>
                <div className="relative">
                  <Building className="w-4 h-4 text-[#86868B] absolute left-3 top-2.5" />
                  <input
                    type="text"
                    required
                    placeholder="Ex: Transit & Transport CI"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full bg-[#F5F5F7] border border-black/[0.06] rounded-xl pl-9 pr-3 py-2 text-[#1D1D1F] focus:bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#1D1D1F] font-semibold mb-1">
                  Nom & Prénoms du Responsable *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#86868B] absolute left-3 top-2.5" />
                  <input
                    type="text"
                    required
                    placeholder="Ex: M. Traoré Lassina"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#F5F5F7] border border-black/[0.06] rounded-xl pl-9 pr-3 py-2 text-[#1D1D1F] focus:bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[#1D1D1F] font-semibold mb-1">
                  Téléphone Mobile (WhatsApp) *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#86868B] absolute left-3 top-2.5" />
                  <input
                    type="tel"
                    required
                    placeholder="+225 07 XX XX XX XX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#F5F5F7] border border-black/[0.06] rounded-xl pl-9 pr-3 py-2 text-[#1D1D1F] focus:bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#1D1D1F] font-semibold mb-1">
                  Email Professionnel *
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#86868B] absolute left-3 top-2.5" />
                  <input
                    type="email"
                    required
                    placeholder="direction@votre-societe.ci"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#F5F5F7] border border-black/[0.06] rounded-xl pl-9 pr-3 py-2 text-[#1D1D1F] focus:bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[#1D1D1F] font-semibold mb-1">
                  Nombre de Véhicules / Engins
                </label>
                <input
                  type="number"
                  min="1"
                  max="500"
                  value={fleetSize}
                  onChange={(e) => setFleetSize(parseInt(e.target.value) || 1)}
                  className="w-full bg-[#F5F5F7] border border-black/[0.06] rounded-xl px-3 py-2 text-[#1D1D1F] focus:bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500 font-mono"
                />
              </div>

              <div>
                <label className="block text-[#1D1D1F] font-semibold mb-1">
                  Ville Principale d’Intervention
                </label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-[#F5F5F7] border border-black/[0.06] rounded-xl px-3 py-2 text-[#1D1D1F] focus:bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
                >
                  <option value="Abidjan">Abidjan (Toutes communes)</option>
                  <option value="San Pedro">San Pedro (Port / Sud-Ouest)</option>
                  <option value="Bouaké">Bouaké (Centre)</option>
                  <option value="Yamoussoukro">Yamoussoukro</option>
                  <option value="Korhogo">Korhogo (Nord)</option>
                  <option value="Autre">Autre région en Côte d’Ivoire</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[#1D1D1F] font-semibold mb-1.5">
                Besoins prioritaires :
              </label>
              <div className="flex flex-wrap gap-1.5">
                {[
                  'Suivi GPS temps réel',
                  'Sonde anti-vol carburant',
                  'Dashcam IA fatigue chauffeur',
                  'Coupure moteur à distance',
                  'Caméras surveillance entrepôt',
                  'Alertes excès vitesse WhatsApp',
                ].map((need) => (
                  <button
                    type="button"
                    key={need}
                    onClick={() => toggleNeed(need)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                      selectedNeeds.includes(need)
                        ? 'bg-[#1D1D1F] text-white shadow-xs'
                        : 'bg-[#F5F5F7] text-[#6E6E73] hover:text-[#1D1D1F]'
                    }`}
                  >
                    {need}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-3">
              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-[#1D1D1F] hover:bg-black text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-[0_2px_8px_rgba(0,0,0,0.12)] active:scale-95 transition-all"
              >
                <span>Envoyer ma demande de devis gratuit</span>
                <ArrowRight className="w-4 h-4 text-emerald-400" />
              </button>
              <p className="text-[10px] text-center text-[#86868B] mt-2">
                🔒 Vos informations sont confidentielles et ne seront jamais partagées avec des tiers.
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
