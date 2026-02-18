import React from 'react';

const GoldParticles: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Static Background Gradient - Low cost */}
      <div className="absolute inset-0 bg-gradient-to-b from-neutral-950 via-[#1a1200] to-neutral-950" />
      
      {/* Texture Overlay */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 mix-blend-overlay"></div>
      
      {/* Optimized Glowing Orbs - Using translate3d for GPU */}
      <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-yellow-600/10 rounded-full blur-[80px] animate-float gpu-accelerated"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-yellow-800/10 rounded-full blur-[100px] animate-float gpu-accelerated" style={{ animationDelay: '2s' }}></div>
      
      {/* Center Spotlight */}
      <div className="absolute top-[40%] left-[50%] transform -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-yellow-500/5 rounded-full blur-[60px] animate-pulse-gold gpu-accelerated"></div>

      {/* Reduced Particle Count for Performance */}
      {[...Array(15)].map((_, i) => (
        <div
          key={i}
          className="absolute bg-yellow-200 rounded-full shadow-[0_0_5px_#FFD700] gpu-accelerated"
          style={{
            width: Math.random() * 3 + 1 + 'px',
            height: Math.random() * 3 + 1 + 'px',
            top: Math.random() * 100 + '%',
            left: Math.random() * 100 + '%',
            opacity: Math.random() * 0.4 + 0.2,
            animation: `float ${Math.random() * 10 + 15}s infinite linear`,
            animationDelay: `-${Math.random() * 5}s`
          }}
        />
      ))}
      
      {/* Sharp Gold Lines - Less Blur = Better Performance */}
      <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-yellow-600 to-transparent opacity-20"></div>
      <div className="absolute bottom-0 w-full h-px bg-gradient-to-r from-transparent via-yellow-800 to-transparent opacity-20"></div>
    </div>
  );
};

export default GoldParticles;