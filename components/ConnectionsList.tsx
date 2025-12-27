
import React from 'react';
import { Connection } from '../types';
import { MOCK_PROFILES } from '../constants';

interface ConnectionsListProps {
  connections: Connection[];
  onChat: (id: string) => void;
}

const ConnectionsList: React.FC<ConnectionsListProps> = ({ connections, onChat }) => {
  return (
    <div className="p-4">
      <header className="mb-6 px-2">
        <h1 className="text-2xl font-extrabold bumer-text-gradient">Mensagens</h1>
      </header>

      {connections.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center px-8">
          <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
            <i className="fa-solid fa-comments text-slate-200 text-3xl"></i>
          </div>
          <p className="text-slate-500">Ainda não há conversas. Comece a conectar no Feed!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {connections.map(conn => {
            const profile = MOCK_PROFILES.find(p => p.id === conn.userId);
            if (!profile) return null;
            return (
              <div 
                key={conn.userId} 
                onClick={() => onChat(conn.userId)}
                className="flex items-center p-3 rounded-2xl hover:bg-slate-50 transition-colors cursor-pointer border border-slate-50"
              >
                <div className="relative">
                  <img src={profile.photo} className="w-16 h-16 rounded-full object-cover border-2 border-orange-200" alt="" />
                  <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                </div>
                <div className="ml-4 flex-1">
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-slate-800">{profile.name}</h3>
                    <span className="text-xs text-slate-400">Há pouco</span>
                  </div>
                  <p className="text-sm text-slate-500 line-clamp-1">{conn.lastMessage || 'Envie uma mensagem para começar...'}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ConnectionsList;
