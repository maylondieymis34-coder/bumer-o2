
import React from 'react';
import { UserProfile } from '../types';

interface ProfileViewProps {
  user: UserProfile;
  onLogout: () => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({ user, onLogout }) => {
  return (
    <div className="p-4 flex flex-col items-center">
      <header className="w-full mb-6 px-2 flex justify-between items-center">
        <h1 className="text-2xl font-extrabold bumer-text-gradient">Meu Perfil</h1>
        <button onClick={onLogout} className="text-red-500 text-sm font-bold">Sair</button>
      </header>

      <div className="relative mb-6">
        <div className="w-40 h-40 rounded-full border-4 border-white shadow-xl overflow-hidden">
          <img src={user.photo} className="w-full h-full object-cover" alt={user.name} />
        </div>
        <button className="absolute bottom-0 right-0 w-10 h-10 bumer-gradient text-white rounded-full flex items-center justify-center border-4 border-white">
          <i className="fa-solid fa-pen text-xs"></i>
        </button>
      </div>

      <h2 className="text-2xl font-extrabold text-slate-800">{user.name}</h2>
      <p className="text-slate-500 font-medium px-8 text-center mt-2">{user.bio}</p>

      <div className="grid grid-cols-2 gap-4 w-full mt-10">
        <div className="bg-slate-50 p-4 rounded-2xl flex flex-col items-center border border-slate-100">
          <span className="text-2xl font-bold bumer-text-gradient">12</span>
          <span className="text-[10px] font-bold text-slate-400 uppercase mt-1">Matchs</span>
        </div>
        <div className="bg-slate-50 p-4 rounded-2xl flex flex-col items-center border border-slate-100">
          <span className="text-2xl font-bold bumer-text-gradient">3</span>
          <span className="text-[10px] font-bold text-slate-400 uppercase mt-1">No Baú</span>
        </div>
      </div>

      <div className="w-full mt-8 space-y-3">
        <button className="w-full flex items-center justify-between p-4 bg-white rounded-2xl shadow-sm border border-slate-100 hover:bg-slate-50">
          <div className="flex items-center">
            <i className="fa-solid fa-shield-halved text-slate-400 mr-4"></i>
            <span className="font-bold text-slate-700 text-sm">Privacidade</span>
          </div>
          <i className="fa-solid fa-chevron-right text-slate-300"></i>
        </button>
        <button className="w-full flex items-center justify-between p-4 bg-white rounded-2xl shadow-sm border border-slate-100 hover:bg-slate-50">
          <div className="flex items-center">
            <i className="fa-solid fa-bell text-slate-400 mr-4"></i>
            <span className="font-bold text-slate-700 text-sm">Notificações</span>
          </div>
          <i className="fa-solid fa-chevron-right text-slate-300"></i>
        </button>
        <button className="w-full flex items-center justify-between p-4 bg-white rounded-2xl shadow-sm border border-slate-100 hover:bg-slate-50">
          <div className="flex items-center">
            <i className="fa-solid fa-circle-question text-slate-400 mr-4"></i>
            <span className="font-bold text-slate-700 text-sm">Suporte</span>
          </div>
          <i className="fa-solid fa-chevron-right text-slate-300"></i>
        </button>
      </div>

      <p className="mt-auto py-8 text-[10px] text-slate-300 font-bold uppercase tracking-widest">Bumer v1.0.4 - 2024</p>
    </div>
  );
};

export default ProfileView;
