import React from 'react';

interface GoldButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  fullWidth?: boolean;
}

const GoldButton: React.FC<GoldButtonProps> = ({ children, fullWidth, className, ...props }) => {
  return (
    <button
      className={`
        relative overflow-hidden group
        bg-gradient-to-r from-yellow-600 via-yellow-400 to-yellow-600
        background-animate-shine bg-[length:200%_auto]
        text-black font-bold uppercase tracking-wider
        py-3 px-6 rounded-lg shadow-[0_0_20px_rgba(255,215,0,0.4)]
        hover:shadow-[0_0_30px_rgba(255,215,0,0.6)]
        transition-all duration-300 transform hover:-translate-y-1
        border-2 border-yellow-200
        ${fullWidth ? 'w-full' : ''}
        ${className || ''}
      `}
      {...props}
    >
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
      {/* Shine effect overlay */}
      <div className="absolute inset-0 -translate-x-full group-hover:animate-[shine_1.5s_infinite] bg-gradient-to-r from-transparent via-white/40 to-transparent z-0" />
    </button>
  );
};

export default GoldButton;