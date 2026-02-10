
import React, { useState } from 'react';
import { SavedColor } from '../types';
import { getContrastColor } from '../utils/colorUtils';

interface SavedBoardProps {
  savedColors: SavedColor[];
  currentHex: string;
  onRemove: (id: string) => void;
  onClear: () => void;
  onSelect: (hex: string) => void;
}

const SavedBoard: React.FC<SavedBoardProps> = ({ savedColors, currentHex, onRemove, onClear, onSelect }) => {
  const [copiedAll, setCopiedAll] = useState(false);

  if (savedColors.length === 0) return null;

  const copyPalette = () => {
    const text = savedColors.map(c => c.hex).join(', ');
    navigator.clipboard.writeText(text);
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2000);
  };

  return (
    <div className="mt-8 animate-in fade-in slide-in-from-top-4 duration-500">
      <div className="rounded-3xl border border-slate-200 bg-white/40 p-6 shadow-sm backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/40">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
             <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><line x1="3" x2="21" y1="9" y2="9"/><line x1="9" x2="9" y1="21" y2="9"/></svg>
             </div>
             <div>
               <h2 className="text-xl font-black text-slate-900 dark:text-white leading-none">Your Palette</h2>
               <p className="mt-1 text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">{savedColors.length} Curated Colors</p>
             </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button 
              onClick={copyPalette}
              className={`flex items-center gap-2 rounded-2xl px-5 py-2.5 text-xs font-black uppercase tracking-widest transition-all active:scale-95 border ${
                copiedAll 
                ? 'bg-emerald-500 text-white border-emerald-500 shadow-lg shadow-emerald-500/20' 
                : 'bg-white text-slate-900 hover:bg-slate-50 border-slate-200 dark:bg-slate-800 dark:text-white dark:border-slate-700 dark:hover:bg-slate-700'
              }`}
            >
              {copiedAll ? (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  Copied
                </>
              ) : (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/></svg>
                  Copy All
                </>
              )}
            </button>

            <button 
              onClick={(e) => {
                e.stopPropagation();
                onClear();
              }}
              className="group flex h-10 w-10 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 transition-all hover:bg-rose-600 hover:text-white active:scale-90 dark:bg-rose-950/20 dark:text-rose-400 dark:hover:bg-rose-600 border border-rose-100 dark:border-rose-900/30"
              title="Clear entire board"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-4">
          {savedColors.map((color) => {
            const isSelected = color.hex.toLowerCase() === currentHex.toLowerCase();
            const iconColor = getContrastColor(color.hex);
            
            return (
              <div 
                key={color.id}
                className={`group relative h-16 w-16 shrink-0 cursor-pointer overflow-hidden rounded-2xl transition-all hover:scale-110 active:scale-95 ring-2 shadow-sm ${
                  isSelected ? 'ring-blue-500 z-10' : 'ring-transparent hover:ring-slate-300 dark:hover:ring-slate-600'
                }`}
                style={{ backgroundColor: color.hex }}
                title={isSelected ? `Current base: ${color.hex}` : `Set ${color.hex} as base`}
                onClick={() => onSelect(color.hex)}
              >
                {/* Individual Delete Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemove(color.id);
                  }}
                  className="absolute right-1 top-1 z-50 flex h-6 w-6 items-center justify-center rounded-lg bg-black/40 text-white opacity-0 backdrop-blur-sm transition-all hover:bg-rose-600 group-hover:opacity-100 shadow-lg"
                  aria-label="Remove color"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                </button>

                {/* Pencil Icon Overlay - Only for Selected Swatch */}
                {isSelected && (
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/5 opacity-0 transition-opacity group-hover:opacity-100 group-active:opacity-100">
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="20" height="20" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke={iconColor} 
                      strokeWidth="3" 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      className="drop-shadow-md"
                    >
                      <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>
                      <path d="m15 5 4 4"/>
                    </svg>
                  </div>
                )}

                <div 
                  className="absolute bottom-0 left-0 right-0 py-1 text-center text-[8px] font-black uppercase tracking-tighter"
                  style={{ backgroundColor: 'rgba(0,0,0,0.15)', color: iconColor }}
                >
                  {color.hex}
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
           <div className="relative flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex h-3 w-3 rounded-full bg-blue-500"></span>
           </div>
           <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">
            Click any saved chip to re-calculate its spectrum
          </p>
        </div>
      </div>
    </div>
  );
};

export default SavedBoard;
