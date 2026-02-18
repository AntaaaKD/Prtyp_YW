import React, { useState } from 'react';
import { Send, Bot, Scale, ShieldCheck, Sparkles } from 'lucide-react';

const AssistantIAFull = ({ userName }) => {
  const [messages, setMessages] = useState([
    { role: 'bot', text: `Bonjour ${userName}, je suis votre assistant expert en droit numérique. Comment puis-je vous éclairer aujourd'hui ?` }
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { role: 'user', text: input }]);
    setInput("");
    // Simulation réponse IA
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'bot', text: "Analyse en cours selon le code pénal sénégalais... (Simulation)" }]);
    }, 1000);
  };

  return (
    <div className="w-full h-[calc(100vh-180px)] flex flex-col bg-white/[0.02] border border-white/10 rounded-[3rem] overflow-hidden animate-in fade-in slide-in-from-bottom-8 duration-700">
      
      {/* Header Interne */}
      <div className="p-8 border-b border-white/5 bg-gradient-to-r from-[#0088cc]/10 to-transparent flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-[#0088cc] rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/20 text-white">
            <Scale size={24} />
          </div>
          <div>
            <h3 className="font-black uppercase tracking-widest text-sm">Mode Analyse Immersive</h3>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">Base de données : Lois 2008-08 & 2008-11 (Sénégal)</p>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-2 bg-green-500/10 px-4 py-2 rounded-full border border-green-500/20">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-[10px] font-black text-green-500 uppercase">IA Opérationnelle</span>
        </div>
      </div>

      {/* Zone de conversation */}
      <div className="flex-1 overflow-y-auto p-10 space-y-6">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-2xl p-6 rounded-[2rem] text-sm leading-relaxed shadow-sm ${
              msg.role === 'user' 
              ? 'bg-[#0088cc] text-white rounded-tr-none' 
              : 'bg-white/5 text-slate-300 border border-white/10 rounded-tl-none'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      {/* Input de style "Barre de recherche" */}
      <div className="p-10 pt-0">
        <div className="max-w-4xl mx-auto relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-[#0088cc] to-blue-600 rounded-[2.5rem] blur opacity-20 group-focus-within:opacity-40 transition duration-1000"></div>
          <div className="relative bg-[#0f172a] border border-white/10 rounded-[2.5rem] p-3 flex items-center gap-4">
            <div className="pl-4 text-[#0088cc]">
              <Sparkles size={20} />
            </div>
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Posez une question sur le harcèlement, l'arnaque ou la procédure légale..." 
              className="flex-1 bg-transparent border-none outline-none text-sm text-white placeholder:text-slate-600"
            />
            <button 
              onClick={handleSend}
              className="bg-[#0088cc] hover:bg-blue-500 text-white px-8 py-4 rounded-[1.8rem] font-black text-xs uppercase tracking-widest transition-all active:scale-95"
            >
              Analyser
            </button>
          </div>
        </div>
        <p className="text-center text-[9px] text-slate-600 mt-6 uppercase font-black tracking-[0.3em]">
          Cette assistance ne remplace pas l'avis d'un avocat inscrit au barreau du Sénégal.
        </p>
      </div>
    </div>
  );
};

export default AssistantIAFull;