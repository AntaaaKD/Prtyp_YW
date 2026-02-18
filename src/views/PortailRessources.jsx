import React, { useState } from 'react';
import { ShieldAlert, ChevronRight, Search, Info, CheckCircle, AlertTriangle, BookOpen } from 'lucide-react';

const PortailRessources = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const cybermenaces = [
    {
      title: "Phishing (Hameçonnage)",
      tag: "Le plus fréquent",
      description: "Technique consistant à vous tromper pour vous voler des informations confidentielles (mots de passe, numéros de carte bancaire).",
      signes: ["Emails urgents", "Fautes d'orthographe", "Liens suspects (ex: orange-money-secure.com)"],
      reflexes: ["Ne jamais cliquer sur le lien", "Vérifier l'expéditeur", "Activer la double authentification"],
      color: "border-blue-500",
      icon: <ShieldAlert className="text-blue-500" />
    },
    {
      title: "Ransomware (Rançongiciel)",
      tag: "Critique",
      description: "Un logiciel malveillant qui bloque l'accès à vos fichiers et demande une rançon pour les libérer.",
      signes: ["Fichiers impossibles à ouvrir", "Message de menace sur l'écran", "Ordinateur très lent"],
      reflexes: ["Ne pas payer la rançon", "Déconnecter internet", "Restaurer une sauvegarde externe"],
      color: "border-red-500",
      icon: <AlertTriangle className="text-red-500" />
    },
    {
      title: "Piratage WhatsApp",
      tag: "Sénégal",
      description: "Usurpation de votre compte via le code de vérification pour demander de l'argent à vos proches.",
      signes: ["Déconnexion soudaine de l'app", "Demande de code reçue par SMS", "Amis qui reçoivent des messages bizarres"],
      reflexes: ["Ne jamais partager son code SMS", "Activer la vérification en deux étapes", "Prévenir ses contacts immédiatement"],
      color: "border-green-500",
      icon: <CheckCircle className="text-green-500" />
    },    
    {
      title: "Arnaque aux Gains (Loterie)",
      tag: "Social",
      description: "Appels ou SMS vous annonçant que vous avez gagné un prix (Orange Money, Wave, etc.) et demandant des frais pour 'débloquer' le gain.",
      signes: ["Numéro inconnu", "Promesse d'argent facile", "Urgence de verser des frais de dossier"],
      reflexes: ["Raccrocher immédiatement", "Ne jamais envoyer d'argent pour un gain", "Signaler le numéro"],
      color: "border-yellow-500",
      icon: <Info className="text-yellow-500" />
    },
    {
      title: "Usurpation d'Identité",
      tag: "Critique",
      description: "Utilisation de vos photos et de votre nom pour créer de faux profils et nuire à votre réputation ou escroquer autrui.",
      signes: ["Comptes clones sur Facebook/Insta", "Amis qui reçoivent de nouvelles demandes", "Activités bizarres en votre nom"],
      reflexes: ["Signaler le compte à la plateforme", "Publier un message de prévention", "Porter plainte à la DSC"],
      color: "border-purple-500",
      icon: <ShieldAlert className="text-purple-500" />
    },
    {
      title: "Piratage Bancaire",
      tag: "Financier",
      description: "Accès non autorisé à vos applications bancaires ou portefeuilles numériques pour effectuer des transferts.",
      signes: ["Transactions inconnues", "SMS de validation non sollicités", "Accès bloqué à l'application bancaire"],
      reflexes: ["Faire opposition immédiatement", "Changer tous ses mots de passe", "Contacter sa banque"],
      color: "border-red-600",
      icon: <AlertTriangle className="text-red-600" />
    },
  
  ];

  const filteredMenaces = cybermenaces.filter(m => 
    m.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="animate-in fade-in duration-700 space-y-8">
      {/* HEADER ÉDUCATIF */}
      <div className="bg-gradient-to-br from-[#0088cc]/10 to-transparent p-10 rounded-[3rem] border border-[#0088cc]/10">
        <h3 className="text-3xl font-black mb-4 uppercase tracking-tighter">Portail de Prévention</h3>
        <p className="text-slate-400 max-w-2xl leading-relaxed">
          Comprendre les menaces est la première étape pour s'en protéger. Découvrez notre base de connaissances sur les cyberattaques au Sénégal.
        </p>
      </div>

      {/* BARRE DE RECHERCHE */}
      <div className="relative max-w-md">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
        <input 
          type="text"
          placeholder="Rechercher une menace..."
          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm focus:border-[#0088cc] outline-none transition-all"
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* GRILLE DES MENACES */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMenaces.map((menace, idx) => (
          <div key={idx} className={`bg-[#0f172a]/50 border-t-4 ${menace.color} p-8 rounded-[2.5rem] hover:translate-y-[-5px] transition-all duration-300 flex flex-col justify-between group`}>
            <div>
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-white/5 rounded-2xl">
                  {menace.icon}
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 bg-white/5 px-3 py-1 rounded-full">
                  {menace.tag}
                </span>
              </div>
              
              <h4 className="text-xl font-bold mb-3 group-hover:text-[#0088cc] transition-colors">{menace.title}</h4>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">{menace.description}</p>

              <div className="space-y-4">
                <div>
                  <p className="text-[10px] font-black uppercase text-orange-400 mb-2 flex items-center gap-2">
                    <Info size={12}/> Signes d'alerte
                  </p>
                  <ul className="text-xs text-slate-500 space-y-1">
                    {menace.signes.map((s, i) => <li key={i}>• {s}</li>)}
                  </ul>
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase text-green-400 mb-2 flex items-center gap-2">
                    <CheckCircle size={12}/> Bons réflexes
                  </p>
                  <ul className="text-xs text-slate-500 space-y-1">
                    {menace.reflexes.map((r, i) => <li key={i}>• {r}</li>)}
                  </ul>
                </div>
              </div>
            </div>

            <button className="mt-8 flex items-center gap-2 text-white font-bold text-xs uppercase tracking-widest group-hover:gap-4 transition-all">
              Lire le guide complet <ChevronRight size={16} className="text-[#0088cc]" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PortailRessources;