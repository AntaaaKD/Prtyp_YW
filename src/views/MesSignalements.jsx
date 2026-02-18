import React, { useState } from 'react';
import { 
  Clock, 
  CheckCircle2, 
  ChevronRight, 
  Search, 
  ArrowLeft, 
  Shield, 
  FileText, 
  Scale,
  MapPin
} from 'lucide-react';

const MesSignalements = () => {
  const [selectedSignalement, setSelectedSignalement] = useState(null);

  // Simulation de données
  const signalements = [
    {
      id: "YW-221-089",
      type: "Harcèlement",
      isPlainteOfficielle: true, // <--- NOUVEAU
      transmisA: "DSC (Division Spéciale de Cybersécurité)", // <--- NOUVEAU
      statut: "En cours d'instruction",
      priorite: "Haute",
      description: "Harcèlement répété via les réseaux sociaux avec usurpation d'identité.",
      color: "text-orange-400",
      bgColor: "bg-orange-400/10",
      steps: [
        { label: "Signalement reçu", date: "08 Fév. 09:00", done: true },
        { label: "Analyse technique", date: "08 Fév. 14:30", done: true },
        { label: "Identification suspect", date: "En attente", done: false },
        { label: "Transmission Brigade de Cybersécurité", date: "Prévu demain", done: false }
      ]
    },
    {
      id: "YW-221-045",
      type: "Tentative de Phishing",
      isPlainteOfficielle: false, // <--- Simple signalement anonyme
      statut: "Traité / Archivé",
      priorite: "Moyenne",
      description: "Réception d'un lien frauduleux imitant le portail Orange Money.",
      color: "text-green-400",
      bgColor: "bg-green-400/10",
      steps: [
        { label: "Signalement reçu", date: "25 Janv.", done: true },
        { label: "Validation des preuves", date: "26 Janv.", done: true },
        { label: "Lien neutralisé", date: "26 Janv.", done: true },
        { label: "Dossier archivé", date: "27 Janv.", done: true }
      ]
    }
  ];

  // --- VUE DÉTAILLÉE ---
  if (selectedSignalement) {
    return (
      <div className="animate-in fade-in slide-in-from-right-4 duration-500 space-y-6">
        {/* Header Détails */}
        <button 
          onClick={() => setSelectedSignalement(null)}
          className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-4 group"
        >
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> 
          Retour à la liste
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Colonne Gauche : Infos Dossier */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white/[0.03] border border-white/5 p-8 rounded-[2.5rem]">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <span className="text-xs font-black text-[#0088cc] uppercase tracking-[0.2em]">Dossier {selectedSignalement.id}</span>
                  <h3 className="text-3xl font-black mt-1">{selectedSignalement.type}</h3>
                </div>
                <span className={`px-4 py-1.5 rounded-xl font-bold text-xs uppercase ${selectedSignalement.bgColor} ${selectedSignalement.color}`}>
                  {selectedSignalement.statut}
                </span>
              </div>
              <p className="text-slate-400 leading-relaxed mb-8 italic">"{selectedSignalement.description}"</p>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <InfoBox icon={<Shield size={16}/>} label="Priorité" value={selectedSignalement.priorite} />
                <InfoBox icon={<MapPin size={16}/>} label="Juridiction" value="Dakar, SN" />
                <InfoBox icon={<FileText size={16}/>} label="Preuves" value="3 fichiers" />
              </div>
            </div>

            <div className="bg-blue-500/5 border border-blue-500/20 p-6 rounded-[2rem] flex items-center gap-4">
              <Scale className="text-[#0088cc]" />
              <p className="text-xs text-slate-300">
                Ce dossier est traité conformément à la <strong>Loi n° 2008-11</strong> sur la cybercriminalité au Sénégal.
              </p>
            </div>
          </div>

          {/* Colonne Droite : Timeline de suivi */}
          <div className="bg-white/[0.03] border border-white/5 p-8 rounded-[2.5rem]">
            <h4 className="text-lg font-bold mb-8">Suivi de l'avancement</h4>
            <div className="space-y-8 relative">
              {/* Ligne verticale de fond */}
              <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-white/5" />
              
              {selectedSignalement.steps.map((step, idx) => (
                <div key={idx} className="relative flex gap-4 items-start">
                  <div className={`z-10 w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                    step.done ? 'bg-[#0088cc] text-white' : 'bg-[#0f172a] border border-white/10 text-slate-600'
                  }`}>
                    {step.done ? <CheckCircle2 size={14} /> : <div className="w-1.5 h-1.5 rounded-full bg-current" />}
                  </div>
                  <div>
                    <p className={`text-sm font-bold ${step.done ? 'text-white' : 'text-slate-500'}`}>{step.label}</p>
                    <p className="text-[10px] text-slate-600 font-medium">{step.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- VUE LISTE (Ton code actuel avec l'ajout du onClick) ---
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 space-y-8">
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-white/5 p-4 rounded-3xl border border-white/5">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
          <input type="text" placeholder="Rechercher un dossier..." className="w-full bg-[#0f172a] border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-sm outline-none focus:border-[#0088cc]" />
        </div>
        <div className="flex gap-2">
          <button className="px-6 py-2.5 rounded-xl text-xs font-black bg-[#0088cc] text-white">Tous</button>
          <button className="px-6 py-2.5 rounded-xl text-xs font-black bg-white/5 text-slate-400">En cours</button>
        </div>
      </div>

      <div className="grid gap-4">
{signalements.map((item) => (
  <div 
    key={item.id} 
    onClick={() => setSelectedSignalement(item)}
    className="group bg-white/[0.02] border border-white/5 hover:border-[#0088cc]/30 p-6 rounded-[2rem] transition-all flex flex-col md:flex-row items-center justify-between gap-6 cursor-pointer relative overflow-hidden"
  >
    {/* Badge d'état officiel si c'est une plainte */}
    {item.isPlainteOfficielle && (
      <div className="absolute top-0 right-10 bg-[#0088cc] text-white text-[8px] font-black px-4 py-1 rounded-b-lg uppercase tracking-widest shadow-lg">
        Dossier Judiciaire Transmis
      </div>
    )}

    <div className="flex items-center gap-6 w-full md:w-auto">
      <div className={`w-14 h-14 rounded-2xl ${item.bgColor} flex items-center justify-center ${item.color} shrink-0`}>
        {item.isPlainteOfficielle ? <Shield size={24} /> : <Clock size={24} />}
      </div>
      <div className="text-left">
        <div className="flex items-center gap-2">
            <span className="text-xs font-black text-slate-500 uppercase">{item.id}</span>
            {item.isPlainteOfficielle && <Scale size={12} className="text-[#0088cc]" />}
        </div>
        <h3 className="text-lg font-bold text-white group-hover:text-[#0088cc] transition-colors">{item.type}</h3>
        <p className="text-sm text-slate-500 font-medium">
            {item.isPlainteOfficielle ? `Plainte transmise le ${item.date}` : `Signalé le ${item.date}`}
        </p>
      </div>
    </div>
    
    <button className="p-3 bg-white/5 rounded-xl group-hover:bg-[#0088cc] group-hover:text-white transition-all">
      <ChevronRight size={20} />
    </button>
  </div>
))}
      </div>
    </div>
  );
};

// Petit sous-composant pour les infos
const InfoBox = ({ icon, label, value }) => (
  <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
    <div className="flex items-center gap-2 text-slate-500 mb-1">
      {icon} <span className="text-[10px] font-black uppercase tracking-widest">{label}</span>
    </div>
    <p className="text-sm font-bold text-slate-200">{value}</p>
  </div>
);

export default MesSignalements;