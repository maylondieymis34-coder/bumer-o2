
import React from 'react';
import { ChestItem } from '../types';
import { MOCK_PROFILES } from '../constants';
import { storageService } from '../services/storageService';

interface ChestViewProps {
  chest: ChestItem[];
  setChest: (items: ChestItem[]) => void;
}

const ChestView: React.FC<ChestViewProps> = ({ chest, setChest }) => {
  const removeItem = (id: string) => {
    const updated = chest.filter(c => c.userId !== id);
    setChest(updated);
    storageService.setChest(updated);
  };

  const getTimeRemaining = (until: number) => {
    const diff = until - Date.now();
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    return days > 1 ? `${days} dias` : `1 dia`;
  };

  return (
    <div className="p-4">
      <header className="mb-6 px-2">
        <h1 className="text-2xl font-extrabold bumer-text-gradient">O Baú</h1>
        <p className="text-slate-500 text-sm mt-1">Pessoas silenciadas temporariamente.</p>
      </header>

      {chest.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center px-8 opacity-40">
          <i className="fa-solid fa-box-open text-6xl mb-4 text-slate-300"></i>
          <p className="font-medium text-slate-500">Seu baú está vazio.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {chest.map(item => {
            const profile = MOCK_PROFILES.find(p => p.id === item.userId);
            if (!profile) return null;
            return (
              <div key={item.userId} className="relative bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100">
                <img src={profile.photo} className="w-full h-40 object-cover grayscale" alt="" />
                <div className="p-3">
                  <h3 className="font-bold text-slate-800 text-sm">{profile.name}</h3>
                  <div className="flex items-center mt-1 text-slate-400">
                    <i className="fa-regular fa-clock text-xs mr-1"></i>
                    <span className="text-[10px] font-bold">{getTimeRemaining(item.until)}</span>
                  </div>
                  <button 
                    onClick={() => removeItem(item.userId)}
                    className="mt-3 w-full py-2 text-[10px] font-extrabold uppercase tracking-wider text-orange-500 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors"
                  >
                    Libertar agora
                  </button>
                </div>
                <div className="absolute top-2 right-2 bg-slate-900/60 text-white p-1.5 rounded-full">
                  <i className="fa-solid fa-lock text-[10px]"></i>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="mt-8 p-4 bg-blue-50 rounded-2xl border border-blue-100">
        <div className="flex space-x-3">
          <i className="fa-solid fa-circle-info text-blue-500 mt-1"></i>
          <div>
            <h4 className="text-blue-800 font-bold text-sm">Como funciona o Baú?</h4>
            <p className="text-blue-700 text-xs mt-1 leading-relaxed">
              Pessoas que você coloca aqui ficam invisíveis no seu feed e mensagens por 5 dias. 
              Isso ajuda você a focar em novas conexões ou dar um tempo!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChestView;
