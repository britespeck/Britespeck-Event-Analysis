import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PredictionEvent } from '../types';
import EventCard from './EventCard';
import { 
  ResponsiveContainer, AreaChart, Area 
} from 'recharts';
import { 
  TrendingUp, ShieldCheck, Loader2, Wifi, 
  ArrowRight, Database, Newspaper, BarChart3, Zap, Activity, AlertTriangle, CheckCircle2, RefreshCcw,
  Search, Grid3X3, Mail, Users, Landmark, Star, Briefcase, ChevronRight
} from 'lucide-react';

interface DashboardProps {
  events: PredictionEvent[];
  isSearching?: boolean;
  activeCategory: string;
}

const categoryColors: Record<string, string> = {
  Trending: '#f97316',   // Orange
  Politics: '#0ABAB5',   // Tiffany Blue
  Sports: '#f97316',     // Orange
  Culture: '#f97316',    // Orange
  Finance: '#0ABAB5',    // Tiffany Blue
  Crypto: '#f97316',     // Orange
  Tech: '#0ABAB5',       // Tiffany Blue
  Climate: '#0ABAB5',    // Tiffany Blue
  Gaming: '#f97316',     // Orange
  Global: '#0ABAB5',     // Tiffany Blue
};

const SidebarHeader = ({ placeholder }: { placeholder: string }) => (
  <div className="p-6 space-y-4">
    {/* Search Records */}
    <div className="relative group">
      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors">
        <Search className="w-4.5 h-4.5" />
      </div>
      <input 
        type="text" 
        placeholder={placeholder}
        className="w-full h-11 pl-12 pr-12 bg-slate-50 border theme-border rounded-xl text-sm font-medium theme-text placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all"
      />
      <div className="absolute right-3 top-1/2 -translate-y-1/2 px-1.5 py-0.5 border theme-border rounded-md bg-white text-[10px] font-bold text-slate-400">
        ⌘K
      </div>
    </div>
  </div>
);

const SidebarMenuItem: React.FC<{ 
  label: string; 
  acronym: string; 
  isActive: boolean;
  onClick: () => void;
  activeColor: string;
}> = ({ 
  label, 
  acronym, 
  isActive,
  onClick,
  activeColor
}) => {
  return (
    <button 
      onClick={onClick}
      style={{ backgroundColor: isActive ? 'var(--tile-active-bg)' : undefined }}
      className={`relative w-full group flex items-center gap-4 pl-6 pr-4 py-3 rounded-2xl transition-all border ${
        isActive 
          ? 'theme-border shadow-sm' 
          : 'border-transparent hover:bg-slate-50/10 theme-text-muted'
      }`}
    >
      {/* Selection Accent Bar */}
      {isActive && (
        <div 
          className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-6 rounded-r-full shadow-lg z-10"
          style={{ backgroundColor: activeColor, boxShadow: `0 0 8px ${activeColor}80` }}
        ></div>
      )}
      
      {/* Icon Tile (The only part that pops up when the row is hovered) */}
      <div 
        className={`w-10 h-10 flex-shrink-0 rounded-xl flex items-center justify-center text-[10px] font-black tracking-tighter border transition-all duration-300 theme-surface ${
          isActive 
            ? 'theme-border shadow-lg -translate-y-1.5' 
            : 'theme-border shadow-sm group-hover:shadow-lg group-hover:-translate-y-1.5'
        }`}
        style={{ color: isActive ? activeColor : undefined }}
      >
        <span className={isActive ? '' : 'group-hover:text-indigo-500 transition-colors'}>{acronym}</span>
      </div>

      <span className={`text-sm font-bold flex-1 text-left transition-colors ${isActive ? 'theme-text' : 'theme-text-muted group-hover:theme-text'}`}>
        {label}
      </span>

      {isActive && (
        <div className="px-2 py-0.5 bg-slate-200/20 rounded-lg text-[9px] font-black theme-text-muted">
          24/7
        </div>
      )}
    </button>
  );
};

interface SubSidebarProps {
  activeSubCategory: string;
  onSubCategoryChange: (name: string) => void;
  activeColor: string;
}

