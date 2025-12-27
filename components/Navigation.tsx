
import React from 'react';
import { AppScreen } from '../types';

interface NavigationProps {
  currentScreen: AppScreen;
  setScreen: (screen: AppScreen) => void;
  hasUnread: boolean;
}

const Navigation: React.FC<NavigationProps> = ({ currentScreen, setScreen, hasUnread }) => {
  const NavItem = ({ screen, icon, label }: { screen: AppScreen, icon: string, label: string }) => {
    const isActive = currentScreen === screen;
    return (
      <button 
        onClick={() => setScreen(screen)}
        className="flex flex-col items-center justify-center flex-1 py-3 transition-colors"
      >
        <div className="relative">
          <i className={`fa-solid ${icon} text-2xl ${isActive ? 'bumer-text-gradient' : 'text-slate-300'}`}></i>
          {screen === AppScreen.CONNECTIONS && hasUnread && (
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 border-2 border-white rounded-full"></div>
          )}
        </div>
        <span className={`text-[10px] font-bold mt-1 uppercase tracking-tight ${isActive ? 'text-slate-800' : 'text-slate-400'}`}>
          {label}
        </span>
      </button>
    );
  };

  return (
    <nav className="absolute bottom-0 left-0 right-0 bg-white border-t border-slate-100 flex justify-around items-center px-4 z-20 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
      <NavItem screen={AppScreen.FEED} icon="fa-compass" label="Descobrir" />
      <NavItem screen={AppScreen.CONNECTIONS} icon="fa-message" label="Chats" />
      <NavItem screen={AppScreen.CHEST} icon="fa-box-archive" label="Baú" />
      <NavItem screen={AppScreen.PROFILE} icon="fa-user" label="Perfil" />
    </nav>
  );
};

export default Navigation;
