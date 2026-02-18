import React, { useState } from 'react';
import { 
  MessageSquare, X, Send, Scale, Bot, 
  ChevronDown, Paperclip, ShieldCheck, Info
} from 'lucide-react';

// On reçoit isOpen et setIsOpen du Dashboard
const LegalChatbot = ({ isOpen, setIsOpen }) => {
  const [message, setMessage] = useState("");

  const [chat, setChat] = useState([
    { 
      role: 'bot', 
      text: "Sénégal Cyber-Assistant à votre service. Je peux vous aider à structurer votre plainte ou répondre à vos questions sur la loi 2008-11." 
    }
  ]);

  // Fonction pour envoyer un message (simulée)
  const handleSend = () => {
    if (!message.trim()) return;
    setChat([...chat, { role: 'user', text: message }]);
    setMessage("");
  };

  return (
    <div className="fixed bottom-6 right-6 z-[999] flex flex-col items-end font-sans">
      
      {/* FENÊTRE DE CHAT DARK MODE */}
      {isOpen && (
        <div className="mb-4 w-[380px] h-[580px] bg-[#0f172a] rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col animate-in slide-in-from-bottom-10 duration-300 border border-white/10 backdrop-blur-xl">
          
          {/* HEADER PREMIUM */}
          <div className="bg-[#0088cc] p-6 flex items-center justify-between text-white shadow-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md border border-white/20">
                <Scale size={20} />
              </div>
              <div>
                <h4 className="text-sm font-black uppercase tracking-widest leading-none mb-1">IA Juridique</h4>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                  <p className="text-[10px] font-bold opacity-80 uppercase tracking-tighter text-blue-100">Expertise Sénégal</p>
                </div>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="bg-black/20 hover:bg-black/40 p-2 rounded-xl transition-all"
            >
              <X size={18} />
            </button>
          </div>

          {/* ZONE DE MESSAGES */}
          <div className="flex-1 p-5 overflow-y-auto space-y-4 bg-transparent">
            {chat.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'bot' ? 'justify-start' : 'justify-end'}`}>
                <div className={`max-w-[85%] p-4 rounded-2xl text-[12px] font-medium leading-relaxed ${
                  msg.role === 'bot' 
                  ? 'bg-white/5 text-slate-300 rounded-tl-none border border-white/5' 
                  : 'bg-[#0088cc] text-white rounded-tr-none shadow-lg shadow-blue-500/10'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* INPUT DARK DESIGN */}
          <div className="p-5 bg-white/[0.02] border-t border-white/5">
            <div className="flex items-center gap-3 bg-white/5 border border-white/10 p-2 rounded-2xl focus-within:border-[#0088cc] transition-all">
              <input 
                type="text" 
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Posez votre question..."
                className="flex-1 bg-transparent border-none outline-none text-xs text-white px-2 placeholder:text-slate-600"
              />
              <button className="text-slate-500 hover:text-white p-1">
                <Paperclip size={18} />
              </button>
              <button 
                onClick={handleSend}
                className="w-10 h-10 bg-[#0088cc] text-white rounded-xl flex items-center justify-center shadow-lg hover:bg-blue-500 transition-all"
              >
                <Send size={16} />
              </button>
            </div>
            <p className="text-[8px] text-center text-slate-600 mt-3 uppercase font-black tracking-[0.2em]">
              Informations basées sur le code pénal sénégalais
            </p>
          </div>
        </div>
      )}

      {/* BOUTON FLOTTANT (TRIGGER) */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 rounded-[1.8rem] flex items-center justify-center shadow-2xl transition-all duration-500 group ${
          isOpen ? 'bg-white text-slate-900 rotate-180 scale-90' : 'bg-[#0088cc] text-white hover:scale-110 shadow-blue-500/20'
        }`}
      >
        {isOpen ? (
          <ChevronDown size={32} />
        ) : (
          <div className="relative">
            <MessageSquare size={28} className="group-hover:scale-110 transition-transform" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 border-[3px] border-[#0088cc] rounded-full" />
          </div>
        )}
      </button>
    </div>
  );
};

export default LegalChatbot;