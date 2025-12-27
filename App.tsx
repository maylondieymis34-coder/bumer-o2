
import React, { useState, useEffect } from 'react';
import { AppScreen, UserProfile, Connection, ChestItem } from './types';
import { storageService } from './services/storageService';
import SplashScreen from './components/SplashScreen';
import RegisterForm from './components/RegisterForm';
import Feed from './components/Feed';
import ConnectionsList from './components/ConnectionsList';
import ChatWindow from './components/ChatWindow';
import ChestView from './components/ChestView';
import ProfileView from './components/ProfileView';
import Navigation from './components/Navigation';

const App: React.FC = () => {
  const [screen, setScreen] = useState<AppScreen>(AppScreen.SPLASH);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [connections, setConnections] = useState<Connection[]>([]);
  const [chest, setChest] = useState<ChestItem[]>([]);

  useEffect(() => {
    // Initial Load
    const timer = setTimeout(() => {
      const savedUser = storageService.getUser();
      if (savedUser) {
        setUser(savedUser);
        setScreen(AppScreen.FEED);
      } else {
        setScreen(AppScreen.REGISTER);
      }
    }, 2500);

    const savedConns = storageService.getConnections();
    const savedChest = storageService.getChest();
    setConnections(savedConns);
    setChest(savedChest);

    return () => clearTimeout(timer);
  }, []);

  const handleRegister = (newUser: UserProfile) => {
    storageService.setUser(newUser);
    setUser(newUser);
    setScreen(AppScreen.FEED);
  };

  const handleConnect = (profileId: string) => {
    const exists = connections.find(c => c.userId === profileId);
    if (!exists) {
      const newConn: Connection = {
        userId: profileId,
        timestamp: Date.now()
      };
      const updated = [...connections, newConn];
      setConnections(updated);
      storageService.setConnections(updated);
    }
    setScreen(AppScreen.CONNECTIONS);
  };

  const handleChest = (profileId: string) => {
    const blockUntil = Date.now() + 5 * 24 * 60 * 60 * 1000; // 5 days
    const newItem: ChestItem = { userId: profileId, until: blockUntil };
    const updated = [...chest.filter(c => c.userId !== profileId), newItem];
    setChest(updated);
    storageService.setChest(updated);
    
    // Remove from connections if there
    const updatedConns = connections.filter(c => c.userId !== profileId);
    setConnections(updatedConns);
    storageService.setConnections(updatedConns);
    
    setScreen(AppScreen.FEED);
  };

  const openChat = (userId: string) => {
    setActiveChatId(userId);
    setScreen(AppScreen.CHAT);
  };

  const renderScreen = () => {
    switch (screen) {
      case AppScreen.SPLASH:
        return <SplashScreen />;
      case AppScreen.REGISTER:
        return <RegisterForm onRegister={handleRegister} />;
      case AppScreen.FEED:
        return <Feed onConnect={handleConnect} onChest={handleChest} chest={chest} />;
      case AppScreen.CONNECTIONS:
        return <ConnectionsList connections={connections} onChat={openChat} />;
      case AppScreen.CHAT:
        return activeChatId ? (
          <ChatWindow 
            recipientId={activeChatId} 
            onBack={() => setScreen(AppScreen.CONNECTIONS)} 
            onChest={handleChest}
          />
        ) : null;
      case AppScreen.CHEST:
        return <ChestView chest={chest} setChest={setChest} />;
      case AppScreen.PROFILE:
        return user ? <ProfileView user={user} onLogout={() => {
          localStorage.clear();
          window.location.reload();
        }} /> : null;
      default:
        return <Feed onConnect={handleConnect} onChest={handleChest} chest={chest} />;
    }
  };

  const showNav = screen !== AppScreen.SPLASH && screen !== AppScreen.REGISTER && screen !== AppScreen.CHAT;

  return (
    <div className="max-w-md mx-auto min-h-screen flex flex-col relative bg-white shadow-xl overflow-hidden">
      <div className="flex-1 overflow-y-auto pb-20">
        {renderScreen()}
      </div>
      {showNav && (
        <Navigation 
          currentScreen={screen} 
          setScreen={setScreen} 
          hasUnread={false} 
        />
      )}
    </div>
  );
};

export default App;