const PoliticsSidebar: React.FC<SubSidebarProps> = ({ activeSubCategory, onSubCategoryChange, activeColor }) => {
  const regions = [
    { name: 'U.S', acronym: 'US' },
    { name: 'Europe', acronym: 'EU' },
    { name: 'Middle East', acronym: 'ME' },
    { name: 'Americas', acronym: 'AM' },
    { name: 'Asia', acronym: 'AS' },
    { name: 'World', acronym: 'WD' },
  ];

  return (
    <div className="w-[300px] flex-shrink-0 theme-surface border-r theme-border h-full flex flex-col animate-in slide-in-from-left-4 duration-500 overflow-y-auto no-scrollbar">
      <SidebarHeader placeholder="Search records..." />
      <nav className="px-3 space-y-1.5 pb-8">
        {regions.map((region) => (
          <SidebarMenuItem 
            key={region.name} 
            label={region.name} 
            acronym={region.acronym} 
            isActive={activeSubCategory === region.name} 
            onClick={() => onSubCategoryChange(region.name)}
            activeColor={activeColor}
          />
        ))}
      </nav>
    </div>
  );
};

const SportsSidebar: React.FC<SubSidebarProps> = ({ activeSubCategory, onSubCategoryChange, activeColor }) => {
  const sports = [
    { name: 'NBA', acronym: 'NB' },
    { name: 'American Football', acronym: 'AF' },
    { name: 'Football/Soccer', acronym: 'SO' },
    { name: 'Baseball', acronym: 'BB' },
    { name: 'Hockey', acronym: 'HK' },
    { name: 'Boxing', acronym: 'BX' },
    { name: 'MMA', acronym: 'MM' },
    { name: 'Cricket', acronym: 'CK' },
    { name: 'Esports', acronym: 'ES' },
    { name: 'Racing', acronym: 'RC' },
    { name: 'Extreme Sports', acronym: 'EX' },
  ];

  return (
    <div className="w-[300px] flex-shrink-0 theme-surface border-r theme-border h-full flex flex-col animate-in slide-in-from-left-4 duration-500 overflow-y-auto no-scrollbar">
      <SidebarHeader placeholder="Search sports..." />
      <nav className="px-3 space-y-1.5 pb-8">
        {sports.map((sport) => (
          <SidebarMenuItem 
            key={sport.name} 
            label={sport.name} 
            acronym={sport.acronym} 
            isActive={activeSubCategory === sport.name} 
            onClick={() => onSubCategoryChange(sport.name)}
            activeColor={activeColor}
          />
        ))}
      </nav>
    </div>
  );
};

const CultureSidebar: React.FC<SubSidebarProps> = ({ activeSubCategory, onSubCategoryChange, activeColor }) => {
  const items = [
    { name: 'Music', acronym: 'MU' },
    { name: 'Celebrity', acronym: 'CB' },
    { name: 'Film', acronym: 'FL' },
    { name: 'Social Media', acronym: 'SM' },
  ];

  return (
    <div className="w-[300px] flex-shrink-0 theme-surface border-r theme-border h-full flex flex-col animate-in slide-in-from-left-4 duration-500 overflow-y-auto no-scrollbar">
      <SidebarHeader placeholder="Search culture..." />
      <nav className="px-3 space-y-1.5 pb-8">
        {items.map((item) => (
          <SidebarMenuItem 
            key={item.name} 
            label={item.name} 
            acronym={item.acronym} 
            isActive={activeSubCategory === item.name} 
            onClick={() => onSubCategoryChange(item.name)}
            activeColor={activeColor}
          />
        ))}
      </nav>
    </div>
  );
};

const FinanceSidebar: React.FC<SubSidebarProps> = ({ activeSubCategory, onSubCategoryChange, activeColor }) => {
  const sectors = [
    { name: 'Wallstreet', acronym: 'WS' },
    { name: 'FED', acronym: 'FD' },
    { name: 'Mainstreet', acronym: 'MS' },
    { name: 'Commodities', acronym: 'CM' },
    { name: 'Global Economics', acronym: 'GE' },
  ];

  return (
    <div className="w-[300px] flex-shrink-0 theme-surface border-r theme-border h-full flex flex-col animate-in slide-in-from-left-4 duration-500 overflow-y-auto no-scrollbar">
      <SidebarHeader placeholder="Search finance..." />
      <nav className="px-3 space-y-1.5 pb-8">
        {sectors.map((sector) => (
          <SidebarMenuItem 
            key={sector.name} 
            label={sector.name} 
            acronym={sector.acronym} 
            isActive={activeSubCategory === sector.name} 
            onClick={() => onSubCategoryChange(sector.name)}
            activeColor={activeColor}
          />
        ))}
      </nav>
    </div>
  );
};

