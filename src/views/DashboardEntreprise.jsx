import React, { useState, useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { 
  LayoutDashboard, ShieldCheck, Bell, LogOut, Settings, 
  Map as MapIcon, AlertCircle, FileSearch, Maximize2, 
  ChevronRight, ArrowRight, Shield, AlertTriangle, Activity, Mic
} from 'lucide-react';

const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <OverviewContent senegalRegions={senegalRegions} mapRef={mapRef} />;
      case 'audits':
        return <ResourcesContent />; // Tes anciens codes "Ressources"
      case 'alertes':
        return <ReportingContent />; // Ton ancien code "Signalement"
      default:
        return <OverviewContent />;
    }
  };
  

const DashboardEntreprise = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showChat, setShowChat] = useState(false); // Pour le Chatbot
  
  // --- LOGIQUE CARTE SÉNÉGAL ---
  const mapRef = useRef(null);
  const mapInstance = useRef(null);

  const senegalRegions = [
    { name: "Dakar", lat: 14.7167, lng: -17.4677, incidents: 845, severity: "high" },
    { name: "Thiès", lat: 14.7886, lng: -16.9260, incidents: 234, severity: "medium" },
    { name: "Saint-Louis", lat: 16.0326, lng: -16.4818, incidents: 156, severity: "low" },
    { name: "Kaolack", lat: 14.1652, lng: -16.0726, incidents: 98, severity: "medium" },
    { name: "Ziguinchor", lat: 12.5833, lng: -16.2719, incidents: 67, severity: "low" },
    { name: "Diourbel", lat: 14.6513, lng: -16.2314, incidents: 89, severity: "low" },
    { name: "Fatick", lat: 14.3390, lng: -16.4041, incidents: 45, severity: "low" },
  ];

  useEffect(() => {
    if (activeTab === 'dashboard' && mapRef.current && !mapInstance.current) {
      mapInstance.current = L.map(mapRef.current, {
        zoomControl: false,
        attributionControl: false
      }).setView([14.4974, -14.4524], 7);

      // MODIFICATION ICI : Style "Voyager" pour un contraste optimal dans le mode sombre
      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png').addTo(mapInstance.current);

      senegalRegions.forEach(region => {
        const color = region.severity === "high" ? "#ef4444" : region.severity === "medium" ? "#f59e0b" : "#10b981";
        L.circle([region.lat, region.lng], {
          color: color,
          fillColor: color,
          fillOpacity: 0.5,
          weight: 2,
          radius: region.incidents * 50 
        }).addTo(mapInstance.current).bindPopup(`<b>${region.name}</b>: ${region.incidents} incidents`);
      });
    }

    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, [activeTab]);

  return (
    <div className="min-h-screen w-full bg-[#020617] text-white flex font-sans overflow-hidden">
      
      {/* SIDEBAR */}
      <aside className="w-64 border-r border-white/5 bg-[#020617]/50 backdrop-blur-xl hidden md:flex flex-col p-6">
        <div className="flex items-center gap-3 mb-10 px-2">
          <ShieldCheck size={28} className="text-[#6ac4f1]" />
          <span className="text-xl font-[900] tracking-tighter uppercase">Yewul <span className="text-[10px] bg-[#6ac4f1] px-1.5 py-0.5 rounded ml-1 text-black">PRO</span></span>
        </div>

        <nav className="flex-1 space-y-2">
          <NavItem icon={<LayoutDashboard size={20}/>} label="Vue d'ensemble" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
          <NavItem icon={<FileSearch size={20}/>} label="Audits & Sécurité" active={activeTab === 'audits'} onClick={() => setActiveTab('audits')} />
          <NavItem icon={<AlertCircle size={20}/>} label="Alerte Sectorielle" active={activeTab === 'alertes'} onClick={() => setActiveTab('alertes')} />
        </nav>

        <div className="pt-6 border-t border-white/5">
          <button onClick={onLogout} className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-red-400 hover:bg-red-500/5 rounded-xl transition-all text-sm font-bold">
            <LogOut size={20} /> Déconnexion
          </button>
        </div>
      </aside>

      {/* CONTENU PRINCIPAL */}
      <main className="flex-1 h-screen overflow-y-auto flex flex-col">
        <header className="sticky top-0 z-[1001] bg-[#020617]/80 backdrop-blur-md border-b border-white/5 p-6 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-black uppercase tracking-tight">Dashboard <span className="text-[#6ac4f1]">Entreprise</span></h2>
            <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em]">Infrastructures Critiques — Sénégal</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-xs font-black">{user?.name || "SONATEL"}</p>
              <p className="text-[9px] text-green-500 font-bold uppercase tracking-widest">Connecté</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-[#6ac4f1]/10 border border-[#6ac4f1]/20 flex items-center justify-center font-black text-[#6ac4f1]">
              S
            </div>
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto w-full">
          {activeTab === 'dashboard' ? (
            <div className="space-y-8 animate-in fade-in duration-500">
              
              <div className="flex flex-col lg:flex-row gap-8 items-stretch">
                
                {/* LA CARTE DU SÉNÉGAL */}
                <div className="w-full lg:w-2/3 bg-white/[0.02] rounded-[2.5rem] border border-white/10 relative overflow-hidden min-h-[550px] shadow-2xl">
                  <div className="absolute top-6 left-6 z-[1000] flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 backdrop-blur-md border border-red-500/20 text-red-500 text-[10px] font-black uppercase tracking-widest">
                    <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                    Menaces en direct
                  </div>
                  
                  {/* Div Leaflet avec une légère désaturation pour le look pro */}
                  <div ref={mapRef} className="absolute inset-0 z-0 h-full w-full grayscale-[0.2]" />

                  <div className="absolute bottom-6 left-6 z-[1000] bg-black/80 backdrop-blur-xl px-6 py-3 rounded-2xl border border-white/10 flex gap-6 shadow-2xl">
                    <LegendItem color="bg-red-500" label="Critique" />
                    <LegendItem color="bg-orange-500" label="Moyen" />
                    <LegendItem color="bg-green-500" label="Faible" />
                  </div>
                </div>

                {/* ANALYTIQUES DROITE */}
                <div className="w-full lg:w-1/3 space-y-6">
                  <div className="bg-gradient-to-br from-white/[0.05] to-transparent p-8 rounded-[2.5rem] border border-white/10">
                    <div className="flex items-start justify-between mb-6">
                       <div className="p-3 bg-red-500/10 rounded-2xl text-red-500 border border-red-500/20"><AlertTriangle size={24}/></div>
                       <div className="w-10 h-10 bg-[#6ac4f1] rounded-xl flex items-center justify-center text-black font-black"><Shield size={18}/></div>
                    </div>
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Incidents Pays</p>
                    <h4 className="text-5xl font-black text-white mt-2 tracking-tighter">1,747</h4>
                    <p className="text-red-500 text-[10px] font-black mt-3 uppercase flex items-center gap-2">
                       <Activity size={14}/> +12.4% Ce mois-ci
                    </p>
                  </div>

                  <div className="bg-white/[0.03] rounded-[2.5rem] border border-white/10 overflow-hidden">
                    <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/5 uppercase text-[10px] font-black text-slate-400 tracking-widest">
                      Régions à risque <ChevronRight size={14} />
                    </div>
                    <div className="p-4 space-y-1">
                      {senegalRegions.slice(0, 5).map((region, i) => (
                        <div key={i} className="flex items-center justify-between p-4 hover:bg-white/5 rounded-2xl transition-all group">
                          <div className="flex items-center gap-3">
                            <div className={`w-2 h-2 rounded-full ${region.severity === 'high' ? 'bg-red-500 shadow-[0_0_8px_red]' : 'bg-orange-400'}`}></div>
                            <span className="font-bold text-slate-300 text-sm group-hover:text-white">{region.name}</span>
                          </div>
                          <span className="font-black text-white text-sm bg-white/5 px-3 py-1 rounded-lg">{region.incidents}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* SECTION ACTION BAS DE PAGE */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 <div className="p-8 bg-white/[0.02] border border-white/10 rounded-[2.5rem] flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl font-black mb-2 uppercase tracking-tight">Audit de sécurité</h3>
                      <p className="text-slate-400 text-sm leading-relaxed mb-6">Demandez une intervention technique pour analyser vos serveurs et réseaux locaux.</p>
                    </div>
                    <button className="w-full py-4 bg-[#6ac4f1] text-black font-black uppercase text-[10px] tracking-widest rounded-2xl hover:scale-[1.02] transition-transform">
                       Lancer un audit pentest
                    </button>
                 </div>

                 <div className="p-8 bg-[#6ac4f1]/5 border border-[#6ac4f1]/20 rounded-[2.5rem] flex flex-col justify-between border-dashed">
                    <div>
                      <h3 className="text-xl font-black mb-2 uppercase tracking-tight text-[#6ac4f1]">Urgence Cyber</h3>
                      <p className="text-slate-400 text-sm leading-relaxed mb-6">Un incident majeur en cours ? Utilisez le rapport vocal pour une réponse rapide.</p>
                    </div>
                    <button className="flex items-center justify-center gap-3 w-full py-4 bg-white/5 border border-white/10 text-white font-black uppercase text-[10px] tracking-widest rounded-2xl hover:bg-red-500/20 hover:border-red-500 transition-all">
                       <Mic size={16} className="text-[#6ac4f1]"/> Signalement vocal direct
                    </button>
                 </div>
              </div>

            </div>
          ) : (
            <div className="h-96 flex flex-col items-center justify-center border-2 border-dashed border-white/5 rounded-[3rem]">
               <Activity size={40} className="text-slate-800 animate-pulse mb-4" />
               <p className="text-slate-600 font-black uppercase text-[10px] tracking-widest">Contenu {activeTab} en cours de chargement...</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

const NavItem = ({ icon, label, active, onClick }) => (
  <button onClick={onClick} className={`w-full flex items-center gap-3 px-4 py-4 rounded-2xl transition-all text-sm font-bold ${active ? 'bg-[#6ac4f1] text-black shadow-lg shadow-[#6ac4f1]/20' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}>
    {icon} {label}
  </button>
);

const LegendItem = ({ color, label }) => (
  <div className="flex items-center gap-2">
    <div className={`w-2.5 h-2.5 ${color} rounded-full shadow-[0_0_5px_rgba(0,0,0,0.3)]`}></div>
    <span className="text-[9px] font-black uppercase text-slate-500 tracking-tighter">{label}</span>
  </div>
);

export default DashboardEntreprise; 