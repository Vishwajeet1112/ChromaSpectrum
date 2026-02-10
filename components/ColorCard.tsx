
import React, { useState } from 'react';
import { ColorInfo } from '../types';
import { getContrastColor } from '../utils/colorUtils';

interface ColorCardProps {
  color: ColorInfo;
  onSave?: (hex: string) => void;
  isSaved?: boolean;
}

const ColorCard: React.FC<ColorCardProps> = ({ color, onSave, isSaved }) => {
  const [copied, setCopied] = useState(false);
  const textColor = getContrastColor(color.hex);
  const overlayTextColor = textColor === 'white' ? 'rgba(255,255,255,0.9)' : 'rgba(0,0,0,0.8)';

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(color.hex);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSave = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onSave) onSave(color.hex);
  };

  return (
    <div 
      onClick={handleCopy}
      className="group relative h-28 w-full cursor-pointer overflow-hidden rounded-xl border border-white/10 shadow-sm transition-all hover:scale-[1.03] active:scale-95 ring-1 ring-slate-200/50 dark:ring-slate-800/50"
      style={{ backgroundColor: color.hex }}
    >
      {/* Overlay controls */}
      <div className="absolute inset-0 flex flex-col items-center justify-center p-2 opacity-0 transition-all duration-300 group-hover:opacity-100 bg-black/10 backdrop-blur-[1px]">
        <span 
          className="text-[10px] font-black uppercase tracking-widest drop-shadow-sm"
          style={{ color: overlayTextColor }}
        >
          {copied ? 'Copied!' : 'Click to copy'}
        </span>
        
        <div className="mt-3 flex gap-2">
          <button
            onClick={handleSave}
            title={isSaved ? "Saved" : "Save to Board"}
            className={`flex h-8 w-8 items-center justify-center rounded-full transition-all duration-300 hover:scale-110 ${isSaved ? 'bg-white/40 shadow-sm' : 'bg-black/10 hover:bg-black/20'}`}
            style={{ color: overlayTextColor }}
          >
            {isSaved ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
            )}
          </button>
        </div>
      </div>
      
      {/* Labels */}
      <div className="absolute inset-x-2 bottom-2 flex items-center justify-between pointer-events-none group-hover:opacity-0 transition-opacity">
         <span 
          className="text-[10px] font-mono font-bold uppercase tracking-tight opacity-90 drop-shadow-sm"
          style={{ color: textColor }}
        >
          {color.hex}
        </span>
        <div 
          className="rounded-md bg-black/5 px-1.5 py-0.5 text-[9px] font-bold opacity-80 backdrop-blur-sm"
          style={{ color: textColor, borderColor: `${textColor === 'white' ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.1)'}` }}
        >
          {color.weight}%
        </div>
      </div>
    </div>
  );
};

export default ColorCard;
