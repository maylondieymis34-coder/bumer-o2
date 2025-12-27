
import React, { useState } from 'react';
import { UserProfile } from '../types';

interface RegisterFormProps {
  onRegister: (user: UserProfile) => void;
}

const RegisterForm: React.FC<RegisterFormProps> = ({ onRegister }) => {
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [photo, setPhoto] = useState('');

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && bio && photo) {
      onRegister({
        id: Date.now().toString(),
        name,
        bio,
        photo,
        createdAt: Date.now()
      });
    }
  };

  return (
    <div className="p-8 h-full flex flex-col">
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-bold bumer-text-gradient">Bem-vindo ao Bumer!</h2>
        <p className="text-slate-500 mt-2">Crie seu perfil para começar a conectar.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="flex flex-col items-center">
          <div className="relative group">
            <div className="w-32 h-32 rounded-full border-4 border-orange-400 overflow-hidden bg-slate-100 flex items-center justify-center cursor-pointer mb-2">
              {photo ? (
                <img src={photo} alt="Preview" className="w-full h-full object-cover" />
              ) : (
                <i className="fa-solid fa-camera text-slate-400 text-3xl"></i>
              )}
            </div>
            <input 
              type="file" 
              accept="image/*" 
              onChange={handlePhotoChange}
              className="absolute inset-0 opacity-0 cursor-pointer"
              required={!photo}
            />
          </div>
          <span className="text-sm font-medium text-slate-600">Sua melhor foto</span>
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 mb-1">Nome</label>
          <input 
            type="text" 
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border-2 border-slate-100 focus:border-orange-400 outline-none transition-all"
            placeholder="Como te chamam?"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 mb-1">Sobre você</label>
          <textarea 
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border-2 border-slate-100 focus:border-orange-400 outline-none transition-all h-24 resize-none"
            placeholder="Conte algo legal sobre você..."
            required
          />
        </div>

        <button 
          type="submit"
          className="w-full bumer-gradient text-white font-bold py-4 rounded-xl shadow-lg hover:opacity-90 transition-opacity"
        >
          Criar Perfil
        </button>
      </form>
    </div>
  );
};

export default RegisterForm;
