import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { PredictionEvent } from '../types';
import { 
  ResponsiveContainer, AreaChart, Area, CartesianGrid, XAxis, YAxis, Tooltip 
} from 'recharts';
import { 
  ArrowLeft, Globe, ExternalLink, TrendingUp, Cpu, Database, ShieldCheck, Newspaper, BarChart3, Target, Radio, Clock, Activity
} from 'lucide-react';

interface EventDetailsProps {
  events: PredictionEvent[];
}

const EventDetails: React.FC<EventDetailsProps> = ({ events }) => {
  const { id } = useParams();
  const event = events.find(e => e.id === id || e.id === decodeURIComponent(id || ''));

  if (!event) return (
    <div className="p-20 text-center theme-bg min-h-screen flex flex-col items-center justify-center">
      <h2 className="text-2xl font-bold theme-text">Intelligence Node Not Found</h2>
      <p className="theme-text-muted mt-2">The requested terminal data has not been reconciled or is no longer available.</p>
      <Link to="/" className="text-tiffany-blue hover:underline mt-6 inline-block font-black uppercase tracking-widest text-xs">Back to Hub Terminal</Link>
    </div>
  );

  const isReconciled = event.reconciliationStatus === 'reconciled';
  const newsSources = event.sources.filter(s => s.type === 'news' || s.type === 'official' || s.type === 'social');

  // Helper to calculate source reconciliation integrity
  const calculateIntegrity = (reliability: number, lastUpdated: string) => {
    const timeDiff = Date.now() - new Date(lastUpdated).getTime();
    const hoursSinceUpdate = timeDiff / (1000 * 60 * 60);
    const recencyScore = Math.max(0, 100 - (hoursSinceUpdate * 4)); // Penalty for older data
    return Math.round((reliability * 0.7) + (recencyScore * 0.3));
  };

  // Color Constants
  const tiffanyBlue = "#0ABAB5";
  const unreconciledOrange = "#f97316";
  const sentimentColor = isReconciled ? tiffanyBlue : unreconciledOrange;

  return (
    <div className="max-w-7xl mx-auto p-6 pb-24 space-y-12 animate-in fade-in duration-500 theme-bg">
      {/* Refined Header */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
        <div className="lg:col-span-2">
          <Link to="/" className="flex items-center gap-2 theme-text-muted hover:text-tiffany-blue transition-colors text-sm font-bold uppercase tracking-tight group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Market Intelligence Hub
          </Link>
        </div>
        
        <div className="flex justify-start">
          <a 
            href={event.eventUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-6 px-10 bg-emerald-500 text-white rounded-[24px] text-xs font-black uppercase tracking-[0.25em] hover:bg-emerald-600 transition-all flex items-center justify-center gap-3 shadow-[0_20px_40px_-12px_rgba(16,185,129,0.4)] hover-3d"
          >
            Trade on {event.platform}
            <ExternalLink className="w-5 h-5" />
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 space-y-8">
          
          {/* PILLAR 1: INTELLIGENCE CONVERGENCE */}
          <section className="theme-surface p-10 rounded-[44px] border theme-border-hard soft-shadow relative overflow-hidden">
             <div className={`absolute top-0 right-0 px-8 py-3 rounded-bl-[32px] text-xs font-black uppercase tracking-widest transition-all z-10 ${
               isReconciled ? 'bg-britespeck-teal-filled' : 'bg-unreconciled-filled unreconciled-pulse shadow-lg'
             }`}>
               {event.reconciliationStatus}
             </div>

            <div className="mb-10">
              <div className="flex items-center gap-3 mb-2">
                <Target className="w-4 h-4 text-tiffany-blue" />
                <span className="text-[10px] font-black text-tiffany-blue uppercase tracking-[0.2em]">{event.platform} CONTRACT</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-black theme-text tracking-tight leading-[1]">{event.title}</h2>
              <p className="mt-6 text-lg theme-text-muted font-medium leading-relaxed max-w-2xl">{event.description}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
               <div className="theme-bg p-6 rounded-[28px] border theme-border">
                  <p className="text-[10px] font-black theme-text-muted uppercase mb-2 tracking-widest">Market Probability</p>
                  <p className="text-5xl font-black theme-text tracking-tighter">{(event.currentOdds * 100).toFixed(0)}%</p>
               </div>
               <div className="theme-bg p-6 rounded-[28px] border theme-border">
                  <p className="text-[10px] font-black theme-text-muted uppercase mb-2 tracking-widest">Conviction Score</p>
                  <p className="text-5xl font-black text-tiffany-blue tracking-tighter">{event.convictionScore}</p>
               </div>
               <div className="theme-bg p-6 rounded-[28px] border theme-border">
                  <p className="text-[10px] font-black theme-text-muted uppercase mb-2 tracking-widest">Volatility Rating</p>
                  <p className={`text-2xl font-black mt-2 tracking-tight ${
                    event.volatilityRating === 'Extreme' ? 'text-red-500' : 'theme-text'
                  }`}>{event.volatilityRating}</p>
               </div>
            </div>

            <div className="space-y-6">
              <div className="p-8 bg-[#0ABAB5]/5 rounded-[32px] border theme-border relative group">
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-16 bg-tiffany-blue rounded-r-full"></div>
                <h4 className="flex items-center gap-2 theme-text font-black text-[11px] uppercase tracking-widest mb-4">
                  <Cpu className="w-4 h-4 text-tiffany-blue" />
                  Terminal Summary
                </h4>
                <p className="theme-text text-xl leading-relaxed font-bold italic">
                  "{event.analysisSummary}"
                </p>
              </div>
            </div>
          </section>

          {/* PILLAR 2: MARKET TRAJECTORY */}
          <section className="theme-surface p-10 rounded-[44px] border theme-border-hard soft-shadow">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h3 className="text-2xl font-black theme-text tracking-tight">Market Divergence Graph</h3>
                <p className="text-sm theme-text-muted font-bold">Analysis: Platform Price vs. Grounded Sentiment Path</p>
              </div>
              <div className="w-14 h-14 theme-bg rounded-2xl border theme-border flex items-center justify-center">
                <BarChart3 className="w-7 h-7 text-tiffany-blue" />
              </div>
            </div>

            <div className="h-[400px] w-full bg-slate-500/5 rounded-3xl p-6 border theme-border">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={event.history}>
                  <defs>
                    <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={tiffanyBlue} stopOpacity={0.4}/>
                      <stop offset="95%" stopColor={tiffanyBlue} stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorSentiment" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={sentimentColor} stopOpacity={0.15}/>
                      <stop offset="95%" stopColor={sentimentColor} stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
                  <XAxis dataKey="timestamp" hide />
                  <YAxis domain={[0, 1]} hide />
                  <Tooltip 
                    contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 20px 40px -10px rgba(0,0,0,0.1)', fontWeight: 'bold' }}
                  />
                  <Area type="monotone" dataKey="newsSentiment" stroke={sentimentColor} fill="url(#colorSentiment)" strokeWidth={2} strokeDasharray="5 5" opacity={0.6} />
                  <Area type="monotone" dataKey="price" stroke={tiffanyBlue} fill="url(#colorPrice)" strokeWidth={6} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </section>
        </div>

        {/* PILLAR 3: DATA INTEGRITY PILLAR */}
        <section className="space-y-6 lg:sticky lg:top-32">
          <div className="theme-surface p-8 rounded-[44px] border theme-border-hard soft-shadow flex flex-col h-full">
            <div className="flex items-center gap-3 mb-8">
               <Database className="w-7 h-7 text-tiffany-blue" />
               <h3 className="text-xl font-black theme-text">Market Source Path</h3>
            </div>

            <div className="space-y-4">
              {/* PRIMARY TRADING NODE */}
              <a 
                href={event.eventUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-5 rounded-[24px] bg-slate-900 border border-[#0ABAB5]/50 transition-all hover:bg-slate-800 group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-16 h-16 bg-[#0ABAB5]/10 rounded-full -mr-8 -mt-8"></div>
                <div className="flex items-center justify-between mb-3 relative z-10">
                  <div className="w-10 h-10 bg-tiffany-blue rounded-xl flex items-center justify-center">
                    <Activity className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-[9px] font-black text-white uppercase tracking-widest bg-tiffany-blue px-2 py-1 rounded">
                    LIVE TRADING NODE
                  </span>
                </div>
                <p className="text-xs font-black text-white uppercase tracking-tight mb-1 truncate">{event.platform} Order Book</p>
                <p className="text-[9px] font-bold text-[#0ABAB5]/80 uppercase tracking-widest">Primary Exchange Link</p>
              </a>

              {/* RECONCILIATION SOURCES */}
              {event.sources.map((source, idx) => (
                <a 
                  key={idx}
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-5 rounded-[24px] theme-bg border theme-border transition-all hover:border-tiffany-blue group"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center">
                      {source.type === 'news' ? <Newspaper className="w-5 h-5 text-tiffany-blue" /> : <Globe className="w-5 h-5 text-emerald-400" />}
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="text-[9px] font-black text-tiffany-blue uppercase tracking-widest bg-[#0ABAB5]/10 px-2 py-1 rounded">
                        {source.reliability}% TRUST
                      </span>
                    </div>
                  </div>
                  <p className="text-xs font-black theme-text uppercase tracking-tight mb-1 truncate">{source.name}</p>
                  <p className="text-[9px] font-bold theme-text-muted uppercase tracking-widest opacity-60">
                    {new URL(source.url).hostname}
                  </p>
                </a>
              ))}
            </div>

            <div className="mt-auto pt-8 border-t theme-border mt-10">
               <div className="bg-slate-900 rounded-[32px] p-8 text-white shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-[#0ABAB5]/10 rounded-full -mr-12 -mt-12"></div>
                  <h4 className="text-[10px] font-black mb-4 flex items-center gap-2 text-tiffany-blue uppercase tracking-[0.3em]">
                    <ShieldCheck className="w-4 h-4" />
                    Forensic Verdict
                  </h4>
                  <p className="text-xs text-white/90 leading-relaxed font-bold italic">
                    {isReconciled 
                      ? "Full alignment detected between order book depth and grounded intelligence path."
                      : "Grounded data suggests price divergence. High probability of alpha in current platform spread."
                    }
                  </p>
               </div>
            </div>
          </div>
        </section>
      </div>

      {/* FORENSIC INTELLIGENCE WIRE */}
      <section className="space-y-8 pt-8">
        <div className="flex items-center justify-between px-2">
           <div className="flex items-center gap-4">
              <div className="flex items-center justify-center w-12 h-12 bg-tiffany-blue rounded-2xl shadow-lg shadow-[#0ABAB5]/20">
                <Radio className="w-6 h-6 text-white animate-pulse" />
              </div>
              <div className="space-y-0.5">
                <h2 className="text-3xl font-black theme-text tracking-tighter">Forensic Intelligence Wire</h2>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></div>
                  <span className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.2em]">Real-time Reconciliation Feed</span>
                </div>
              </div>
           </div>
           <div className="hidden md:flex items-center gap-3 px-4 py-2 theme-surface border theme-border rounded-full text-[10px] font-black theme-text-muted uppercase tracking-widest">
             <Clock className="w-3 h-3" />
             Last Grounded: {new Date().toLocaleTimeString()}
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
          {newsSources.length > 0 ? (
            newsSources.map((source, idx) => {
              const integrityScore = calculateIntegrity(source.reliability, source.lastUpdated);
              
              return (
                <a 
                  key={idx}
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="plastic-tile p-8 rounded-[32px] flex flex-col justify-between group h-full border theme-border"
                >
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                         <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center border border-white/5 shadow-inner">
                            {source.name.toLowerCase().includes('wsj') ? <span className="text-white font-black text-xs">WSJ</span> : 
                             source.name.toLowerCase().includes('bloomberg') ? <span className="text-white font-black text-xs italic">B</span> :
                             source.name.toLowerCase().includes('cnbc') ? <span className="text-white font-black text-xs">NBC</span> :
                             source.name.toLowerCase().includes('fox') ? <span className="text-white font-black text-xs">FOX</span> :
                             source.type === 'official' ? <Target className="w-5 h-5 text-emerald-400" /> : <Newspaper className="w-5 h-5 text-tiffany-blue" />}
                         </div>
                         <div className="flex flex-col">
                           <span className="text-[10px] font-black theme-text uppercase tracking-widest">{source.type} Terminal</span>
                           <span className="text-[8px] font-bold theme-text-muted uppercase tracking-widest">Authenticated Source</span>
                         </div>
                      </div>
                      <div className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-sm ${
                        source.reliability >= 85 ? 'bg-emerald-500 text-white' : 'bg-amber-500 text-white'
                      }`}>
                        {source.reliability}% TRUST
                      </div>
                    </div>

                    <h4 className="text-xl font-bold theme-text leading-tight group-hover:text-tiffany-blue transition-colors">
                      {source.name}
                    </h4>

                    {/* RECONCILIATION FEATURE: METRIC COMPARISON */}
                    <div className="mt-4 p-4 theme-bg rounded-[24px] border theme-border space-y-3">
                       <div className="flex justify-between items-center">
                          <span className="text-[9px] font-black theme-text-muted uppercase tracking-[0.2em]">Forensic Sync Status</span>
                          <span className={`text-[10px] font-black uppercase ${integrityScore > 85 ? 'text-emerald-500' : integrityScore > 60 ? 'text-amber-500' : 'text-red-500'}`}>
                            {integrityScore > 85 ? 'Synchronized' : integrityScore > 60 ? 'Stale Path' : 'Degraded Node'}
                          </span>
                       </div>
                       <div className="relative h-1.5 w-full bg-slate-200/50 rounded-full overflow-hidden">
                          <div 
                            className={`h-full transition-all duration-1000 ${integrityScore > 85 ? 'bg-emerald-500' : integrityScore > 60 ? 'bg-amber-500' : 'bg-red-500'}`}
                            style={{ width: `${integrityScore}%` }}
                          />
                       </div>
                       <div className="flex justify-between items-center opacity-60">
                          <span className="text-[8px] font-black theme-text-muted uppercase tracking-widest">Recency Score</span>
                          <span className="text-[8px] font-black theme-text uppercase">{new Date(source.lastUpdated).toLocaleDateString()}</span>
                       </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t theme-border flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Globe className="w-4 h-4 text-slate-400" />
                      <span className="text-[11px] font-black theme-text-muted uppercase tracking-widest truncate max-w-[120px]">
                        {new URL(source.url).hostname}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-[10px] font-bold theme-text-muted uppercase tracking-widest">
                      <Clock className="w-3.5 h-3.5" />
                      {new Date(source.lastUpdated).toLocaleTimeString()}
                    </div>
                  </div>
                </a>
              );
            })
          ) : (
            <div className="col-span-full py-20 theme-surface border-2 border-dashed theme-border rounded-[44px] flex flex-col items-center justify-center gap-4 text-center opacity-40">
              <Database className="w-12 h-12 text-slate-400" />
              <div className="space-y-1">
                <p className="text-sm font-black uppercase tracking-widest theme-text">Gathering Grounded Intelligence...</p>
                <p className="text-[10px] font-bold uppercase tracking-widest theme-text-muted">Synchronizing News Terminal Nodes</p>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default EventDetails;