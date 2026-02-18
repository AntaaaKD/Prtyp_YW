import React from 'react';
import { CheckCircle2, MessageSquare, ArrowLeft, Scale } from 'lucide-react';

const SignalementSuccess = ({ onBack, onGoToAI }) => {
  return (
    <div className="max-w-2xl mx-auto py-12 px-4 animate-in fade-in zoom-in-95 duration-700 text-center">
      {/* CERCLE DE SUCCÈS */}
      <div className="relative w-32 h-32 mx-auto mb-10">
        <div className="absolute inset-0 bg-green-500/20 rounded-full animate-ping" />
        <div className="relative w-full h-full bg-gradient-to-tr from-green-500 to-emerald-400 rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(34,197,94,0.3)]">
          <CheckCircle2 size={48} className="text-black" strokeWidth={3} />
        </div>
      </div>

      <div className="mb-12 text-center">
        <h2 className="text-4xl font-black mb-4 uppercase tracking-tighter bg-gradient-to-b from-white to-slate-500 bg-clip-text text-transparent">
          Signalement Reçu
        </h2>
        <p className="text-slate-400 text-sm max-w-sm mx-auto leading-relaxed">
          Votre dossier <span className="text-white font-mono bg-white/10 px-2 py-0.5 rounded">#YW-221-089</span> est sécurisé. 
          Nos experts et l'IA prennent le relais.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <button 
          onClick={onGoToAI} 
          className="group relative overflow-hidden p-8 rounded-[2.5rem] bg-[#0088cc] hover:bg-blue-500 transition-all text-left shadow-2xl shadow-blue-500/20"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-125 transition-transform text-white">
             <MessageSquare size={100} />
          </div>
          <MessageSquare className="text-white mb-4" size={28} />
          <h3 className="text-white font-black uppercase text-xs tracking-widest mb-2">Assistant IA</h3>
          <p className="text-blue-100 text-[11px] leading-snug">
            Générez automatiquement un procès-verbal structuré.
          </p>
        </button>

        <button 
          onClick={onBack}
          className="group p-8 rounded-[2.5rem] bg-white/[0.03] border border-white/10 hover:bg-white/[0.06] transition-all text-left"
        >
          <ArrowLeft className="text-slate-500 mb-4 group-hover:-translate-x-2 transition-transform" size={28} />
          <h3 className="text-white font-black uppercase text-xs tracking-widest mb-2">Tableau de bord</h3>
          <p className="text-slate-500 text-[11px] leading-snug">
            Suivez l'évolution de votre plainte en temps réel.
          </p>
        </button>
      </div>

      <div className="relative overflow-hidden p-6 rounded-[2rem] bg-gradient-to-r from-blue-500/10 to-transparent border border-blue-500/20 text-left">
        <div className="flex items-center gap-4">
          <Scale size={20} className="text-blue-400 shrink-0" />
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-400 mb-1">Note Juridique</p>
            <p className="text-[11px] text-slate-400 leading-tight">
              Ce signalement constitue une pré-plainte numérique. Conservez vos preuves originales.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignalementSuccess;