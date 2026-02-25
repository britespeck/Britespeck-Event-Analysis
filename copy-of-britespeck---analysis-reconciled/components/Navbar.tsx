import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, Loader2, Sun, Bell, ChevronDown, LogOut, Plus, Calendar,
  Flame, Globe, Zap, Users, Landmark, Coins, Cpu, CloudSun, Gamepad2, Activity
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

interface NavbarProps {
  onSearch: (term: string) => void;
  onDeepSearch: (query: string) => void;
  isSearching: boolean;
  onLogout: () => void;
  activeCategory: string;
  onCategoryChange: (cat: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ 
  onSearch, onDeepSearch, isSearching, onLogout, activeCategory, onCategoryChange 
}) => {
  const navigate = useNavigate();
  const [localSearch, setLocalSearch] = useState('');
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isBrightnessOpen, setIsBrightnessOpen] = useState(false);
  const [brightness, setBrightness] = useState(100); 
  const profileRef = useRef<HTMLDivElement>(null);
  const brightnessRef = useRef<HTMLDivElement>(null);

  const categories = [
    { name: 'Trending', icon: Flame, color: '#f97316' }, // Orange
    { name: 'Politics', icon: Landmark, color: '#0ABAB5' }, // Tiffany Blue
    { name: 'Sports', icon: Zap, color: '#f97316' },    // Orange
    { name: 'Culture', icon: Users, color: '#f97316' },  // Orange
    { name: 'Finance', icon: Activity, color: '#0ABAB5' }, // Tiffany Blue
    { name: 'Crypto', icon: Coins, color: '#f97316' },   // Orange
    { name: 'Tech', icon: Cpu, color: '#0ABAB5' },      // Tiffany Blue
    { name: 'Climate', icon: CloudSun, color: '#0ABAB5' }, // Tiffany Blue
    { name: 'Gaming', icon: Gamepad2, color: '#f97316' }, // Orange
    { name: 'Global', icon: Globe, color: '#0ABAB5' }, // Tiffany Blue
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
      if (brightnessRef.current && !brightnessRef.current.contains(event.target as Node)) {
        setIsBrightnessOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const interpolate = (start: number, end: number, factor: number) => 
    Math.round(start + (end - start) * factor);

  useEffect(() => {
    const root = document.documentElement;
    const factor = (100 - brightness) / 100;
    
    const bgR = interpolate(248, 2, factor);
    const bgG = interpolate(250, 6, factor);
    const bgB = interpolate(252, 23, factor);
    root.style.setProperty('--bg-app', `${bgR}, ${bgG}, ${bgB}`);
    
    const sR = interpolate(255, 15, factor);
    const sG = interpolate(255, 23, factor);
    const sB = interpolate(255, 42, factor);
    root.style.setProperty('--bg-surface', `${sR}, ${sG}, ${sB}`);

    const tpR = interpolate(30, 248, factor);
    const tpG = interpolate(41, 250, factor);
    const tpB = interpolate(59, 252, factor);
    root.style.setProperty('--text-primary', `${tpR}, ${tpG}, ${tpB}`);

    const tsR = interpolate(100, 148, factor);
    const tsG = interpolate(116, 163, factor);
    const tsB = interpolate(139, 184, factor);
    root.style.setProperty('--text-secondary', `${tsR}, ${tsG}, ${tsB}`);

    const bdR = interpolate(226, 30, factor);
    const bdG = interpolate(232, 41, factor);
    const bdB = interpolate(240, 59, factor);
    root.style.setProperty('--border-dim', `${bdR}, ${bdG}, ${bdB}`);

    const bhR = interpolate(203, 51, factor);
    const bhG = interpolate(213, 65, factor);
    const bhB = interpolate(225, 85, factor);
    root.style.setProperty('--border-hard', `${bhR}, ${bhG}, ${bhB}`);

    const sbOpacity = 0.3 + (factor * 0.4);
    const sbColor = factor > 0.5 ? '255, 255, 255' : '30, 41, 59';
    root.style.setProperty('--sb-thumb', `rgba(${sbColor}, ${sbOpacity})`);
    root.style.setProperty('--sb-thumb-hover', `rgba(${sbColor}, ${sbOpacity + 0.2})`);

    const tileR = interpolate(255, 15, factor);
    const tileG = interpolate(255, 23, factor);
    const tileB = interpolate(255, 42, factor);
    root.style.setProperty('--tile-bg', `${tileR}, ${tileG}, ${tileB}`);

    const activeBg = factor > 0.5 ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.04)';
    root.style.setProperty('--tile-active-bg', activeBg);

  }, [brightness]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      onDeepSearch(localSearch);
      navigate('/');
    }
  };

  const handleLogout = () => {
    setIsProfileOpen(false);
    onLogout();
    navigate('/');
  };

  return (
    <nav className="theme-surface backdrop-blur-xl border-b theme-border sticky top-0 z-[10000] px-8 pt-6 pb-2 flex flex-col gap-4 transition-all shadow-sm">
      <div className="flex items-center justify-between w-full">
        <Link to="/" className="flex items-center gap-4 group" onClick={() => onSearch('')}>
          <div className="flex flex-col">
            <h1 className="text-4xl font-black tracking-tight theme-text leading-none text-nowrap">Britespeck</h1>
            <p className="text-[11px] font-black text-britespeck-teal uppercase tracking-widest mt-2 opacity-100 text-nowrap">Analysis Reconciled</p>
          </div>
        </Link>

        <div className="flex-1 max-w-xl px-8 hidden md:block">
          <div className="p-[2px] bg-gradient-to-r from-teal-400 via-cyan-500 to-[#0ABAB5] rounded-2xl shadow-sm focus-within:shadow-lg focus-within:shadow-[#0ABAB5]/20 transition-all duration-300 group">
            <div className="relative theme-surface rounded-[14px] overflow-hidden flex items-center">
              {isSearching ? (
                <div className="absolute left-4 flex items-center justify-center">
                  <Loader2 className="w-5 h-5 text-tiffany-blue animate-spin" />
                </div>
              ) : (
                <Search className="absolute left-4 w-5 h-5 theme-text-muted group-focus-within:text-tiffany-blue transition-colors" />
              )}
              <input 
                type="text" 
                value={localSearch}
                placeholder="Ask Britespeck anything..."
                className="w-full bg-transparent py-3 pl-12 pr-6 outline-none text-sm theme-text font-bold placeholder:theme-text-muted"
                onChange={(e) => {
                  setLocalSearch(e.target.value);
                  onSearch(e.target.value);
                }}
                onKeyDown={handleKeyDown}
              />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <button className="w-12 h-12 rounded-2xl flex items-center justify-center plastic-surface-btn">
              <Plus className="w-6 h-6 theme-text-muted" />
            </button>
            
            <button className="w-12 h-12 rounded-2xl flex items-center justify-center plastic-surface-btn">
              <Calendar className="w-6 h-6 theme-text-muted" />
            </button>
            
            <div className="relative" ref={brightnessRef}>
              <button 
                onClick={() => setIsBrightnessOpen(!isBrightnessOpen)}
                className={`w-12 h-12 rounded-2xl flex items-center justify-center plastic-surface-btn transition-all duration-300 ${isBrightnessOpen ? 'scale-110 -translate-y-2' : ''}`}
              >
                <Sun className="w-6 h-6 text-orange-400" />
              </button>
              
              {isBrightnessOpen && (
                <div className="absolute top-12 left-1/2 -translate-x-1/2 w-11 bg-white dark:bg-slate-900 rounded-full shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] py-8 px-1.5 flex flex-col items-center gap-4 border theme-border z-[10001] animate-in fade-in zoom-in-95 slide-in-from-top-4 duration-300">
                  <Sun className="w-3.5 h-3.5 text-orange-500 opacity-60" />
                  <div className="h-32 w-full flex items-center justify-center relative">
                    <div className="absolute w-[3px] h-full bg-slate-50 dark:bg-slate-800 rounded-full" />
                    <div 
                      className="absolute bottom-0 w-[3px] bg-gradient-to-t from-[#0ABAB5] to-teal-500 rounded-full transition-all duration-75"
                      style={{ height: `${brightness}%` }}
                    />
                    <div 
                      className="absolute left-1/2 -translate-x-1/2 w-8 h-8 rounded-full border-[3px] border-tiffany-blue bg-white dark:bg-slate-900 shadow-lg cursor-pointer flex items-center justify-center transition-all duration-75 z-20 group/ring"
                      style={{ bottom: `calc(${brightness}% - 16px)` }}
                    >
                       <div className="w-1.5 h-1.5 bg-tiffany-blue rounded-full opacity-30 group-hover/ring:opacity-60" />
                    </div>
                    <input 
                      type="range" min="0" max="100" step="1" value={brightness}
                      onChange={(e) => setBrightness(Number(e.target.value))}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-30 [writing-mode:bt-lr] appearance-slider-vertical"
                      style={{ WebkitAppearance: 'slider-vertical' } as any}
                    />
                  </div>
                  <Sun className="w-3 h-3 text-orange-400 opacity-30" />
                </div>
              )}
            </div>

            <button className="w-12 h-12 rounded-2xl flex items-center justify-center plastic-surface-btn relative">
              <Bell className="w-6 h-6 theme-text-muted" />
              <div className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white shadow-sm"></div>
            </button>
          </div>

          <div className="relative" ref={profileRef}>
            <button 
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="group h-12 flex items-center gap-3 pl-1.5 pr-5 plastic-surface-btn rounded-full transition-all active:scale-95"
            >
              <div className="w-9 h-9 rounded-full bg-britespeck-teal-filled flex items-center justify-center text-white font-black text-[11px] shadow-sm">JD</div>
              <div className="hidden lg:flex flex-col text-left">
                <span className="text-xs font-black theme-text tracking-tight leading-none mb-0.5">John Doe</span>
                <span className="text-[9px] font-bold theme-text-muted uppercase tracking-widest">Admin</span>
              </div>
              <ChevronDown className={`w-3.5 h-3.5 theme-text-muted transition-transform ${isProfileOpen ? 'rotate-180' : ''}`} />
            </button>
            {isProfileOpen && (
              <div className="absolute right-0 mt-3 w-56 theme-surface border theme-border rounded-[24px] shadow-2xl py-4 z-[60] animate-in fade-in slide-in-from-top-2">
                <div className="px-6 py-2 mb-2 border-b theme-border"><p className="text-xs font-bold theme-text truncate">j.doe@britespeck.ai</p></div>
                <button onClick={handleLogout} className="w-full px-4 py-3 flex items-center gap-3 text-xs font-bold text-red-500 hover:bg-red-50 rounded-xl transition-all"><LogOut className="w-4 h-4" /> Log out</button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center w-full">
        <div className="hidden sm:block flex-shrink-0 w-6 md:w-10 lg:w-14 transition-all"></div>
        
        <div className="flex-1 overflow-x-auto no-scrollbar pt-6 pb-6">
          <div className="flex items-center gap-2 px-2 menu-ledge justify-between">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.name;
              
              const baseStyles = isActive ? {
                borderColor: 'rgb(var(--border-hard))',
                backgroundColor: 'var(--tile-active-bg)',
                boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.05)'
              } : {};

              return (
                <button
                  key={cat.name}
                  onClick={() => onCategoryChange(cat.name)}
                  style={{ 
                    ...baseStyles,
                    '--item-hover-color': cat.color 
                  } as React.CSSProperties}
                  className={`plastic-tile group/cat flex items-center gap-3 py-3 px-6 rounded-[20px] whitespace-nowrap transition-all duration-200 ${
                    isActive 
                      ? 'z-10' 
                      : 'theme-text-muted hover:theme-text'
                  }`}
                >
                  <Icon 
                    className={`w-5 h-5 transition-all duration-200 category-icon ${
                      isActive ? 'scale-110 opacity-100' : 'opacity-60 group-hover/cat:opacity-100 group-hover/cat:scale-110'
                    }`}
                    style={{ 
                      color: isActive ? cat.color : undefined,
                    }}
                  />
                  <span className={`text-[12px] font-black uppercase tracking-tight relative z-10 transition-colors duration-200`}>
                    {cat.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
      
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow { animation: spin-slow 8s linear infinite; }
        
        input[type='range'].appearance-slider-vertical {
          -webkit-appearance: none;
          background: transparent;
        }
        input[type='range'].appearance-slider-vertical::-webkit-slider-thumb {
          -webkit-appearance: none;
          height: 36px;
          width: 36px;
          background: transparent;
          cursor: pointer;
        }
      `}</style>
    </nav>
  );
};

export default Navbar;