import React from 'react';
import { Shield, Users, Building2, Lock, Globe, EyeOff, ArrowRight } from 'lucide-react';

const Gateway = ({ onSelect }) => {
  return (
    /* Changement : min-h-screen au lieu de h-screen + overflow-y-auto pour permettre le scroll si l'écran est trop petit */
    <div className="min-h-screen w-full relative overflow-x-hidden overflow-y-auto bg-[#020617] text-white flex flex-col items-center justify-between py-8 px-6 font-sans">
      
      {/* IMAGE DE FOND : Changée en 'fixed' pour qu'elle reste en place même si on scrolle */}
      <div 
        className="fixed inset-0 z-0 bg-center bg-no-repeat bg-cover opacity-40 scale-105"
        style={{ backgroundImage: "url('/hero-bg.jpg')" }}
      >
        {/* Overlay pour l'effet Bleu de Nuit profond (Ton dégradé conservé) */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#354386] via-[#020617]/40 to-[#16266b]"></div>
      </div>

      {/* 1. TOP BADGE (Z-10 pour être au-dessus du fond) */}
      <div className="z-10 flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-950/30 backdrop-blur-md mb-6">
        <Shield size={12} className="text-blue-400" />
        <span className="text-[10px] font-black tracking-[0.20em] text-blue-300 uppercase">
          Plateforme Nationale de Cybersécurité
        </span>
      </div>

      {/* 2. TITRE (Ajout de marges flexibles 'my-auto' pour centrer sans écraser) */}
      <div className="z-10 text-center my-auto px-4">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-[900] tracking-tight mb-4 leading-tight">
          Bienvenue sur <span className="text-[#0088cc]">Yewul</span>
        </h1>
        <p className="text-slate-400 text-sm md:text-base font-medium max-w-lg mx-auto opacity-90">
          Protégez-vous contre les cybermenaces. Signalez, apprenez et agissez 
          avec l'aide d'experts juridiques et techniques.
        </p>
      </div>

      {/* 3. CARTES (Grille responsive : 1 colonne sur petit mobile, 2 colonnes sur tablette+) */}
      <div className="z-10 grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl px-4 mt-8 mb-12">
        
        {/* CARTE PARTICULIER */}
        <div 
          onClick={() => onSelect('citoyen')}
          className="group relative bg-white/[0.03] backdrop-blur-xl border border-white/5 p-8 rounded-[2rem] flex flex-col items-start hover:bg-white/[0.07] transition-all cursor-pointer border-t-blue-500/20"
        >
          <div className="bg-blue-500/10 p-3 rounded-xl text-[#0088cc] mb-6 group-hover:scale-110 transition-transform">
            <Users size={24} />
          </div>
          <span className="text-[9px] font-black uppercase tracking-widest text-[#0088cc] mb-2">Profil Citoyen</span>
          <h2 className="text-xl font-bold mb-3 tracking-tight">Particulier</h2>
          <p className="text-slate-400 text-xs leading-relaxed mb-6 opacity-80">
            Je suis un particulier victime d'arnaque, de harcèlement en ligne, 
            ou de toute forme de cybercriminalité.
          </p>
          <div className="flex items-center gap-2 text-[#0088cc] font-black text-[10px] tracking-widest group-hover:gap-4 transition-all">
            Accéder aux services <ArrowRight size={14} />
          </div>
        </div>

        {/* CARTE ENTREPRISE */}
        <div 
          onClick={() => onSelect('pme')}
          className="group relative bg-white/[0.03] backdrop-blur-xl border border-white/5 p-8 rounded-[2rem] flex flex-col items-start hover:bg-white/[0.07] transition-all cursor-pointer border-t-blue-500/20"
        >
          <div className="bg-blue-500/10 p-3 rounded-xl text-[#0088cc] mb-6 group-hover:scale-110 transition-transform">
            <Building2 size={24} />
          </div>
          <span className="text-[9px] font-black tracking-widest uppercase text-[#0088cc] mb-2">Profil PME</span>
          <h2 className="text-xl font-bold mb-3 tracking-tight">Entreprise</h2>
          <p className="text-slate-400 text-xs leading-relaxed mb-6 opacity-80">
            Je représente une entreprise victime de ransomware, fraude, 
            ou d'une cyberattaque ciblée.
          </p>
          <div className="flex items-center gap-2 text-[#0088cc] font-black text-[10px] tracking-widest group-hover:gap-4 transition-all">
            Accéder au dashboard <ArrowRight size={14} />
          </div>
        </div>

      </div>

      {/* 4. FOOTER (Plus d'espace en bas pour éviter d'être collé) */}
      <div className="z-10 flex flex-wrap justify-center gap-6 md:gap-8 opacity-30 pb-4">
        <div className="flex items-center gap-1.5 text-[9px] font-black tracking-widest">
          <Lock size={10} /> Données chiffrées
        </div>
        <div className="flex items-center gap-1.5 text-[9px] font-black tracking-widest">
          <Globe size={10} /> Conforme CDP Sénégal
        </div>
        <div className="flex items-center gap-1.5 text-[9px] font-black tracking-widest">
          <EyeOff size={10} /> Anonymat garanti
        </div>
      </div>

    </div>
  );
};

export default Gateway;