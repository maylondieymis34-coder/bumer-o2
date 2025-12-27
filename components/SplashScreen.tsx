
import React from 'react';

const SplashScreen: React.FC = () => {
  return (
    <div className="h-full flex flex-col items-center justify-center bumer-gradient text-white">
      <div className="animate-float text-center">
        <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center mb-6 mx-auto shadow-2xl">
          <i className="fa-solid fa-boomerang text-orange-500 text-6xl"></i>
        </div>
        <h1 className="text-5xl font-extrabold tracking-tighter">BUMER</h1>
        <p className="mt-2 text-lg opacity-90 font-medium">Conexões que voltam.</p>
      </div>
    </div>
  );
};

export default SplashScreen;