const Dashboard: React.FC<DashboardProps> = ({ events, isSearching, activeCategory }) => {
  const [activeSubCategory, setActiveSubCategory] = useState('');
  const activeColor = categoryColors[activeCategory] || '#6366f1';

  // Reset active sub-category when main category changes
  useEffect(() => {
    if (activeCategory === 'Politics') setActiveSubCategory('U.S');
    else if (activeCategory === 'Sports') setActiveSubCategory('NBA');
    else if (activeCategory === 'Culture') setActiveSubCategory('Music');
    else if (activeCategory === 'Finance') setActiveSubCategory('Wallstreet');
    else setActiveSubCategory('');
  }, [activeCategory]);

  const unreconciledCount = events.filter(e => e.reconciliationStatus === 'unreconciled').length;
  const reconciledCount = events.filter(e => e.reconciliationStatus === 'reconciled').length;

  const heroEvent = useMemo(() => {
    const unreconciled = events.find(e => e.reconciliationStatus === 'unreconciled' && e.platform === 'Kalshi');
    if (unreconciled) return unreconciled;
    return events.length > 0 ? events[0] : null;
  }, [events]);

  const gridEvents = useMemo(() => {
    if (!heroEvent) return [];
    return events.filter(e => e.id !== heroEvent.id).slice(0, 9);
  }, [events, heroEvent]);

  const isTrending = activeCategory === 'Trending';
  const isPolitics = activeCategory === 'Politics';
  const isSports = activeCategory === 'Sports';
  const isCulture = activeCategory === 'Culture';
  const isFinance = activeCategory === 'Finance';
  const hasSidebar = isPolitics || isSports || isCulture || isFinance;

  return (
    <div className={`flex min-h-screen theme-bg ${hasSidebar ? 'flex-row' : 'flex-col'}`}>
      
      {isPolitics && <PoliticsSidebar activeSubCategory={activeSubCategory} onSubCategoryChange={setActiveSubCategory} activeColor={activeColor} />}
      {isSports && <SportsSidebar activeSubCategory={activeSubCategory} onSubCategoryChange={setActiveSubCategory} activeColor={activeColor} />}
      {isCulture && <CultureSidebar activeSubCategory={activeSubCategory} onSubCategoryChange={setActiveSubCategory} activeColor={activeColor} />}
      {isFinance && <FinanceSidebar activeSubCategory={activeSubCategory} onSubCategoryChange={setActiveSubCategory} activeColor={activeColor} />}

      <div className={`flex-1 overflow-auto ${hasSidebar ? 'p-0' : ''}`}>
        <div className={`p-6 max-w-7xl mx-auto space-y-8 w-full flex-1 ${hasSidebar ? 'max-w-none' : ''}`}>
          
          {heroEvent ? (
            <section className="space-y-4 animate-in fade-in duration-300">
              <div className="flex items-center justify-between px-2">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <h2 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">Forensic Bridge Status</h2>
                    <div className="h-1 w-12 bg-slate-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-tiffany-blue transition-all duration-700" 
                        style={{ width: `${(reconciledCount / (events.length || 1)) * 100}%` }}
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-4 border-l theme-border pl-4">
                    <span className="text-[9px] font-bold text-orange-500 uppercase tracking-widest flex items-center gap-1">
                      {unreconciledCount} Unreconciled
                    </span>
                    <span className="text-[9px] font-bold text-tiffany-blue uppercase tracking-widest flex items-center gap-1">
                      {reconciledCount} Reconciled
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                      <span className="text-[9px] font-black theme-text-muted uppercase tracking-widest">Feed: Real-Time Active</span>
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></div>
                  </div>
                </div>
              </div>
              
              <Link 
                to={`/event/${heroEvent.id}`}
                className="group relative theme-surface border theme-border-hard rounded-[44px] overflow-hidden soft-shadow hover-3d transition-all cursor-pointer flex flex-col xl:flex-row min-h-[280px] block"
              >
                <div className="flex-1 p-6 lg:p-10 flex flex-col justify-between border-r theme-border transition-colors">
                  <div className="space-y-6">
                    <div className="flex items-center gap-3">
                      <div className={`px-4 py-2 rounded-full text-[11px] font-black uppercase tracking-widest border border-white/20 transition-all flex items-center gap-2.5 ${
                        heroEvent.reconciliationStatus === 'reconciled' 
                          ? 'bg-britespeck-teal-filled shadow-lg' 
                          : 'bg-unreconciled-filled unreconciled-pulse shadow-lg'
                      }`}>
                        {heroEvent.reconciliationStatus === 'reconciled' ? <CheckCircle2 className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
                        {heroEvent.reconciliationStatus}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h1 className="text-3xl lg:text-5xl font-black theme-text tracking-tighter leading-[0.95] transition-colors">
                        {heroEvent.title}
                      </h1>
                      <p className="text-base theme-text-muted font-bold leading-relaxed max-w-2xl opacity-80 line-clamp-2">
                        {heroEvent.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-10 pt-6 mt-6 border-t theme-border relative transition-colors">
                    <div className="space-y-1">
                      <p className="text-[9px] theme-text-muted font-black uppercase tracking-widest">Live Market Price</p>
                      <p className="text-4xl font-black theme-text tracking-tighter">{(heroEvent.currentOdds * 100).toFixed(0)}¢</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[9px] theme-text-muted font-black uppercase tracking-widest">Intelligence Conviction</p>
                      <p className="text-4xl font-black text-tiffany-blue tracking-tighter transition-colors">{heroEvent.convictionScore}</p>
                    </div>
                    <div className="flex-1 flex justify-end">
                      <div className="w-16 h-16 rounded-full flex items-center justify-center text-white plastic-tiffany-btn group-hover:scale-110 transition-transform shadow-xl">
                        <ArrowRight className="w-8 h-8" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="w-full xl:w-[280px] bg-slate-500/5 p-6 lg:p-10 flex flex-col justify-between border-l theme-border relative overflow-hidden transition-colors">
                  <div className="space-y-6 relative z-10">
                      <div className="space-y-4">
                        <h3 className="text-[10px] font-black theme-text uppercase tracking-widest flex items-center gap-2 transition-colors">
                            <TrendingUp className="w-4 h-4 text-tiffany-blue" />
                            Sentiment Path
                        </h3>
                        <div className="h-20 theme-bg rounded-[20px] border theme-border overflow-hidden p-1.5 pointer-events-none transition-colors">
                            <ResponsiveContainer width="100%" height="100%">
                              <AreaChart data={heroEvent.history}>
                                  <Area 
                                    type="monotone" 
                                    dataKey="newsSentiment" 
                                    stroke={heroEvent.reconciliationStatus === 'unreconciled' ? "#f97316" : "#0ABAB5"} 
                                    strokeWidth={3} 
                                    fill={heroEvent.reconciliationStatus === 'unreconciled' ? "#f9731615" : "#0ABAB515"} 
                                  />
                              </AreaChart>
                            </ResponsiveContainer>
                        </div>
                      </div>
                  </div>

                  <div className="mt-6 pt-6 border-t theme-border transition-colors">
                      <div className={`p-4 rounded-[24px] border relative overflow-hidden transition-all ${
                        heroEvent.reconciliationStatus === 'unreconciled' 
                          ? 'bg-orange-500/10 border-orange-500/30' 
                          : 'bg-slate-900 border-white/10'
                      }`}>
                        <h4 className={`text-[9px] font-black uppercase tracking-[0.2em] mb-1.5 ${
                          heroEvent.reconciliationStatus === 'unreconciled' ? 'text-orange-500' : 'text-tiffany-blue'
                        }`}>
                          {heroEvent.reconciliationStatus === 'unreconciled' ? 'Divergence' : 'Verdict'}
                        </h4>
                        <p className={`text-[13px] font-bold leading-relaxed italic line-clamp-3 ${
                          heroEvent.reconciliationStatus === 'unreconciled' ? 'text-orange-900' : 'text-white/90'
                        }`}>
                          "{heroEvent.analysisSummary}"
                        </p>
                      </div>
                  </div>
                </div>
              </Link>
            </section>
          ) : (
            <div className="h-[400px] theme-surface border theme-border-hard rounded-[36px] flex flex-col items-center justify-center gap-8 animate-in fade-in zoom-in-95 duration-700">
              <div className="relative">
                <div className="absolute inset-0 bg-tiffany-blue blur-3xl opacity-20 animate-pulse rounded-full" />
                <Zap className="w-16 h-16 text-tiffany-blue animate-bounce relative z-10" />
              </div>
              <div className="text-center space-y-4">
                <span className="block text-lg font-black theme-text uppercase tracking-[0.4em] animate-pulse">Establishing Live Bridge...</span>
                <p className="text-xs font-bold theme-text-muted max-w-md mx-auto px-6 opacity-60 leading-relaxed uppercase tracking-widest">
                  Reconciling real-time Kalshi and Polymarket order books with grounded news terminals via Gemini 3 Pro.
                </p>
              </div>
              {isSearching ? (
                <div className="flex items-center gap-3 px-6 py-3 bg-slate-900 text-white rounded-full text-[10px] font-black uppercase tracking-[0.3em] shadow-xl">
                  <Loader2 className="w-4 h-4 animate-spin text-tiffany-blue" />
                  Synchronizing High-Frequency Nodes...
                </div>
              ) : (
                <button 
                  onClick={() => window.location.reload()}
                  className="flex items-center gap-3 px-8 py-4 plastic-surface-btn rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] group transition-all"
                >
                  <RefreshCcw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
                  Reconnect Terminal
                </button>
              )}
            </div>
          )}

          <section className="space-y-8 pt-6">
            <div className="flex items-center justify-between px-2">
              <div className="space-y-1">
                <h2 className="text-3xl font-black theme-text tracking-tighter">Market Intelligence Feed</h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {events.length === 0 && isSearching ? (
                Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="h-[400px] theme-surface border theme-border rounded-[40px] flex items-center justify-center animate-pulse overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-tiffany-blue/5 to-transparent" />
                    <Activity className="w-8 h-8 text-tiffany-blue/20" />
                  </div>
                ))
              ) : (
                gridEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))
              )}
            </div>
          </section>
        </div>

        {isTrending && (
          <footer className="bg-[#060b13] py-24 px-8 text-center relative overflow-hidden mt-12 w-full border-t border-white/5">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-full opacity-10 pointer-events-none">
              <div className="absolute bottom-[-100px] left-1/4 w-[600px] h-[300px] bg-tiffany-blue rounded-full blur-[120px]"></div>
              <div className="absolute bottom-[-100px] right-1/4 w-[600px] h-[300px] bg-emerald-500 rounded-full blur-[120px]"></div>
            </div>

            <div className="max-w-4xl mx-auto space-y-12 relative z-10">
              <div className="space-y-8">
                <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10 transition-opacity hover:opacity-100 opacity-80">
                  <span className="font-black text-emerald-400 hover:text-emerald-300 transition-colors text-[13px] tracking-tighter cursor-default uppercase">KALSHI</span>
                  <span className="font-black text-tiffany-blue hover:text-white transition-colors text-[13px] tracking-tighter cursor-default uppercase">POLYMARKET</span>
                  <span className="font-black text-green-400 hover:text-green-300 transition-colors text-[13px] tracking-tighter cursor-default uppercase">ROBINHOOD</span>
                  <span className="font-black text-blue-400 hover:text-blue-300 transition-colors text-[13px] tracking-tighter cursor-default uppercase">PREDICTIT</span>
                  <span className="font-black text-slate-400 hover:text-white transition-colors text-[13px] tracking-tighter cursor-default uppercase">COINBASE</span>
                </div>

                <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10 transition-opacity hover:opacity-100 opacity-60">
                  <span className="font-black text-red-400 hover:text-red-300 transition-colors text-[12px] tracking-tighter cursor-default uppercase">FANATICS</span>
                  <span className="font-black text-emerald-500/80 hover:text-emerald-400 transition-colors text-[12px] tracking-tighter cursor-default uppercase">DRAFTKINGS</span>
                  <span className="font-black text-amber-400 hover:text-amber-300 transition-colors text-[12px] tracking-tighter cursor-default uppercase">MANIFOLD</span>
                  <span className="font-black text-sky-400 hover:text-sky-300 transition-colors text-[12px] tracking-tighter cursor-default uppercase">FANDUEL</span>
                </div>
              </div>
              
              <div className="space-y-6 pt-4">
                <p className="font-black uppercase tracking-[0.4em] text-white text-base">Britespeck - Analysis Reconciled</p>
                <p className="font-medium text-slate-400 px-6 leading-relaxed max-w-2xl mx-auto text-sm md:text-base opacity-80">
                  The single source of truth for global predictive contracts. 
                  Bridging Kalshi, Robinhood, Polymarket and more, all with high-fidelity 
                  reconciliation from Bloomberg, WSJ, Reuters and Gemini 3 Pro intelligence.
                </p>
              </div>
              
              <div className="pt-8 border-t border-white/5 space-y-2">
                <p className="text-slate-500 font-bold uppercase tracking-[0.2em] text-[10px]">Forensic Reconciled™ Protocol v1.8.0</p>
                <p className="text-slate-600 font-bold uppercase tracking-widest text-[9px]">© 2026 Britespeck Universal Systems</p>
              </div>
            </div>
          </footer>
        )}
      </div>
    </div>
  );
};

export default Dashboard;