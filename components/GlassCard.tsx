import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  blurIntensity?: 'sm' | 'md' | 'lg' | 'xl';
}

const GlassCard: React.FC<GlassCardProps> = ({ children, className = "", blurIntensity = 'lg' }) => {
  const blurClass = {
    sm: 'backdrop-blur-sm',
    md: 'backdrop-blur-md',
    lg: 'backdrop-blur-lg',
    xl: 'backdrop-blur-xl'
  }[blurIntensity];

  return (
    <div className={`bg-white/10 border border-white/20 shadow-lg rounded-2xl ${blurClass} text-white overflow-hidden ${className}`}>
      {children}
    </div>
  );
};

export default GlassCard;