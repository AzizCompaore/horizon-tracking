import React, { useState } from 'react';
import { MessageSquare, X, Send, Bot, CheckCircle, Phone, ArrowUp } from 'lucide-react';
import { Language } from '../types';

interface ChatWidgetProps {
  language?: Language;
  onOpenQuoteModal?: () => void;
}

export const ChatWidget: React.FC<ChatWidgetProps> = ({
  language = 'fr',
  onOpenQuoteModal,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{ sender: 'bot' | 'user'; text: string; time: string }>>([
    {
      sender: 'bot',
      text: 'Bonjour ! Je suis l’assistant Horizon Tracking Abidjan. Avez-vous besoin d’un devis pour votre parc automobile ou d’informations sur nos balises GPS ?',
      time: 'À l’instant',
    },
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = (textToSend?: string) => {
    const text = textToSend || inputVal;
    if (!text.trim()) return;

    const userMsg = {
      sender: 'user' as const,
      text: text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputVal('');
    setIsTyping(true);

    setTimeout(() => {
      let reply =
        'Merci pour votre intérêt ! Nos formules démarrent à 8 500 FCFA/mois/véhicule (Starter GPS) et 14 500 FCFA/mois (Pro avec sonde carburant). Souhaitez-vous qu’un conseiller technique vous appelle au +225 ?';

      const lower = text.toLowerCase();
      if (lower.includes('carburant') || lower.includes('vol') || lower.includes('siphon')) {
        reply =
          'Nos sondes de carburant capacitives ont une précision de 98.5% et détectent tout vol ou anomalie en temps réel avec alerte instantanée sur WhatsApp ! Vous économisez jusqu’à 25% de gasoil par mois.';
      } else if (lower.includes('prix') || lower.includes('tarif') || lower.includes('cout')) {
        reply =
          'Nos tarifs : Formule Starter à 8 500 FCFA/mois, Pro Flotte à 14 500 FCFA/mois et Entreprise Sécurité 360° à 22 500 FCFA/mois. Deux mois sont offerts sur l’abonnement annuel !';
      } else if (lower.includes('camera') || lower.includes('dashcam') || lower.includes('video')) {
        reply =
          'Nous installons des Dashcams IA double objectif (détection de fatigue chauffeur ADAS/DMS) dès 125 000 FCFA ainsi que des caméras solaires 4G autonomes pour chantiers et entrepôts à Abidjan.';
      } else if (lower.includes('contact') || lower.includes('rdv') || lower.includes('abidjan') || lower.includes('07')) {
        reply =
          'Parfait ! Vous pouvez également nous joindre directement par téléphone ou WhatsApp au +225 07 88 44 22 11. Notre agence est située à Abidjan (Plateau / Cocody).';
      }

      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: reply,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
      setIsTyping(false);
    }, 700);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {/* Floating Apple White Trigger Button */}
      {!isOpen && (
        <button
          id="chat-toggle-btn"
          onClick={() => setIsOpen(true)}
          className="group flex items-center gap-2.5 px-4 py-3 rounded-full bg-white text-[#1D1D1F] border border-black/[0.08] shadow-[0_8px_30px_rgba(0,0,0,0.12)] hover:shadow-[0_12px_36px_rgba(0,0,0,0.16)] active:scale-95 transition-all"
          aria-label="Ouvrir le chat Horizon Tracking"
        >
          <div className="relative">
            <MessageSquare className="w-5 h-5 text-emerald-600" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 absolute -top-1 -right-1 ring-2 ring-white"></span>
          </div>
          <span className="text-xs font-semibold tracking-tight hidden sm:inline">
            Conseiller Abidjan
          </span>
        </button>
      )}

      {/* Apple iMessage Style Chat Window */}
      {isOpen && (
        <div className="bg-white rounded-3xl border border-black/[0.08] shadow-2xl w-[340px] sm:w-[380px] overflow-hidden flex flex-col animate-in zoom-in-95 duration-200">
          {/* Header - Apple Style */}
          <div className="p-4 bg-white/95 backdrop-blur-xl border-b border-black/[0.05] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-emerald-500/10 text-emerald-700 flex items-center justify-center font-bold text-xs border border-emerald-500/20">
                HT
              </div>
              <div>
                <h4 className="text-xs font-bold text-[#1D1D1F]">Support Horizon Abidjan</h4>
                <div className="flex items-center gap-1.5 text-[10px] text-emerald-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span>En ligne • Réponse en &lt; 2 min</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-full bg-black/[0.04] hover:bg-black/[0.08] text-[#1D1D1F] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Body */}
          <div className="p-4 h-72 overflow-y-auto space-y-3 bg-[#FBFBFD] text-xs">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[85%] p-3.5 leading-relaxed text-xs ${
                    msg.sender === 'user'
                      ? 'bg-emerald-600 text-white rounded-2xl rounded-br-sm shadow-xs'
                      : 'bg-[#F2F2F7] text-[#1D1D1F] rounded-2xl rounded-bl-sm border border-black/[0.03]'
                  }`}
                >
                  {msg.text}
                </div>
                <span className="text-[9px] text-[#86868B] mt-1 px-1">{msg.time}</span>
              </div>
            ))}
            {isTyping && (
              <div className="flex items-center gap-1.5 text-[#86868B] text-xs bg-[#F2F2F7] border border-black/[0.04] px-3 py-2 rounded-2xl w-20">
                <span className="animate-bounce">●</span>
                <span className="animate-bounce delay-100">●</span>
                <span className="animate-bounce delay-200">●</span>
              </div>
            )}
          </div>

          {/* Quick Suggestions Chips */}
          <div className="px-3 py-2 bg-white border-t border-black/[0.05] flex gap-1.5 overflow-x-auto text-[10px]">
            <button
              onClick={() => handleSend('Quels sont vos tarifs mensuels ?')}
              className="px-3 py-1 rounded-full bg-black/[0.04] hover:bg-black/[0.08] text-[#1D1D1F] whitespace-nowrap transition-colors font-medium"
            >
              Tarifs mensuels
            </button>
            <button
              onClick={() => handleSend('Comment fonctionne la sonde anti-siphonnage ?')}
              className="px-3 py-1 rounded-full bg-black/[0.04] hover:bg-black/[0.08] text-[#1D1D1F] whitespace-nowrap transition-colors font-medium"
            >
              Sonde carburant
            </button>
            <button
              onClick={() => handleSend('Quel est votre contact WhatsApp ?')}
              className="px-3 py-1 rounded-full bg-black/[0.04] hover:bg-black/[0.08] text-[#1D1D1F] whitespace-nowrap transition-colors font-medium"
            >
              WhatsApp (+225)
            </button>
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 bg-white border-t border-black/[0.05] flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="iMessage..."
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              className="flex-1 bg-[#F2F2F7] border border-black/[0.04] rounded-full px-4 py-2 text-xs text-[#1D1D1F] placeholder:text-[#86868B] focus:outline-none focus:bg-white focus:ring-1 focus:ring-emerald-500"
            />
            <button
              type="submit"
              className="p-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white transition-all shadow-xs active:scale-95 flex items-center justify-center"
              aria-label="Envoyer"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
