import React, { useState } from 'react';
/* Ajout de Building2 et Globe dans les imports ci-dessous */
import { Shield, Eye, EyeOff, ArrowLeft, Mail, Lock, User, Building2, Globe } from 'lucide-react';

const Auth = ({ profile, onLogin, onBack }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="h-screen w-full relative overflow-hidden bg-[#020617] text-white flex items-center justify-center font-sans">
      
      {/* MÊME IMAGE DE FOND QUE LA GATEWAY POUR LA CONTINUITÉ */}
      <div 
        className="absolute inset-0 z-0 bg-center bg-no-repeat bg-cover opacity-30 scale-105"
        style={{ backgroundImage: "url('/hero-bg.jpg')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#354386] via-[#020617]/60 to-[#16266b]"></div>
      </div>

      <div className="z-10 w-full max-w-6xl h-[85vh] flex flex-col lg:flex-row px-6">
        
        {/* CÔTÉ GAUCHE : TEXTE (Visible uniquement sur desktop) */}
        <div className="hidden lg:flex flex-1 flex-col justify-between p-12">
          <div className="flex items-center gap-3">
            <div className="bg-[#0088cc] p-2 rounded-xl shadow-lg shadow-blue-500/20">
              <Shield size={24} className="text-white" />
            </div>
            <span className="text-2xl font-[900] tracking-tighter uppercase">Yewul</span>
          </div>

          <div>
            <h2 className="text-5xl font-[900] leading-tight mb-6">
              Vos  
               <br />
              <span className="text-[#0088cc]">droits numériques</span> sont importants
            </h2>
            <p className="text-slate-400 text-lg max-w-md font-medium">
              Accédez à vos dossiers, suivez vos signalements et consultez nos experts juridiques en toute confidentialité.
            </p>
          </div>

            <div className="text-[8px] font-black  tracking-widest"></div>
            <div className="text-[8px] font-black  tracking-widest"></div>
            <p className="text-slate-400 text-xs max-w-md font-small">
              La connexion est requise pour le suivi juridique de votre dossier.<br />L'anonymat est garanti lors des signalements.</p>
            
          
        </div>

        {/* CÔTÉ DROIT : FORMULAIRE (Glassmorphism) */}
        <div className="flex-1 flex items-center justify-center relative flex-col">
          <div className="w-full max-w-md bg-white/[0.03] backdrop-blur-2xl border border-white/10 p-10 rounded-[2.5rem] shadow-2xl relative">
            
            {/* Bouton Retour */}
            <button 
              onClick={onBack}
              className="absolute -top-12 left-0 flex items-center gap-2 text-slate-400 hover:text-[#0088cc] transition-colors text-[10px] font-black uppercase tracking-widest"
            >
              <ArrowLeft size={14} /> Retour à la sélection
            </button>

            <div className="mb-8">
            <span className="text-[#0088cc] text-[10px] font-black uppercase tracking-widest px-3 py-1 bg-blue-500/10 rounded-full inline-block mb-4">
                Espace {profile === 'citoyen' ? 'Particulier' : 'Entreprise'}
            </span>
            
            <h3 className="text-3xl font-black tracking-tight mb-2">
                {isLogin ? 'Connexion' : 'Inscription'}
            </h3>

            {/* CONDITION ICI : Le texte change selon l'état isLogin */}
            <p className="text-slate-400 text-xs max-w-md font-medium">
                {isLogin 
                ? "Connectez-vous pour accéder à votre espace sécurisé." 
                : "Créez votre compte pour commencer à utiliser Yewul."
                }
            </p>
            </div>

            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onLogin({ name: 'User' }); }}>
              
              {/* CHAMP DYNAMIQUE : NOM COMPLET OU NOM ENTREPRISE */}
              {!isLogin && (
                <div className="space-y-2">
                  <div className="relative">
                    {/* L'icône change aussi selon le profil */}
                    {profile === 'pme' ? (
                      <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                    ) : (
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                    )}
                    
                    <input 
                      type="text" 
                      /* LOGIQUE ICI : On change le placeholder selon le profil */
                      placeholder={profile === 'pme' ? "Nom de l'entreprise" : "Nom complet"} 
                      className="w-full bg-white/5 border border-white/10 p-4 pl-12 rounded-2xl outline-none focus:border-[#0088cc] transition-all text-sm"
                      required
                    />
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                  <input 
                    type="email" 
                    placeholder="Adresse email" 
                    className="w-full bg-white/5 border border-white/10 p-4 pl-12 rounded-2xl outline-none focus:border-[#0088cc] transition-all text-sm"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                  <input 
                    type={showPassword ? "text" : "password"} 
                    placeholder="Mot de passe" 
                    className="w-full bg-white/5 border border-white/10 p-4 pl-12 pr-12 rounded-2xl outline-none focus:border-[#0088cc] transition-all text-sm"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button className="w-full bg-[#0088cc] hover:bg-[#0077b6] text-white py-4 rounded-2xl font-[900] uppercase tracking-widest text-xs transition-all shadow-lg shadow-blue-500/20 mt-4">
                {isLogin ? 'Se connecter' : "Créer mon compte"}
              </button>
            </form>

            <p className="text-center mt-8 text-slate-500 text-xs font-medium">
              {isLogin ? "Vous n'avez pas de compte ?" : "Déjà inscrit ?"}
              <button 
                onClick={() => setIsLogin(!isLogin)}
                className="ml-2 text-[#0088cc] font-black uppercase hover:underline"
              >
                {isLogin ? "S'inscrire" : "Se connecter"}
              </button>
            </p>
          </div>

    

        </div>
      </div>
    </div>
  );
};

export default Auth;