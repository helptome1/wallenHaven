import React from 'react';
import GlassCard from '../components/GlassCard';
import { Category } from '../types';

const Categories: React.FC = () => {
  const categories: Category[] = [
    { id: '1', name: 'Abstract', count: 420, coverUrl: 'https://picsum.photos/400/300?random=20' },
    { id: '2', name: 'Nature', count: 850, coverUrl: 'https://picsum.photos/400/300?random=21' },
    { id: '3', name: 'Minimalist', count: 340, coverUrl: 'https://picsum.photos/400/300?random=22' },
    { id: '4', name: 'Architecture', count: 210, coverUrl: 'https://picsum.photos/400/300?random=23' },
    { id: '5', name: 'Anime', count: 1200, coverUrl: 'https://picsum.photos/400/300?random=24' },
    { id: '6', name: 'Cars', count: 150, coverUrl: 'https://picsum.photos/400/300?random=25' },
    { id: '7', name: 'Space', count: 300, coverUrl: 'https://picsum.photos/400/300?random=26' },
    { id: '8', name: 'Textures', count: 500, coverUrl: 'https://picsum.photos/400/300?random=27' },
  ];

  return (
    <div className="flex flex-col h-full pb-24 no-scrollbar overflow-y-auto">
      <header className="px-6 pt-12 pb-6 sticky top-0 z-20">
        <h1 className="text-3xl font-bold text-white drop-shadow-md">Collections</h1>
        <p className="text-white/60 text-sm">Curated by topics</p>
      </header>

      <div className="px-4 grid grid-cols-1 gap-4">
        {categories.map((category) => (
          <GlassCard 
            key={category.id} 
            className="h-32 relative flex items-center overflow-hidden cursor-pointer active:scale-[0.98] transition-transform"
          >
            <div className="absolute inset-0">
              <img 
                src={category.coverUrl} 
                alt={category.name} 
                className="w-full h-full object-cover opacity-80 hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent" />
            
            <div className="relative z-10 px-8 flex flex-col justify-center h-full">
              <h2 className="text-2xl font-bold text-white tracking-wide">{category.name}</h2>
              <span className="text-white/60 text-sm mt-1 font-light">{category.count} wallpapers</span>
            </div>
            
            <div className="absolute right-4 bottom-4 opacity-50">
               {/* Decorative glass circle */}
               <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/10" />
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
};

export default Categories;