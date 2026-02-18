import React, { useState, useEffect } from 'react';
import { Bell, ShieldCheck, X, Zap, ChevronRight, Clock } from 'lucide-react';

const NotificationSystem = () => {
  const [activeNotif, setActiveNotif] = useState(null);
  const [showHistory, setShowHistory] = useState(false);

  // Notre base de données de conseils quotidiens (Le Réflexe Yewul)
  const dailyTips = [
    {
      id: 1,
      title: "Double Authentification",
      message: "Activez la validation en deux étapes sur WhatsApp pour éviter les piratages de compte.",
      type: "action",
      urgency: "haute",
      icon: <ShieldCheck className="text-blue-400" />
    },
    {
      id: 2,
      title: "Code Secret Orange Money",
      message: "Ne partagez jamais votre code secret, même avec quelqu'un se présentant comme un agent Orange.",
      type: "rappel",
      urgency: "critique",
      icon: <Zap className="text-yellow-400" />
    },
    {
      id: 3,
      title: "Mise à jour Système",
      message: "Une nouvelle faille a été détectée sur Android. Vérifiez vos mises à jour de sécurité.",
      type: "info",
      urgency: "moyenne",
      icon: <Bell className="text-purple-400" />
    }
  ];

  // Simulation : Sélection d'une notification basée sur le jour (ex: jour 1 = notif 1)
  useEffect(() => {
    const today = new Date().getDate();
    const index = today % dailyTips.length;
    setActiveNotif(dailyTips[index]);
  }, []);

  if (!activeNotif) return null;

  return (
    <div className="space-y-4 mb-8">
      {/* BANDEAU DE NOTIFICATION QUOTIDIENNE */}
      <div className="relative overflow-hidden group">
        <div className={`absolute inset-0 opacity-10 bg-gradient-to-r ${activeNotif.urgency === 'critique' ? 'from-red-500 to-orange-500' : 'from-[#0088cc] to-blue-600'}`} />
        
        <div className="relative border border-white/5 bg-white/[0.03] backdrop-blur-md p-5 rounded-[2rem] flex flex-col md:flex-row items-center gap-6 transition-all hover:bg-white/[0.05]">
          {/* Icon Animé */}
          <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center shrink-0 shadow-inner">
            <div className="animate-pulse">
                {activeNotif.icon}
            </div>
          </div>

          <div className="flex-1 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
                <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md ${activeNotif.urgency === 'critique' ? 'bg-red-500/20 text-red-400' : 'bg-blue-500/20 text-blue-400'}`}>
                    Conseil du jour
                </span>
                <span className="text-slate-500 text-[9px] font-bold uppercase tracking-widest">• 2 min de lecture</span>
            </div>
            <h4 className="text-sm font-black text-white uppercase tracking-tight">{activeNotif.title}</h4>
            <p className="text-xs text-slate-400 leading-relaxed mt-1">{activeNotif.message}</p>
          </div>

          <div className="flex gap-3">
             <button className="px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white text-[10px] font-black uppercase tracking-widest transition-all">
                Appliquer
             </button>
             <button 
                onClick={() => setShowHistory(!showHistory)}
                className="p-2.5 rounded-xl bg-white/5 text-slate-500 hover:text-white transition-all"
             >
                <Clock size={18} />
             </button>
          </div>
        </div>
      </div>

      {/* HISTORIQUE DES NOTIFICATIONS (S'affiche au clic sur l'horloge) */}
      {showHistory && (
        <div className="animate-in slide-in-from-top-4 duration-500 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {dailyTips.map(tip => (
                <div key={tip.id} className="bg-white/[0.02] border border-white/5 p-4 rounded-2xl flex items-start gap-4 opacity-60 hover:opacity-100 transition-opacity">
                    <div className="p-2 bg-white/5 rounded-lg">{tip.icon}</div>
                    <div>
                        <h5 className="text-[10px] font-black text-white uppercase">{tip.title}</h5>
                        <p className="text-[10px] text-slate-500 leading-tight mt-1">{tip.message.substring(0, 40)}...</p>
                    </div>
                </div>
            ))}
        </div>
      )}
    </div>
  );
};

export default NotificationSystem;