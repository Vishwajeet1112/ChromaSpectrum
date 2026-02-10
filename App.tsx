
import React, { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import Controls from './components/Controls';
import ColorCard from './components/ColorCard';
import SavedBoard from './components/SavedBoard';
import { SavedColor } from './types';
import { generateTints, generateShades, isValidHex } from './utils/colorUtils';

const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [hex, setHex] = useState('#3B82F6');
  const [steps, setSteps] = useState(10);
  const [savedColors, setSavedColors] = useState<SavedColor[]>(() => {
    const stored = localStorage.getItem('chroma_palette');
    return stored ? JSON.parse(stored) : [];
  });

  // Sync dark mode class
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Sync saved colors to localStorage
  useEffect(() => {
    localStorage.setItem('chroma_palette', JSON.stringify(savedColors));
  }, [savedColors]);

  const tints = useMemo(() => {
    return isValidHex(hex) ? generateTints(hex, steps) : [];
  }, [hex, steps]);

  const shades = useMemo(() => {
    return isValidHex(hex) ? generateShades(hex, steps) : [];
  }, [hex, steps]);

  const handleSaveColor = (newHex: string) => {
    if (savedColors.some(c => c.hex.toLowerCase() === newHex.toLowerCase())) return;
    setSavedColors([{ hex: newHex, id: `color-${Date.now()}-${Math.random().toString(36).substr(2, 9)}` }, ...savedColors]);
  };

  const handleRemoveSaved = (id: string) => {
    setSavedColors(prev => prev.filter(c => c.id !== id));
  };

  const handleClearSaved = () => {
    setSavedColors([]);
  };

  const handleSelectSaved = (selectedHex: string) => {
    setHex(selectedHex);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 transition-colors duration-500 dark:bg-slate-950 pb-20">
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />
      
      <main className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-16">
        <div className="flex flex-col gap-10">
          <Controls 
            hex={hex} 
            setHex={setHex} 
            steps={steps} 
            setSteps={setSteps} 
          />

          <SavedBoard 
            savedColors={savedColors} 
            currentHex={hex}
            onRemove={handleRemoveSaved} 
            onClear={handleClearSaved}
            onSelect={handleSelectSaved}
          />
        </div>

        {isValidHex(hex) ? (
          <div className="mt-24 space-y-24">
            {/* Tints Section */}
            <section className="animate-in fade-in slide-in-from-bottom-8 duration-700">
              <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-8 dark:border-slate-800">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
                    Luminance Matrix
                  </div>
                  <h2 className="text-4xl font-black tracking-tight text-slate-900 dark:text-white">Spectrum Tints</h2>
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400 max-w-md">Lightweight variations blending your base color with pure white.</p>
                </div>
                <div className="flex items-center gap-3">
                   <div className="flex -space-x-3 overflow-hidden">
                      <div className="inline-block h-10 w-10 rounded-full bg-white ring-2 ring-white dark:ring-slate-900 shadow-sm" />
                      <div className="inline-block h-10 w-10 rounded-full bg-slate-200 ring-2 ring-white dark:ring-slate-900 shadow-sm" />
                      <div className="inline-block h-10 w-10 rounded-full bg-slate-400 ring-2 ring-white dark:ring-slate-900 shadow-sm" />
                   </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-10">
                {tints.map((color, idx) => (
                  <ColorCard 
                    key={`tint-${idx}`} 
                    color={color} 
                    onSave={handleSaveColor}
                    isSaved={savedColors.some(c => c.hex.toLowerCase() === color.hex.toLowerCase())}
                  />
                ))}
              </div>
            </section>

            {/* Shades Section */}
            <section className="animate-in fade-in slide-in-from-bottom-8 duration-1000">
              <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-8 dark:border-slate-800">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-slate-100 dark:bg-slate-800">
                    Depth Analysis
                  </div>
                  <h2 className="text-4xl font-black tracking-tight text-slate-900 dark:text-white">Spectrum Shades</h2>
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400 max-w-md">Moody variations blending your base color with deep black.</p>
                </div>
                <div className="flex items-center gap-3">
                   <div className="flex -space-x-3 overflow-hidden">
                      <div className="inline-block h-10 w-10 rounded-full bg-slate-900 ring-2 ring-white dark:ring-slate-900 shadow-sm" />
                      <div className="inline-block h-10 w-10 rounded-full bg-slate-700 ring-2 ring-white dark:ring-slate-900 shadow-sm" />
                      <div className="inline-block h-10 w-10 rounded-full bg-slate-500 ring-2 ring-white dark:ring-slate-900 shadow-sm" />
                   </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-10">
                {shades.map((color, idx) => (
                  <ColorCard 
                    key={`shade-${idx}`} 
                    color={color} 
                    onSave={handleSaveColor}
                    isSaved={savedColors.some(c => c.hex.toLowerCase() === color.hex.toLowerCase())}
                  />
                ))}
              </div>
            </section>
          </div>
        ) : (
          <div className="mt-32 flex flex-col items-center justify-center text-center py-20 bg-slate-100/50 dark:bg-slate-900/30 rounded-[3rem] border-2 border-dashed border-slate-200 dark:border-slate-800">
            <div className="relative mb-8">
               <div className="absolute inset-0 animate-pulse blur-3xl bg-blue-500/20 rounded-full" />
               <div className="relative flex h-32 w-32 items-center justify-center rounded-[2.5rem] bg-white text-blue-600 shadow-2xl dark:bg-slate-800 ring-8 ring-white/10">
                  <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
               </div>
            </div>
            <h3 className="text-3xl font-black text-slate-900 dark:text-white">Awaiting Input</h3>
            <p className="mt-4 max-w-sm text-lg font-medium text-slate-500 dark:text-slate-400 leading-relaxed">Please enter a valid hex code to unlock the full potential of ChromaSpectrum.</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
