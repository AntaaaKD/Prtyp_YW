import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, Shield, Smartphone, Send, Mic, Upload, 
  StopCircle, ChevronDown, CheckCircle2, MessageSquare, Scale, Gavel
} from 'lucide-react';

const SignalementForm = ({ onBack, openChat }) => {
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [wantsOfficialComplaint, setWantsOfficialComplaint] = useState(false); // État pour la plainte
  const [isRecording, setIsRecording] = useState(false);
  const [recordTime, setRecordTime] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCat, setSelectedCat] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const categories = [
    { id: 1, label: "Arnaque Wave / Orange Money", icon: "💰" },
    { id: 2, label: "Chantage / Sextorsion", icon: "🔒" },
    { id: 3, label: "Usurpation d'identité", icon: "🎭" },
    { id: 4, label: "Harcèlement", icon: "📢" },
    { id: 5, label: "Piratage de compte", icon: "💻" },
    { id: 6, label: "Autres", icon: "⚙️" }
  ];

  useEffect(() => {
    let interval;
    if (isRecording) {
      interval = setInterval(() => setRecordTime(prev => prev + 1), 1000);
    } else {
      setRecordTime(0);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  // --- ÉCRAN DE SUCCÈS ---
  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto py-12 px-4 animate-in fade-in zoom-in-95 duration-700 text-center">
        <div className="relative w-32 h-32 mx-auto mb-10">
          <div className="absolute inset-0 bg-green-500/20 rounded-full animate-ping" />
          <div className="relative w-full h-full bg-gradient-to-tr from-green-500 to-emerald-400 rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(34,197,94,0.3)]">
            <CheckCircle2 size={48} className="text-black" strokeWidth={3} />
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-4xl font-black mb-4 uppercase tracking-tighter bg-gradient-to-b from-white to-slate-500 bg-clip-text text-transparent">
            {wantsOfficialComplaint ? "Plainte Transmise" : "Signalement Reçu"}
          </h2>
          <p className="text-slate-400 text-sm max-w-sm mx-auto leading-relaxed">
            Votre dossier <span className="text-white font-mono bg-white/10 px-2 py-0.5 rounded">#YW-221-089</span> est sécurisé. 
            {wantsOfficialComplaint 
              ? " Les autorités (DSC) ont été notifiées de votre plainte officielle." 
              : " Nos experts et l'IA prennent le relais."}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <button 
            onClick={openChat}
            className="group relative overflow-hidden p-8 rounded-[2.5rem] bg-[#0088cc] hover:bg-blue-500 transition-all text-left shadow-2xl shadow-blue-500/20"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-125 transition-transform text-white">
               <MessageSquare size={100} />
            </div>
            <MessageSquare className="text-white mb-4" size={28} />
            <h3 className="text-white font-black uppercase text-xs tracking-widest mb-2">Assistant IA</h3>
            <p className="text-blue-100 text-[11px] leading-snug">
              Générez automatiquement un procès-verbal structuré pour la police.
            </p>
          </button>

          <button 
            onClick={onBack}
            className="group p-8 rounded-[2.5rem] bg-white/[0.03] border border-white/10 hover:bg-white/[0.06] transition-all text-left"
          >
            <ArrowLeft className="text-slate-500 mb-4 group-hover:-translate-x-2 transition-transform" size={28} />
            <h3 className="text-white font-black uppercase text-xs tracking-widest mb-2">Tableau de bord</h3>
            <p className="text-slate-500 text-[11px] leading-snug">
              Suivez l'évolution de votre dossier en temps réel.
            </p>
          </button>
        </div>

        <div className="relative overflow-hidden p-6 rounded-[2rem] bg-gradient-to-r from-blue-500/10 to-transparent border border-blue-500/20 text-left">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
              <Scale size={20} />
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-400 mb-1">Étape suivante recommandée</p>
              <p className="text-[11px] text-slate-400 leading-tight">
                {wantsOfficialComplaint 
                  ? "Un enquêteur de la DSC pourrait vous contacter via le numéro fourni."
                  : "Présentez-vous à la Division de la Cybersécurité avec les preuves numériques jointes."}
              </p>
            </div>
          </div>
        </div>

        <p className="mt-12 text-[9px] text-slate-600 uppercase font-bold tracking-[0.3em]">
          Propulsé par le moteur de sécurité Yewul IA
        </p>
      </div>
    );
  }

  // --- FORMULAIRE PRINCIPAL ---
  return (
    <div className="animate-in fade-in duration-500 max-w-3xl mx-auto pb-20 text-left">
      <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-white mb-6 transition-all text-[10px] font-black uppercase tracking-widest">
        <ArrowLeft size={16} /> Retour
      </button>

      <div className="bg-white/[0.02] border border-white/5 rounded-[2.5rem] overflow-hidden">
        <div className="p-6 bg-[#0088cc]/5 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400"><Shield size={20} /></div>
            <div>
              <h4 className="text-sm font-bold tracking-tight text-white">Anonymat possible</h4>
              <p className="text-[11px] text-slate-500 font-medium italic">Cliquez pour basculer</p>
            </div>
          </div>
          <button onClick={() => {
              setIsAnonymous(!isAnonymous);
              if (!isAnonymous) setWantsOfficialComplaint(false); // Reset plainte si anonyme activé
            }} 
            className={`w-12 h-6 rounded-full relative transition-all ${isAnonymous ? 'bg-[#0088cc]' : 'bg-slate-700'}`}
          >
            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${isAnonymous ? 'right-1' : 'left-1'}`} />
          </button>
        </div>

        <div className="p-8 space-y-8">
          <div className="space-y-3">
            <label className="text-[10px] font-black uppercase tracking-widest text-[#0088cc] ml-2">Type d'attaque</label>
            <div className="relative">
              <button onClick={() => setIsOpen(!isOpen)} className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl flex items-center justify-between text-sm font-bold text-white">
                <div className="flex items-center gap-3">
                  {selectedCat ? <><span className="text-xl">{selectedCat.icon}</span> {selectedCat.label}</> : "Sélectionner le type"}
                </div>
                <ChevronDown size={18} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
              </button>
              {isOpen && (
                <div className="absolute top-full left-0 w-full mt-2 bg-[#0f172a] border border-white/10 rounded-2xl overflow-hidden z-30 shadow-2xl">
                  {categories.map((cat) => (
                    <button key={cat.id} onClick={() => { setSelectedCat(cat); setIsOpen(false); }} className="w-full flex items-center gap-4 px-6 py-4 hover:bg-[#0088cc]/20 text-sm font-bold transition-all text-left text-white border-b border-white/5">
                      <span>{cat.icon}</span> {cat.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-2">Description</label>
            <div className={`relative bg-white/5 border border-white/10 rounded-[2rem] p-6 transition-all ${isRecording ? 'border-red-500 bg-red-500/5 shadow-[0_0_30px_rgba(239,68,68,0.1)]' : 'focus-within:border-[#0088cc]'}`}>
              {isRecording ? (
                <div className="flex flex-col items-center py-6">
                  <span className="text-3xl font-mono font-black text-white">0:{recordTime < 10 ? `0${recordTime}` : recordTime}</span>
                  <p className="text-[10px] font-black text-red-500 uppercase mt-4 tracking-widest animate-pulse">Enregistrement audio...</p>
                </div>
              ) : (
                <textarea 
                  rows="4"
                  placeholder="Expliquez ce qui s'est passé..."
                  className="w-full bg-transparent border-none outline-none text-sm placeholder:text-slate-700 text-slate-200 resize-none pb-12"
                />
              )}
              <button onClick={() => setIsRecording(!isRecording)} className={`absolute bottom-4 right-4 w-12 h-12 rounded-full flex items-center justify-center transition-all ${isRecording ? 'bg-white text-red-600' : 'bg-red-500 text-white'}`}>
                {isRecording ? <StopCircle size={24} /> : <Mic size={24} />}
              </button>
            </div>
          </div>

          <button className="w-full flex flex-col items-center justify-center p-8 bg-white/5 border border-dashed border-white/10 rounded-[2rem] hover:bg-white/10 transition-all group">
            <Upload size={24} className="text-[#0088cc] mb-3 group-hover:scale-110 transition-transform" />
            <span className="text-[10px] text-white font-black uppercase tracking-widest">Ajouter des preuves</span>
          </button>

          {!isAnonymous && (
            <div className="animate-in slide-in-from-bottom-4 space-y-6">
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-[#0088cc] ml-2 block mb-3">Téléphone</label>
                <div className="relative">
                  <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                  <input type="tel" placeholder="+221 XX XXX XX XX" className="w-full bg-white/5 border border-white/10 p-4 pl-12 rounded-2xl text-sm focus:border-[#0088cc] outline-none text-white" />
                </div>
              </div>

              {/* OPTION PLAINTE OFFICIELLE (Uniquement si non-anonyme) */}
              <div 
                onClick={() => setWantsOfficialComplaint(!wantsOfficialComplaint)}
                className={`p-6 rounded-[2rem] border cursor-pointer transition-all flex items-center justify-between gap-4 ${wantsOfficialComplaint ? 'bg-[#0088cc]/10 border-[#0088cc]' : 'bg-white/5 border-white/10 hover:border-white/20'}`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${wantsOfficialComplaint ? 'bg-[#0088cc] text-white' : 'bg-white/5 text-slate-500'}`}>
                    <Gavel size={22} />
                  </div>
                  <div className="text-left">
                    <h5 className="text-[11px] font-black uppercase tracking-widest text-white">Déposer une plainte officielle</h5>
                    <p className="text-[10px] text-slate-500 leading-tight mt-1">Transmettre ce dossier directement à la DSC.</p>
                  </div>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${wantsOfficialComplaint ? 'border-[#0088cc] bg-[#0088cc]' : 'border-white/10'}`}>
                   {wantsOfficialComplaint && <CheckCircle2 size={14} className="text-white" />}
                </div>
              </div>
            </div>
          )}

          <button 
            onClick={() => setSubmitted(true)}
            className="w-full bg-[#0088cc] hover:bg-blue-500 text-white py-6 rounded-2xl font-black uppercase tracking-[0.4em] text-xs transition-all shadow-xl shadow-blue-500/20 flex items-center justify-center gap-4"
          >
            Soumettre a YEWUL <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SignalementForm;