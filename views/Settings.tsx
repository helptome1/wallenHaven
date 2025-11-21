import React from 'react';
import GlassCard from '../components/GlassCard';
import { SettingsIcon, MoonIcon, DownloadIcon, ChevronRightIcon } from '../components/Icons';

const Settings: React.FC = () => {
  return (
    <div className="flex flex-col h-full pb-24 no-scrollbar overflow-y-auto">
      <header className="px-6 pt-12 pb-8">
        <h1 className="text-3xl font-bold text-white drop-shadow-md">Profile</h1>
      </header>

      <div className="px-4 space-y-6">
        {/* Profile Card */}
        <GlassCard className="p-6 flex items-center space-x-4 bg-gradient-to-br from-white/10 to-white/5">
          <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-purple-400 to-pink-500 p-[2px]">
            <div className="w-full h-full rounded-full bg-black overflow-hidden">
              <img 
                src="https://picsum.photos/100/100?random=99" 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-bold text-white">Guest User</h2>
            <p className="text-white/50 text-xs">ID: 884920</p>
          </div>
          <button className="px-4 py-1.5 text-xs font-medium bg-white/20 rounded-full hover:bg-white/30 transition-colors">
            Edit
          </button>
        </GlassCard>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
           <GlassCard className="p-4 flex flex-col items-center justify-center text-center">
              <span className="text-2xl font-bold text-white">12</span>
              <span className="text-xs text-white/50 uppercase tracking-wider mt-1">Favorites</span>
           </GlassCard>
           <GlassCard className="p-4 flex flex-col items-center justify-center text-center">
              <span className="text-2xl font-bold text-white">5</span>
              <span className="text-xs text-white/50 uppercase tracking-wider mt-1">Downloads</span>
           </GlassCard>
           <GlassCard className="p-4 flex flex-col items-center justify-center text-center">
              <span className="text-2xl font-bold text-white">0</span>
              <span className="text-xs text-white/50 uppercase tracking-wider mt-1">Uploads</span>
           </GlassCard>
        </div>

        {/* Settings List */}
        <div className="space-y-3">
           <h3 className="px-2 text-sm font-semibold text-white/50 uppercase tracking-wider">General</h3>
           
           <GlassCard className="bg-white/5">
              <div className="flex items-center justify-between p-4 border-b border-white/5 cursor-pointer hover:bg-white/5 transition-colors">
                 <div className="flex items-center space-x-3">
                    <div className="p-2 rounded-full bg-purple-500/20 text-purple-300">
                       <MoonIcon size={18} />
                    </div>
                    <span className="text-sm font-medium">Dark Appearance</span>
                 </div>
                 <div className="w-10 h-5 bg-purple-500 rounded-full relative">
                    <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full shadow-sm"></div>
                 </div>
              </div>
              
              <div className="flex items-center justify-between p-4 border-b border-white/5 cursor-pointer hover:bg-white/5 transition-colors">
                 <div className="flex items-center space-x-3">
                    <div className="p-2 rounded-full bg-blue-500/20 text-blue-300">
                       <DownloadIcon size={18} />
                    </div>
                    <span className="text-sm font-medium">Download Quality</span>
                 </div>
                 <div className="flex items-center space-x-2 text-white/50">
                    <span className="text-xs">High (HD)</span>
                    <ChevronRightIcon size={16} />
                 </div>
              </div>

              <div className="flex items-center justify-between p-4 cursor-pointer hover:bg-white/5 transition-colors">
                 <div className="flex items-center space-x-3">
                    <div className="p-2 rounded-full bg-gray-500/20 text-gray-300">
                       <SettingsIcon size={18} />
                    </div>
                    <span className="text-sm font-medium">Clear Cache</span>
                 </div>
                 <ChevronRightIcon size={16} className="text-white/50" />
              </div>
           </GlassCard>
        </div>

        <GlassCard className="p-4 text-center cursor-pointer bg-red-500/20 border-red-500/30 hover:bg-red-500/30 transition-colors">
           <span className="text-red-200 font-medium text-sm">Log Out</span>
        </GlassCard>
        
        <div className="text-center pb-4">
           <p className="text-xs text-white/30">Version 1.0.0 • GlassWall</p>
        </div>
      </div>
    </div>
  );
};

export default Settings;