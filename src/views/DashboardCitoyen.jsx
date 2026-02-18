import React, { useState } from 'react';
import SignalementForm from './SignalementForm';
import AssistantIAFull from './AssistantIAFull'; 
import MesSignalements from './MesSignalements';
import PortailRessources from './PortailRessources';
import NotificationSystem from './NotificationSystem';
import { 
  LayoutDashboard, 
  AlertTriangle, 
  MessageSquare, 
  FileText, 
  Settings, 
  LogOut, 
  Plus, 
  ShieldCheck, 
  Bell, 
  ArrowRight,
  BookOpen
} from 'lucide-react';
import LegalChatbot from './LegalChatbot';

const DashboardCitoyen = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showForm, setShowForm] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  const getHeaderTitle = () => {
    if (activeTab === 'chat') return "Assistant Juridique IA";
    if (activeTab === 'signalements') return "Mes Dossiers"; // Titre pour l'historique
    if (showForm) return "Nouveau Signalement";
    return <>Bonjour, <span className="text-[#0088cc]">{user.name}</span></>;
  };

  return (
    <div className="min-h-screen w-full bg-[#020617] text-white flex font-sans">
      
      {/* 1. SIDEBAR */}
      <aside className="w-64 border-r border-white/5 bg-[#020617]/50 backdrop-blur-xl hidden md:flex flex-col p-6">
        <div className="flex items-center gap-3 mb-10 px-2">
          <ShieldCheck size={28} className="text-[#0088cc]" />
          <span className="text-xl font-[900] tracking-tighter uppercase">Yewul</span>
        </div>

        <nav className="flex-1 space-y-2">
          <NavItem 
            icon={<LayoutDashboard size={20}/>} 
            label="Tableau de bord" 
            active={activeTab === 'dashboard'} 
            onClick={() => {setActiveTab('dashboard'); setShowForm(false);}} 
          />
          <NavItem 
            icon={<AlertTriangle size={20}/>} 
            label="Mes Signalements" 
            active={activeTab === 'signalements'} 
            onClick={() => {setActiveTab('signalements'); setShowForm(false);}} 
          />
          <NavItem 
            icon={<MessageSquare size={20}/>} 
            label="Assistance IA" 
            active={activeTab === 'chat'} 
            onClick={() => {setActiveTab('chat'); setShowForm(false); setIsChatOpen(false);}} 
          />
          <NavItem 
            icon={<BookOpen size={20}/>} 
            label="Ressources" 
            active={activeTab === 'ressources'} 
            onClick={() => {setActiveTab('ressources'); setShowForm(false);}} 
          />
        </nav>

        <div className="pt-6 border-t border-white/5 space-y-2">
          <NavItem icon={<Settings size={20}/>} label="Paramètres" />
          <button onClick={onLogout} className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-red-400 hover:bg-red-500/5 rounded-xl transition-all text-sm font-bold">
            <LogOut size={20} /> Déconnexion
          </button>
        </div>
      </aside>

      {/* 2. CONTENU PRINCIPAL */}
      <main className="flex-1 h-screen overflow-y-auto relative flex flex-col">
        
        <header className="sticky top-0 z-20 bg-[#020617]/80 backdrop-blur-md border-b border-white/5 p-6 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-black">{getHeaderTitle()}</h2>
            <p className="text-slate-400 text-xs">Expertise en cybersécurité au Sénégal</p>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2.5 bg-white/5 rounded-xl border border-white/5 text-slate-300 hover:bg-white/10 transition-all relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-blue-500 rounded-full border-2 border-[#020617]"></span>
            </button>
            <div className="w-10 h-10 rounded-xl bg-[#0088cc]/20 border border-[#0088cc]/30 flex items-center justify-center font-black text-[#0088cc] uppercase">
              {user.name.charAt(0)}
            </div>
          </div>
        </header>

        <div className="p-8 max-w-6xl mx-auto w-full flex-1">
          {activeTab === 'chat' ? (
            <AssistantIAFull userName={user.name} />
          ) : activeTab === 'signalements' ? (
            <MesSignalements />
            ) : activeTab === 'ressources' ? ( 
            <PortailRessources />
          ) : showForm ? (
            <SignalementForm 
              onBack={() => setShowForm(false)} 
              openChat={() => {
                setActiveTab('chat'); 
              }} 
            />
          ) : (
            /* DASHBOARD PAR DÉFAUT */
            <div className="space-y-8 animate-in fade-in duration-500">
              
              {/* --- INSERTION DU SYSTÈME DE NOTIFICATION ICI --- */}
              <NotificationSystem />

              <div className="bg-gradient-to-r from-[#0088cc]/20 to-transparent border border-[#0088cc]/20 p-6 rounded-[2rem] flex items-center justify-between group cursor-pointer">
                <div className="flex items-center gap-6">
                  <div className="bg-[#0088cc] p-4 rounded-2xl shadow-lg shadow-blue-500/20">
                    <AlertTriangle size={30} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">Un incident à signaler ?</h3>
                    <p className="text-slate-400 text-sm">Arnaque Wave, Harcèlement, Piratage... nos experts vous répondent sous 24h.</p>
                  </div>
                </div>
                <button 
                  onClick={() => setShowForm(true)} 
                  className="bg-white text-black px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest flex items-center gap-2 group-hover:gap-4 transition-all"
                >
                  Signaler maintenant <Plus size={18} />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard label="Signalements" value="02" sub="01 en cours" />
                <StatCard label="Score Sécurité" value="85%" sub="Très bon" />
                <StatCard label="Alertes Nationales" value="05" sub="Ce mois-ci" />
              </div>

              <div className="w-full">
                <div className="bg-white/[0.03] border border-white/5 p-8 rounded-[2.5rem]">
                  <div className="flex items-center justify-between mb-8">
                    <h4 className="text-xl font-bold italic underline decoration-[#0088cc] decoration-2 underline-offset-8">Dernières Alertes de sécurité au Sénégal</h4>
                    <span className="text-[10px] font-black uppercase text-slate-500 tracking-[0.2em]">Mise à jour en temps réel</span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <AlertItem type="Phishing" title="Faux SMS Orange Money" date="Il y a 2h" color="text-red-400" />
                    <AlertItem type="Arnaque" title="Recrutement frauduleux" date="Hier" color="text-orange-400" />
                    <AlertItem type="Info" title="Mise à jour WhatsApp Sécurité" date="04 Fév." color="text-blue-400" />
                    <AlertItem type="Cyber-Attaque" title="Tentative d'intrusion serveurs gouv" date="03 Fév." color="text-red-500" />
                    <AlertItem type="Prévention" title="Campagne sensibilisation SENUM" date="01 Fév." color="text-green-400" />
                    <AlertItem type="Arnaque" title="Faux profils Facebook Wave" date="30 Janv." color="text-orange-400" />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {activeTab !== 'chat' && (
          <LegalChatbot isOpen={isChatOpen} setIsOpen={setIsChatOpen} />
        )}
      </main>
    </div>
  );
};

const NavItem = ({ icon, label, active = false, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm font-bold ${
    active ? 'bg-[#0088cc] text-white shadow-lg shadow-blue-500/20' : 'text-slate-400 hover:text-white hover:bg-white/5'
  }`}>
    {icon} {label}
  </button>
);

const StatCard = ({ label, value, sub }) => (
  <div className="bg-white/[0.03] border border-white/5 p-6 rounded-[2rem]">
    <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">{label}</p>
    <p className="text-3xl font-black mb-1">{value}</p>
    <p className="text-blue-400 text-[10px] font-bold">{sub}</p>
  </div>
);

const AlertItem = ({ type, title, date, color }) => (
  <div className="flex items-center justify-between p-5 bg-white/5 rounded-2xl hover:bg-white/10 border border-white/5 transition-all cursor-pointer group">
    <div className="flex flex-col">
      <span className={`text-[9px] font-black uppercase tracking-tighter ${color} mb-1`}>{type}</span>
      <span className="text-sm font-bold text-slate-200 group-hover:text-white transition-colors">{title}</span>
    </div>
    <div className="flex items-center gap-3">
      <span className="text-[10px] text-slate-500 font-bold">{date}</span>
      <ArrowRight size={14} className="text-slate-600 group-hover:text-[#0088cc] transition-colors" />
    </div>
  </div>
);

export default DashboardCitoyen;