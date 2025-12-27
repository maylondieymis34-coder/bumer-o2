
import React, { useState } from 'react';
import { MOCK_PROFILES } from '../constants';
import { ChestItem } from '../types';

interface FeedProps {
  onConnect: (id: string) => void;
  onChest: (id: string) => void;
  chest: ChestItem[];
}

const Feed: React.FC<FeedProps> = ({ onConnect, onChest, chest }) => {
  const chestIds = chest.map(c => c.userId);
  const profiles = MOCK_PROFILES.filter(p => !chestIds.includes(p.id));
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextProfile = () => {
    if (currentIndex < profiles.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(0); // Loop back for demo
    }
  };

  if (profiles.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 text-center">
        <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4">
          <i className="fa-solid fa-user-slash text-slate-300 text-3xl"></i>
        </div>
        <h3 className="text-xl font-bold text-slate-800">Ninguém novo por aqui!</h3>
        <p className="text-slate-500 mt-2">Tente limpar seu Baú ou volte mais tarde.</p>
      </div>
    );
  }

  const current = profiles[currentIndex];

  return (
    <div className="p-4 h-full flex flex-col">
      <header className="flex justify-between items-center mb-6 px-2">
        <h1 className="text-2xl font-extrabold bumer-text-gradient">Descobrir</h1>
        <button className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center">
          <i className="fa-solid fa-sliders text-slate-600"></i>
        </button>
      </header>

      <div className="relative flex-1 rounded-3xl overflow-hidden shadow-2xl bg-slate-200">
        <img 
          src={current.photo} 
          alt={current.name} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none"></div>
        
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <h2 className="text-3xl font-bold">{current.name}</h2>
          <p className="mt-2 text-slate-200 font-medium">{current.bio}</p>
        </div>
      </div>

      <div className="flex justify-around items-center py-8">
        <button 
          onClick={() => {
            onChest(current.id);
            nextProfile();
          }}
          className="w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center text-slate-400 hover:text-indigo-600 transition-colors"
          title="Mandar para o Baú (5 dias)"
        >
          <i className="fa-solid fa-box-archive text-2xl"></i>
        </button>
        
        <button 
          onClick={() => {
            onConnect(current.id);
            nextProfile();
          }}
          className="w-20 h-20 bumer-gradient rounded-full shadow-xl flex items-center justify-center text-white text-3xl hover:scale-110 transition-transform"
        >
          <i className="fa-solid fa-bolt"></i>
        </button>

        <button 
          onClick={nextProfile}
          className="w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center text-slate-400 hover:text-red-500 transition-colors"
        >
          <i className="fa-solid fa-xmark text-2xl"></i>
        </button>
      </div>
    </div>
  );
};

export default Feed;
