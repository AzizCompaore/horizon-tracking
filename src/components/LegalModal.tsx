import React from 'react';
import { X, ShieldCheck, Lock, FileText, Scale } from 'lucide-react';

interface LegalModalProps {
  type: 'mentions' | 'privacy' | 'cgu' | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  if (!type) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white border border-slate-200 w-full max-w-3xl rounded-3xl p-6 sm:p-8 shadow-2xl max-h-[85vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700">
              {type === 'privacy' ? (
                <Lock className="w-5 h-5" />
              ) : type === 'cgu' ? (
                <Scale className="w-5 h-5" />
              ) : (
                <FileText className="w-5 h-5" />
              )}
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">
                {type === 'privacy'
                  ? 'Protection des Données & Conformité ARTCI'
                  : type === 'cgu'
                  ? 'Conditions Générales d’Utilisation & de Vente'
                  : 'Mentions Légales & Informations Réglementaires'}
              </h3>
              <p className="text-xs text-slate-500">
                République de Côte d’Ivoire • Droit applicable OHADA & Code des Télécommunications
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="space-y-4 text-xs text-slate-600 leading-relaxed">
          {type === 'privacy' && (
            <>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <h4 className="font-bold text-slate-900 text-sm mb-2 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  Conformité à la Loi n° 2013-450 du 19 juin 2013
                </h4>
                <p>
                  Horizon Tracking respecte scrupuleusement la loi ivoirienne relative à la protection des données à caractère personnel. Les données télématiques (coordonnées GPS, vitesse, temps de trajet, vidéos embarquées) collectées par nos balises et caméras sont traitées exclusivement pour le compte légitime du client employeur ou propriétaire de la flotte.
                </p>
              </div>

              <div className="space-y-2">
                <h5 className="font-bold text-slate-900 text-xs uppercase tracking-wide">
                  1. Rôle de l’ARTCI (Autorité de Régulation)
                </h5>
                <p>
                  Nos systèmes et plateformes sont déclarés auprès de l’ARTCI (Autorité de Régulation des Télécommunications/TIC de Côte d’Ivoire). Nous fournissons à nos clients entreprises des modèles types d’avenant au contrat de travail et de note d’information collective pour les chauffeurs et salariés.
                </p>
              </div>

              <div className="space-y-2">
                <h5 className="font-bold text-slate-900 text-xs uppercase tracking-wide">
                  2. Vie Privée des Conducteurs & Mode « Hors Service »
                </h5>
                <p>
                  Conformément aux directives de l’ARTCI, nos dispositifs permettent d’activer le bouton « Vie Privée / Hors Service » en dehors des horaires de travail ou lors des week-ends pour les véhicules de fonction, suspendant temporairement l’enregistrement des coordonnées géographiques précises.
                </p>
              </div>

              <div className="space-y-2">
                <h5 className="font-bold text-slate-900 text-xs uppercase tracking-wide">
                  3. Durée de Conservation & Hébergement Sécurisé
                </h5>
                <p>
                  Les données d’historique de trajets sont conservées pendant une durée de 12 mois maximum (extensible à 24 mois sur demande légale). Les flux vidéo dashcam sont chiffrés en AES-256 et hébergés sur des serveurs sécurisés ISO 27001 avec redondance multi-site.
                </p>
              </div>
            </>
          )}

          {type === 'cgu' && (
            <>
              <div className="space-y-2">
                <h5 className="font-bold text-slate-900 text-xs uppercase tracking-wide">
                  1. Objet du Contrat
                </h5>
                <p>
                  Les présentes Conditions régissent la fourniture de services télématiques, de géolocalisation par satellite, de caméras de vidéosurveillance et d’accès à la plateforme cloud Horizon Tracking pour tout véhicule ou site équipé en Côte d’Ivoire.
                </p>
              </div>

              <div className="space-y-2">
                <h5 className="font-bold text-slate-900 text-xs uppercase tracking-wide">
                  2. Installation & Garantie Matériel
                </h5>
                <p>
                  Tous les boîtiers GPS, sondes de niveau de carburant et dashcams installés par nos techniciens bénéficient d’une garantie de 24 mois échange à neuf en cas de défaut matériel avéré. Les installations sont réalisées conformément aux préconisations des constructeurs automobiles pour ne pas annuler la garantie d’origine du véhicule.
                </p>
              </div>

              <div className="space-y-2">
                <h5 className="font-bold text-slate-900 text-xs uppercase tracking-wide">
                  3. Modalités de Facturation & Virement
                </h5>
                <p>
                  Les abonnements sont facturés mensuellement ou annuellement en Francs CFA (XOF). Les paiements sont acceptés par virement bancaire sur compte local ivoirien, par chèque ou par prélèvement interbancaire certifié. Tout retard supérieur à 30 jours peut entraîner la suspension temporaire de l’accès à la console de suivi.
                </p>
              </div>
            </>
          )}

          {type === 'mentions' && (
            <>
              <div className="space-y-3">
                <div>
                  <strong className="text-slate-900 block">Raison Sociale :</strong>
                  <span>HORIZON TRACKING CÔTE D'IVOIRE SARL</span>
                </div>
                <div>
                  <strong className="text-slate-900 block">Siège Social :</strong>
                  <span>Plateau & Cocody Riviera 3, Abidjan, République de Côte d’Ivoire</span>
                </div>
                <div>
                  <strong className="text-slate-900 block">Direction de Publication :</strong>
                  <span>Ben Fréjus Anaset (Directeur Général) & Kouassi Marcel (Directeur Technique)</span>
                </div>
                <div>
                  <strong className="text-slate-900 block">Régistre du Commerce (RCCM) :</strong>
                  <span>CI-ABJ-2026-B-XXXXX • Compte Contribuable CI-XXXXXXX</span>
                </div>
                <div>
                  <strong className="text-slate-900 block">Hébergement Plateforme Cloud :</strong>
                  <span>Infrastructure Tier III certifiée haute disponibilité avec bascule automatique.</span>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
};
