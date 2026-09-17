import React, { useState } from 'react';
import { QuoteFormData, AppointmentData, Language } from '../types';
import { translations } from '../data/translations';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  Calendar,
  CheckCircle2,
  Building,
  User,
  Truck,
  MessageSquare,
  Video,
  ArrowRight,
} from 'lucide-react';

interface ContactSectionProps {
  language: Language;
  initialFleetSize?: number;
  initialFormula?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  language,
  initialFleetSize = 5,
  initialFormula = 'pro',
}) => {
  const [activeTab, setActiveTab] = useState<'quote' | 'appointment'>('quote');
  const [quoteSubmitted, setQuoteSubmitted] = useState<boolean>(false);
  const [appointmentSubmitted, setAppointmentSubmitted] = useState<boolean>(false);

  const t = translations[language].contact;
  const tApt = translations[language].appointment;

  // Quote Form State
  const [quoteForm, setQuoteForm] = useState<QuoteFormData>({
    companyName: '',
    contactName: '',
    phone: '',
    email: '',
    fleetSize: initialFleetSize,
    vehicleTypes: ['Camions / Poids Lourds', 'Utilitaires'],
    servicesNeeded: ['Géolocalisation GPS', 'Sonde Carburant Anti-Vol'],
    installationCity: 'Abidjan (Cocody / Plateau / Yopougon)',
    notes: '',
  });

  // Appointment Form State
  const [aptForm, setAptForm] = useState<AppointmentData>({
    name: '',
    company: '',
    phone: '',
    email: '',
    preferredDate: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0],
    preferredTime: '10:00 - 11:00',
    type: 'presential',
    cityOrAddress: 'Abidjan, Côte d’Ivoire',
    subject: 'Démonstration télématique et devis pour notre parc',
  });

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setQuoteSubmitted(true);
  };

  const handleAptSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAppointmentSubmitted(true);
  };

  const toggleServiceNeeded = (service: string) => {
    setQuoteForm((prev) => {
      const exists = prev.servicesNeeded.includes(service);
      return {
        ...prev,
        servicesNeeded: exists
          ? prev.servicesNeeded.filter((s) => s !== service)
          : [...prev.servicesNeeded, service],
      };
    });
  };

  return (
    <section id="contact-section" className="py-20 bg-white px-4 sm:px-6 lg:px-8 border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold uppercase tracking-wider mb-4 shadow-xs">
            <Mail className="w-3.5 h-3.5 text-emerald-600" />
            <span>Contact Direct & Devis Immédiat</span>
          </div>
          <h2
            className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {t.title}
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Side: Contact Information & Location in Abidjan (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-200 space-y-6 shadow-xs">
              <h3 className="text-xl font-bold text-slate-900">
                Horizon Tracking Côte d’Ivoire
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Notre agence principale d’Abidjan est ouverte du lundi au samedi. Nos équipes techniques se déplacent sur l’ensemble du territoire ivoirien.
              </p>

              <div className="space-y-4 text-xs">
                {/* Address */}
                <div className="flex items-start gap-3 text-slate-700">
                  <div className="p-2 rounded-xl bg-white border border-slate-200 text-emerald-600 flex-shrink-0 mt-0.5 shadow-xs">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 block">{t.addressTitle}</span>
                    <span className="text-slate-600 leading-relaxed block">
                      Plateau & Cocody Riviera, Abidjan, Côte d’Ivoire
                    </span>
                    <span className="text-[10px] text-emerald-700 font-semibold mt-0.5 block">
                      Interventions : Abidjan, San Pedro, Bouaké, Yamoussoukro
                    </span>
                  </div>
                </div>

                {/* Phone & WhatsApp */}
                <div className="flex items-start gap-3 text-slate-700">
                  <div className="p-2 rounded-xl bg-white border border-slate-200 text-amber-600 flex-shrink-0 mt-0.5 shadow-xs">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 block">{t.phoneTitle}</span>
                    <a
                      href="tel:+2250788442211"
                      className="text-emerald-700 hover:text-emerald-800 hover:underline font-mono font-bold block"
                    >
                      +225 07 88 44 22 11
                    </a>
                    <span className="text-[11px] text-slate-500 block">
                      Standard Bureau : +225 27 20 00 12 34
                    </span>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3 text-slate-700">
                  <div className="p-2 rounded-xl bg-white border border-slate-200 text-cyan-600 flex-shrink-0 mt-0.5 shadow-xs">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 block">{t.emailTitle}</span>
                    <a
                      href="mailto:contact@horizon-tracking.ci"
                      className="text-slate-600 hover:text-slate-900 font-mono block"
                    >
                      contact@horizon-tracking.ci
                    </a>
                    <span className="text-[10px] text-slate-500 block">Réponse garantie sous 2h</span>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-3 text-slate-700">
                  <div className="p-2 rounded-xl bg-white border border-slate-200 text-amber-600 flex-shrink-0 mt-0.5 shadow-xs">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 block">Horaires de Permanence</span>
                    <span className="text-slate-600 text-[11px] block">{t.openingHours}</span>
                    <span className="text-emerald-700 font-semibold text-[10px] block mt-0.5">
                      Astreinte sécurité vol 24h/24 & 7j/7
                    </span>
                  </div>
                </div>
              </div>

              {/* Fast WhatsApp Action */}
              <div className="pt-4 border-t border-slate-200">
                <a
                  href="https://wa.me/2250788442211?text=Bonjour%20Horizon%20Tracking,%20je%20souhaite%20un%20devis%20pour%20la%20gestion%20de%20ma%20flotte."
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors shadow-md shadow-emerald-600/20"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Discuter en Direct sur WhatsApp (+225)</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Side: Dual Form (Quote or Appointment) (7 cols) */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xl">
            {/* Form Switcher */}
            <div className="flex items-center p-1 rounded-xl bg-slate-100 border border-slate-200 mb-6">
              <button
                onClick={() => setActiveTab('quote')}
                className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${
                  activeTab === 'quote'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                1. Demande de Devis Personnalisé
              </button>
              <button
                onClick={() => setActiveTab('appointment')}
                className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                  activeTab === 'appointment'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>2. Prise de Rendez-vous en Ligne</span>
              </button>
            </div>

            {/* TAB 1: QUOTE FORM */}
            {activeTab === 'quote' && (
              <div>
                {quoteSubmitted ? (
                  <div className="bg-emerald-50 border border-emerald-200 p-8 rounded-2xl text-center space-y-4 animate-in fade-in shadow-xs">
                    <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto border border-emerald-200">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold text-emerald-950">Devis Transmis avec Succès !</h3>
                    <p className="text-xs text-emerald-800 max-w-md mx-auto leading-relaxed">
                      {t.successMsg}
                    </p>
                    <div className="pt-2">
                      <button
                        onClick={() => setQuoteSubmitted(false)}
                        className="px-4 py-2 bg-white hover:bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 rounded-lg shadow-xs"
                      >
                        Soumettre une autre demande
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleQuoteSubmit} className="space-y-4 text-xs">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-slate-700 font-semibold mb-1">
                          {t.formCompany} *
                        </label>
                        <div className="relative">
                          <Building className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                          <input
                            type="text"
                            required
                            placeholder="Ex: Transit & Logistique CI"
                            value={quoteForm.companyName}
                            onChange={(e) =>
                              setQuoteForm({ ...quoteForm, companyName: e.target.value })
                            }
                            className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-9 pr-3 py-2 text-slate-900 focus:outline-none focus:border-emerald-600 focus:bg-white"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-slate-700 font-semibold mb-1">
                          {t.formName} *
                        </label>
                        <div className="relative">
                          <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                          <input
                            type="text"
                            required
                            placeholder="Ex: M. Kouadio Jean"
                            value={quoteForm.contactName}
                            onChange={(e) =>
                              setQuoteForm({ ...quoteForm, contactName: e.target.value })
                            }
                            className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-9 pr-3 py-2 text-slate-900 focus:outline-none focus:border-emerald-600 focus:bg-white"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-slate-700 font-semibold mb-1">
                          {t.formPhone} *
                        </label>
                        <div className="relative">
                          <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                          <input
                            type="tel"
                            required
                            placeholder="+225 07 XX XX XX XX"
                            value={quoteForm.phone}
                            onChange={(e) =>
                              setQuoteForm({ ...quoteForm, phone: e.target.value })
                            }
                            className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-9 pr-3 py-2 text-slate-900 focus:outline-none focus:border-emerald-600 focus:bg-white"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-slate-700 font-semibold mb-1">
                          {t.formEmail} *
                        </label>
                        <div className="relative">
                          <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                          <input
                            type="email"
                            required
                            placeholder="direction@entreprise.ci"
                            value={quoteForm.email}
                            onChange={(e) =>
                              setQuoteForm({ ...quoteForm, email: e.target.value })
                            }
                            className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-9 pr-3 py-2 text-slate-900 focus:outline-none focus:border-emerald-600 focus:bg-white"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-slate-700 font-semibold mb-1">
                          {t.formFleet}
                        </label>
                        <input
                          type="number"
                          min="1"
                          max="500"
                          value={quoteForm.fleetSize}
                          onChange={(e) =>
                            setQuoteForm({
                              ...quoteForm,
                              fleetSize: parseInt(e.target.value) || 1,
                            })
                          }
                          className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-emerald-600 focus:bg-white font-mono"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-700 font-semibold mb-1">
                          {t.formCity}
                        </label>
                        <input
                          type="text"
                          value={quoteForm.installationCity}
                          onChange={(e) =>
                            setQuoteForm({ ...quoteForm, installationCity: e.target.value })
                          }
                          className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-emerald-600 focus:bg-white"
                        />
                      </div>
                    </div>

                    {/* Services Chips */}
                    <div>
                      <span className="block text-slate-700 font-semibold mb-2">
                        {t.formNeeds} :
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {[
                          'Géolocalisation GPS',
                          'Sonde Carburant Anti-Vol',
                          'Coupure Moteur Sécurisée',
                          'Dashcams IA Embarquées',
                          'Vidéosurveillance Entrepôt / Chantier',
                          'Éco-conduite & Rapports',
                        ].map((s) => {
                          const isSelected = quoteForm.servicesNeeded.includes(s);
                          return (
                            <button
                              type="button"
                              key={s}
                              onClick={() => toggleServiceNeeded(s)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                                isSelected
                                  ? 'bg-emerald-50 text-emerald-800 border-emerald-300 font-bold shadow-xs'
                                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                              }`}
                            >
                              {s} {isSelected && '✓'}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label className="block text-slate-700 font-semibold mb-1">
                        {t.formNotes}
                      </label>
                      <textarea
                        rows={2}
                        placeholder="Ex: Nous souhaitons équiper 12 camions et surveiller notre entrepôt à Vridi."
                        value={quoteForm.notes}
                        onChange={(e) =>
                          setQuoteForm({ ...quoteForm, notes: e.target.value })
                        }
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-slate-900 focus:outline-none focus:border-emerald-600 focus:bg-white"
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs transition-colors shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2"
                    >
                      <Send className="w-4 h-4" />
                      <span>{t.submitBtn}</span>
                    </button>
                  </form>
                )}
              </div>
            )}

            {/* TAB 2: APPOINTMENT / DEMO BOOKING FORM */}
            {activeTab === 'appointment' && (
              <div>
                {appointmentSubmitted ? (
                  <div className="bg-emerald-50 border border-emerald-200 p-8 rounded-2xl text-center space-y-4 animate-in fade-in shadow-xs">
                    <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto border border-emerald-200">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold text-emerald-950">Démonstration Réservée !</h3>
                    <p className="text-xs text-emerald-800 max-w-md mx-auto leading-relaxed">
                      {tApt.successMsg} Un ingénieur Horizon Tracking se présentera avec les équipements télématiques pour la démonstration.
                    </p>
                    <div className="pt-2">
                      <button
                        onClick={() => setAppointmentSubmitted(false)}
                        className="px-4 py-2 bg-white hover:bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 rounded-lg shadow-xs"
                      >
                        Programmer une autre date
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleAptSubmit} className="space-y-4 text-xs">
                    <div>
                      <span className="block text-slate-700 font-semibold mb-2">
                        Format de rendez-vous souhaité :
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setAptForm({ ...aptForm, type: 'presential' })}
                          className={`p-3 rounded-xl border text-left text-xs transition-all ${
                            aptForm.type === 'presential'
                              ? 'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold shadow-xs'
                              : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          <span className="flex items-center gap-1.5 block mb-1">
                            <MapPin className="w-4 h-4 text-emerald-600" />
                            <span>En Présentiel à Abidjan</span>
                          </span>
                          <span className="text-[10px] text-slate-500 font-normal">
                            Nos consultants viennent dans vos bureaux avec le matériel
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setAptForm({ ...aptForm, type: 'video' })}
                          className={`p-3 rounded-xl border text-left text-xs transition-all ${
                            aptForm.type === 'video'
                              ? 'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold shadow-xs'
                              : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          <span className="flex items-center gap-1.5 block mb-1">
                            <Video className="w-4 h-4 text-amber-600" />
                            <span>Visioconférence Démo</span>
                          </span>
                          <span className="text-[10px] text-slate-500 font-normal">
                            Partage d’écran Google Meet / Microsoft Teams (30 min)
                          </span>
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-slate-700 font-semibold mb-1">
                          Nom & Prénoms *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="M. Ouattara"
                          value={aptForm.name}
                          onChange={(e) => setAptForm({ ...aptForm, name: e.target.value })}
                          className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-emerald-600 focus:bg-white"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-700 font-semibold mb-1">
                          Société *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Entreprise de Transport"
                          value={aptForm.company}
                          onChange={(e) =>
                            setAptForm({ ...aptForm, company: e.target.value })
                          }
                          className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-emerald-600 focus:bg-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-slate-700 font-semibold mb-1">
                          Téléphone mobile (WhatsApp) *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="+225 07 XX XX XX"
                          value={aptForm.phone}
                          onChange={(e) => setAptForm({ ...aptForm, phone: e.target.value })}
                          className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-emerald-600 focus:bg-white font-mono"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-700 font-semibold mb-1">
                          Email professionnel *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="flotte@entreprise.ci"
                          value={aptForm.email}
                          onChange={(e) => setAptForm({ ...aptForm, email: e.target.value })}
                          className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-emerald-600 focus:bg-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-slate-700 font-semibold mb-1">
                          {tApt.selectDate} *
                        </label>
                        <input
                          type="date"
                          required
                          value={aptForm.preferredDate}
                          onChange={(e) =>
                            setAptForm({ ...aptForm, preferredDate: e.target.value })
                          }
                          className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-emerald-600 focus:bg-white"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-700 font-semibold mb-1">
                          {tApt.selectTime} *
                        </label>
                        <select
                          value={aptForm.preferredTime}
                          onChange={(e) =>
                            setAptForm({ ...aptForm, preferredTime: e.target.value })
                          }
                          className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-emerald-600 focus:bg-white"
                        >
                          <option value="09:00 - 10:00">09h00 - 10h00</option>
                          <option value="10:00 - 11:00">10h00 - 11h00</option>
                          <option value="11:30 - 12:30">11h30 - 12h30</option>
                          <option value="14:30 - 15:30">14h30 - 15h30</option>
                          <option value="16:00 - 17:00">16h00 - 17h00</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-slate-700 font-semibold mb-1">
                        Lieu ou Commune d’Abidjan
                      </label>
                      <input
                        type="text"
                        value={aptForm.cityOrAddress}
                        onChange={(e) =>
                          setAptForm({ ...aptForm, cityOrAddress: e.target.value })
                        }
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-emerald-600 focus:bg-white"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs transition-colors shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>{tApt.confirmBtn}</span>
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
