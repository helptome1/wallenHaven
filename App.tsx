import React, { useState, useEffect } from 'react';
import Home from './views/Home';
import Categories from './views/Categories';
import Settings from './views/Settings';
import { HomeIcon, GridIcon, UserIcon } from './components/Icons';
import { Page } from './types';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState<Page>(Page.HOME);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
    const timer = setTimeout(() => setAnimate(false), 300);
    return () => clearTimeout(timer);
  }, [activePage]);

  const renderPage = () => {
    // Basic simple transition wrapper
    const content = (() => {
      switch (activePage) {
        case Page.HOME: return <Home />;
        case Page.CATEGORIES: return <Categories />;
        case Page.SETTINGS: return <Settings />;
        default: return <Home />;
      }
    })();

    return (
      <div className={`h-full w-full transition-opacity duration-300 ${animate ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'}`}>
        {content}
      </div>
    );
  };

  return (
    // Background Container
    <div className="relative w-full h-screen bg-black overflow-hidden flex justify-center">
      
      {/* Abstract Animated Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-indigo-900 via-purple-900 to-black"></div>
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-[100px] opacity-50 animate-pulse"></div>
        <div className="absolute top-1/2 -right-20 w-80 h-80 bg-blue-600 rounded-full mix-blend-multiply filter blur-[100px] opacity-50"></div>
        <div className="absolute -bottom-20 left-1/4 w-96 h-96 bg-pink-600 rounded-full mix-blend-multiply filter blur-[100px] opacity-50"></div>
      </div>

      {/* Mobile Container Constraint (for desktop viewing experience, usually) - 
          On actual mobile this fits 100%. 
          We used w-full h-full on body, but let's ensure max-width for aesthetics on wide screens 
      */}
      <div className="relative z-10 w-full max-w-md h-full bg-white/5 backdrop-blur-sm border-x border-white/10 shadow-2xl">
        
        {/* Page Content */}
        {renderPage()}

        {/* Bottom Navigation Bar - Glass Effect */}
        <nav className="absolute bottom-6 left-4 right-4 h-16 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl flex items-center justify-around px-2 z-30">
          <button 
            onClick={() => setActivePage(Page.HOME)}
            className={`flex flex-col items-center justify-center w-16 h-full transition-all duration-300 ${activePage === Page.HOME ? 'text-white -translate-y-1' : 'text-white/40 hover:text-white/70'}`}
          >
            <div className={`p-2 rounded-full transition-all ${activePage === Page.HOME ? 'bg-white/20 shadow-lg shadow-purple-500/20' : ''}`}>
               <HomeIcon size={24} />
            </div>
            {activePage === Page.HOME && <span className="text-[10px] mt-1 font-medium">Home</span>}
          </button>

          <button 
            onClick={() => setActivePage(Page.CATEGORIES)}
            className={`flex flex-col items-center justify-center w-16 h-full transition-all duration-300 ${activePage === Page.CATEGORIES ? 'text-white -translate-y-1' : 'text-white/40 hover:text-white/70'}`}
          >
            <div className={`p-2 rounded-full transition-all ${activePage === Page.CATEGORIES ? 'bg-white/20 shadow-lg shadow-purple-500/20' : ''}`}>
              <GridIcon size={24} />
            </div>
            {activePage === Page.CATEGORIES && <span className="text-[10px] mt-1 font-medium">Explore</span>}
          </button>

          <button 
            onClick={() => setActivePage(Page.SETTINGS)}
            className={`flex flex-col items-center justify-center w-16 h-full transition-all duration-300 ${activePage === Page.SETTINGS ? 'text-white -translate-y-1' : 'text-white/40 hover:text-white/70'}`}
          >
            <div className={`p-2 rounded-full transition-all ${activePage === Page.SETTINGS ? 'bg-white/20 shadow-lg shadow-purple-500/20' : ''}`}>
              <UserIcon size={24} />
            </div>
            {activePage === Page.SETTINGS && <span className="text-[10px] mt-1 font-medium">Me</span>}
          </button>
        </nav>
      </div>
    </div>
  );
};

export default App;