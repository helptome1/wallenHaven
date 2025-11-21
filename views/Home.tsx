import React from 'react';
import GlassCard from '../components/GlassCard';
import { Wallpaper } from '../types';
import { SearchIcon, HeartIcon } from '../components/Icons';

const Home: React.FC = () => {
  const featured: Wallpaper = {
    id: '1',
    url: 'https://picsum.photos/800/1200?random=1',
    title: 'Northern Lights',
    views: '12.5k'
  };

  const trending: Wallpaper[] = [
    { id: '2', url: 'https://picsum.photos/300/500?random=2', title: 'Neon City', views: '8k' },
    { id: '3', url: 'https://picsum.photos/300/500?random=3', title: 'Mountain Peak', views: '5k' },
    { id: '4', url: 'https://picsum.photos/300/500?random=4', title: 'Ocean Waves', views: '4.2k' },
    { id: '5', url: 'https://picsum.photos/300/500?random=5', title: 'Deep Space', views: '3.1k' },
  ];

  return (
    <div className="flex flex-col h-full pb-24 no-scrollbar overflow-y-auto">
      {/* Header */}
      <header className="px-6 pt-12 pb-4 flex justify-between items-center sticky top-0 z-20">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight drop-shadow-md">Discovery</h1>
          <p className="text-white/60 text-sm">Find your perfect view</p>
        </div>
        <GlassCard className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer">
          <SearchIcon size={20} className="text-white" />
        </GlassCard>
      </header>

      {/* Main Content */}
      <div className="px-4 space-y-8">
        
        {/* Featured Card */}
        <section>
           <div className="flex justify-between items-end mb-3 px-2">
             <h2 className="text-xl font-semibold text-white">Featured Today</h2>
           </div>
           <GlassCard className="relative h-96 group cursor-pointer transition-transform duration-300 active:scale-95">
             <img 
               src={featured.url} 
               alt={featured.title} 
               className="absolute inset-0 w-full h-full object-cover"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
             
             <div className="absolute bottom-0 left-0 right-0 p-6">
               <div className="flex justify-between items-end">
                 <div>
                   <span className="inline-block px-2 py-1 mb-2 text-xs font-medium bg-white/20 backdrop-blur-sm rounded-md border border-white/10">
                     #EditorsChoice
                   </span>
                   <h3 className="text-2xl font-bold">{featured.title}</h3>
                   <p className="text-white/70 text-sm mt-1">{featured.views} views</p>
                 </div>
                 <button className="p-3 rounded-full bg-white/20 backdrop-blur-md hover:bg-white/40 transition-colors border border-white/20">
                   <HeartIcon size={24} fill="rgba(255,255,255,0.5)" />
                 </button>
               </div>
             </div>
           </GlassCard>
        </section>

        {/* Trending Section (Horizontal Scroll) */}
        <section>
          <div className="flex justify-between items-end mb-3 px-2">
            <h2 className="text-xl font-semibold text-white">Trending Now</h2>
            <span className="text-xs text-white/60 cursor-pointer hover:text-white">View All</span>
          </div>
          
          <div className="flex space-x-4 overflow-x-auto pb-4 no-scrollbar -mx-4 px-4">
            {trending.map((item) => (
              <GlassCard key={item.id} className="flex-shrink-0 w-40 h-60 relative group cursor-pointer overflow-hidden">
                 <img 
                   src={item.url} 
                   alt={item.title} 
                   className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                 />
                 <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                 <div className="absolute bottom-3 left-3 right-3">
                    <p className="font-medium text-sm truncate">{item.title}</p>
                 </div>
              </GlassCard>
            ))}
          </div>
        </section>

        {/* New Arrivals Grid */}
        <section className="pb-6">
           <h2 className="text-xl font-semibold text-white mb-3 px-2">New Arrivals</h2>
           <div className="grid grid-cols-2 gap-4">
             {[6, 7, 8, 9].map((i) => (
               <GlassCard key={i} className="h-52 relative cursor-pointer">
                  <img 
                     src={`https://picsum.photos/300/500?random=${i + 10}`} 
                     alt="Wallpaper" 
                     className="absolute inset-0 w-full h-full object-cover"
                   />
               </GlassCard>
             ))}
           </div>
        </section>
      </div>
    </div>
  );
};

export default Home;