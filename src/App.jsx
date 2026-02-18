import React, { useState } from 'react';
import Gateway from './views/Gateway';
import Auth from './views/Auth';
import DashboardCitoyen from './views/DashboardCitoyen';
import DashboardEntreprise from './views/DashboardEntreprise'; 

const App = () => {
  const [currentScreen, setCurrentScreen] = useState('gateway');
  const [selectedProfile, setSelectedProfile] = useState(null);

  const handleSelectProfile = (profile) => {
    console.log("Profil sélectionné:", profile); // Pour déboguer
    setSelectedProfile(profile);
    setCurrentScreen('auth');
  };

  const handleLogin = () => {
    setCurrentScreen('dashboard');
  };

  const handleBack = () => {
    setCurrentScreen('gateway');
    setSelectedProfile(null);
  };

  const handleLogout = () => {
    setCurrentScreen('gateway');
    setSelectedProfile(null);
  };

  return (
    <div className="min-h-screen bg-[#020617]">
      
      {currentScreen === 'gateway' && (
        <Gateway onSelect={handleSelectProfile} />
      )}

      {currentScreen === 'auth' && (
        <Auth 
          profile={selectedProfile} 
          onLogin={handleLogin} 
          onBack={handleBack} 
        />
      )}

      {currentScreen === 'dashboard' && (
        <div className="w-full h-full">
          {selectedProfile === 'pme' ? (
            <DashboardEntreprise 
              user={{ name: "Sénégal Business Pro" }} 
              onLogout={handleLogout} 
            />
          ) : (
            <DashboardCitoyen 
              user={{ name: "Anta" }} 
              onLogout={handleLogout} 
            />
          )}
        </div>
      )}
    </div>
  );
};

export default App;