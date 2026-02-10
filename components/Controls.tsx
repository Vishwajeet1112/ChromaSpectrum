
import React, { useRef } from 'react';
import { isValidHex, rgbToHex, getContrastColor } from '../utils/colorUtils';

interface ControlsProps {
  hex: string;
  setHex: (val: string) => void;
  steps: number;
  setSteps: (val: number) => void;
}

const Controls: React.FC<ControlsProps> = ({ hex, setHex, steps, setSteps }) => {
  const isHexValid = isValidHex(hex);
  const colorInputRef = useRef<HTMLInputElement>(null);

  const generateRandomColor = () => {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    setHex(rgbToHex(r, g, b));
  };

  const handleColorPickerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setHex(e.target.value.toUpperCase());
  };

  const pickerValue = isHexValid ? (hex.length === 4 ? `#${hex[1]}${hex[1]}${hex[2]}${hex[2]}${hex[3]}${hex[3]}` : hex) : '#000000';
  const iconColor = isHexValid ? getContrastColor(hex) : 'white';

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
      <div className="grid gap-0 lg:grid-cols-3">
        
        {/* Hex Input & Picker Area */}
        <div className="p-6 md:p-8 border-b border-slate-100 lg:border-b-0 lg:border-r dark:border-slate-800">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2 text-slate-400 dark:text-slate-500">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="opacity-80"><path d="m2 22 1-1h3l9-9"/><path d="M3 21v-3l9-9"/><path d="m15 6 3 3"/><path d="M19 2c-1.1 0-2 .9-2 2v1l1.3 1.3L19.6 5 21 3.7l-1.3-1.3L19 2z"/></svg>
              <label className="text-xs font-black uppercase tracking-[0.2em]">
                Base Color
              </label>
            </div>
            <button 
              onClick={generateRandomColor}
              className="group flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-blue-600 hover:text-blue-700 dark:text-blue-400"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="group-hover:rotate-180 transition-transform duration-700"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>
              Shuffle
            </button>
          </div>
          
          <div className="flex gap-4">
            <div className="relative shrink-0 group">
              <button
                onClick={() => colorInputRef.current?.click()}
                className="relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl border-2 border-white shadow-lg transition-all hover:scale-105 active:scale-95 dark:border-slate-700 ring-4 ring-slate-50 dark:ring-slate-800/50"
                style={{ backgroundColor: isHexValid ? hex : '#cbd5e1' }}
                title="Edit Base Color"
              >
                {/* Pencil Icon Overlay - Visible on Hover and Active (Clicked) */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/5 opacity-0 transition-opacity group-hover:opacity-100 group-active:opacity-100 backdrop-blur-[1px]">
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
              </button>
              <input
                ref={colorInputRef}
                type="color"
                value={pickerValue}
                onChange={handleColorPickerChange}
                className="absolute inset-0 opacity-0 cursor-pointer pointer-events-none"
              />
            </div>
            
            <div className="relative flex-1">
              <input
                type="text"
                value={hex}
                onChange={(e) => setHex(e.target.value)}
                placeholder="#3B82F6"
                className={`h-14 w-full rounded-2xl border-2 bg-slate-50 px-5 font-mono text-base font-bold outline-none transition-all focus:ring-8 dark:bg-slate-950 ${
                  isHexValid 
                    ? 'border-slate-100 focus:border-blue-500 focus:ring-blue-500/10 dark:border-slate-800 text-slate-900 dark:text-slate-100' 
                    : 'border-rose-300 focus:border-rose-500 focus:ring-rose-500/10 dark:border-rose-500/30 text-rose-600'
                }`}
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
                {isHexValid ? (
                   <span className="text-[10px] font-black text-blue-500 bg-blue-50 px-2 py-0.5 rounded-md dark:bg-blue-900/30">VALID</span>
                ) : (
                   <span className="text-[10px] font-black text-rose-500 bg-rose-50 px-2 py-0.5 rounded-md dark:bg-rose-900/30">ERROR</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Density Control Area */}
        <div className="p-6 md:p-8 lg:col-span-2 bg-slate-50/50 dark:bg-slate-800/20">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <label className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">
                Spectrum Steps
              </label>
              <p className="text-[10px] font-bold text-slate-400 mt-1">Adjust number of variations</p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-base font-black text-blue-600 shadow-sm ring-1 ring-slate-100 dark:bg-slate-800 dark:text-blue-400 dark:ring-slate-700">
              {steps}
            </div>
          </div>
          
          <div className="relative flex h-10 items-center">
            <div className="absolute inset-x-0 h-2 rounded-full bg-slate-200 dark:bg-slate-800" />
            <div 
              className="absolute h-2 rounded-full bg-blue-600 transition-all duration-300"
              style={{ width: `${((steps - 3) / (30 - 3)) * 100}%` }}
            />
            <input
              type="range"
              min="3"
              max="30"
              value={steps}
              onChange={(e) => setSteps(parseInt(e.target.value))}
              className="relative h-2 w-full cursor-pointer appearance-none bg-transparent accent-blue-600 focus:outline-none [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-4 [&::-webkit-slider-thumb]:border-blue-600 [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:transition-transform hover:[&::-webkit-slider-thumb]:scale-125"
            />
          </div>
          <div className="mt-4 flex justify-between px-1 text-[10px] font-black uppercase tracking-widest text-slate-400">
            <span>Minimum (3)</span>
            <span>Maximum (30)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Controls;
