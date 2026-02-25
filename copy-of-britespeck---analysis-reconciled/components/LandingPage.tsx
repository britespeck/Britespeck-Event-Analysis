import React from 'react';
import { ArrowRight, ShieldCheck, BarChart3, Database, Radio, Info, Newspaper, Share2, Globe, Link as LinkIcon, ExternalLink, Zap } from 'lucide-react';

interface LandingPageProps {
  onLogin: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onLogin }) => {
  const nodes = [
    { name: 'Kalshi', color: 'bg-emerald-500' },
    { name: 'Polymarket', color: 'bg-indigo-500' },
    { name: 'Robinhood', color: 'bg-green-500' },
    { name: 'PredictIt', color: 'bg-blue-500' },
    { name: 'Coinbase', color: 'bg-slate-400' },
    { name: 'Fanatics', color: 'bg-red-500' },
    { name: 'DraftKings', color: 'bg-emerald-400' },
    { name: 'FanDuel', color: 'bg-sky-500' },
  ];

  return (
    <div className="min-h-screen bg-white overflow-hidden selection:bg-indigo-100 selection:text-indigo-900 flex flex-col">
      <div className="flex-1">
        {/* Premium Header */}
        <header className="px-8 h-24 flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-4 group cursor-pointer">
            <div className="flex flex-col">
              <h1 className="text-4xl font-black tracking-tight text-slate-900 leading-none">Britespeck</h1>
              <p className="text-[10px] font-black text-britespeck-teal uppercase tracking-widest mt-1.5 opacity-100">Analysis Reconciled</p>
            </div>
          </div>
          
          <div className="flex items-center gap-8">
            <nav className="hidden lg:flex items-center gap-10">
              <a href="#" className="text-sm font-black text-slate-400 hover:text-slate-900 transition-colors uppercase tracking-widest">Protocol</a>
              <a href="#" className="text-sm font-black text-slate-400 hover:text-slate-900 transition-colors uppercase tracking-widest">Analytics</a>
              <a href="#" className="text-sm font-black text-slate-400 hover:text-slate-900 transition-colors uppercase tracking-widest">Nodes</a>
            </nav>
            <button 
              onClick={onLogin}
              className="px-8 py-3 text-white rounded-2xl text-xs font-black uppercase tracking-widest plastic-tiffany-btn transition-all soft-shadow hover-3d"
            >
              Launch Terminal
            </button>
          </div>
        </header>

        {/* Dynamic Hero Section */}
        <section className="relative pt-8 pb-32 px-8 overflow-hidden">
          {/* Background Accents */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-40">
             <div className="absolute top-20 right-[10%] w-[500px] h-[500px] bg-indigo-100/50 rounded-full blur-[120px]"></div>
             <div className="absolute bottom-0 left-[10%] w-[400px] h-[400px] bg-purple-100/50 rounded-full blur-[100px]"></div>
          </div>

          <div className="max-w-7xl mx-auto">
            {/* Global Markets Horizontal Menu Bar */}
            <div className="bg-slate-900 rounded-[32px] p-1 shadow-2xl border border-slate-800 hover-3d w-full group mb-16">
              <div className="bg-white/5 backdrop-blur-md rounded-[28px] px-8 py-3.5 border border-white/10">
                 <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                       <div className="w-9 h-9 rounded-xl bg-[#0ABAB5]/10 border border-[#0ABAB5]/30 flex items-center justify-center">
                          <Zap className="w-4.5 h-4.5 text-[#0ABAB5]" />
                       </div>
                       <div className="flex items-center gap-4">
                          <h4 className="text-[#0ABAB5] font-black text-xs tracking-widest uppercase">Markets</h4>
                       </div>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-2">
                       {nodes.map(node => (
                         <div key={node.name} className={`flex items-center gap-2 px-3 py-2.5 bg-white/5 rounded-xl border border-white/5 group/node transition-all hover:bg-white/10 whitespace-nowrap ${node.name === 'Kalshi' ? 'border-emerald-500/30 bg-emerald-500/5' : ''}`}>
                           <div className={`w-1.5 h-1.5 rounded-full ${node.color} shadow-[0_0_10px_rgba(255,255,255,0.15)]`}></div>
                           <span className={`text-[10px] font-black uppercase tracking-widest ${node.name === 'Kalshi' ? 'text-emerald-400' : 'text-slate-300'}`}>{node.name}</span>
                         </div>
                       ))}
                    </div>
                 </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              <div className="space-y-12 relative z-10">
                <div className="space-y-10">
                  <h2 className="text-2xl lg:text-[38px] font-black text-slate-900 leading-tight tracking-tighter">
                    Own your Prediction, <br/>
                    <span className="text-[#0ABAB5]">Analysis Reconciled → Trade live!</span>
                  </h2>
                  
                  <p className="text-xl text-slate-500 font-bold leading-relaxed max-w-lg">
                    The ultimate event analytics software. Reconciling Kalshi, Robinhood, and Polymarket order books with real-world intelligence.
                  </p>

                  <div className="flex flex-col sm:flex-row items-center gap-8">
                    <button 
                      onClick={onLogin}
                      className="w-full sm:w-auto px-12 py-6 text-white rounded-[32px] text-lg font-black uppercase tracking-tight plastic-tiffany-btn transition-all shadow-2xl hover-3d flex items-center justify-center gap-4 group"
                    >
                      Launch Terminal
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                    </button>
                    
                    <div className="flex flex-col gap-3">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Primary Analytics Nodes</p>
                      <div className="flex -space-x-3">
                          <div className="w-12 h-12 rounded-full bg-emerald-500 border-4 border-white flex items-center justify-center text-slate-900 text-xs font-black shadow-xl hover:scale-110 transition-transform z-30">K</div>
                          <div className="w-12 h-12 rounded-full bg-green-500 border-4 border-white flex items-center justify-center text-white text-xs font-black shadow-xl hover:scale-110 transition-transform z-20">R</div>
                          <div className="w-12 h-12 rounded-full bg-indigo-600 border-4 border-white flex items-center justify-center text-white text-xs font-black shadow-xl hover:scale-110 transition-transform z-10">P</div>
                          <div className="w-12 h-12 rounded-full bg-slate-100 border-4 border-white flex items-center justify-center text-slate-400 text-[10px] font-black shadow-xl">+14</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Visual Anchor Showcase */}
              <div className="relative group perspective-1000 hidden lg:block">
                 <div className="relative z-10 bg-white p-2 rounded-[56px] shadow-2xl border border-slate-200 hover-3d transition-transform duration-[1.2s]">
                    <div className="bg-slate-50 rounded-[50px] overflow-hidden p-8 border border-slate-100">
                       <div className="flex items-center justify-between mb-8">
                          <div className="flex items-center gap-3">
                             <div className="w-10 h-10 bg-slate-900 rounded-2xl flex items-center justify-center text-white">
                                <Zap className="w-5 h-5 text-indigo-500" />
                             </div>
                             <h4 className="text-slate-900 font-black text-sm uppercase tracking-widest">Live Kalshi Feed</h4>
                          </div>
                          <div className="flex items-center gap-2">
                             <span className="text-[8px] font-black text-emerald-500 uppercase">Synchronized</span>
                             <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></div>
                          </div>
                       </div>
                       <div className="space-y-6">
                          <div className="h-4 w-3/4 bg-slate-200 rounded-full"></div>
                          <div className="h-40 bg-white rounded-3xl border border-slate-200 shadow-inner flex items-end justify-between p-6 overflow-hidden relative">
                             {[40, 70, 45, 90, 65, 80, 50].map((h, i) => (
                               <div key={i} className="w-8 bg-indigo-500/20 rounded-t-xl transition-all duration-1000 group-hover:bg-indigo-500" style={{ height: `${h}%` }}></div>
                             ))}
                             <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent"></div>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                             <div className="h-20 bg-emerald-50 rounded-3xl border border-emerald-100 p-4 flex flex-col justify-center">
                                <span className="text-[9px] font-black text-emerald-600 uppercase tracking-widest mb-1">Price Parity</span>
                                <span className="text-xl font-black text-slate-900 tracking-tighter">100%</span>
                             </div>
                             <div className="h-20 bg-indigo-50 rounded-3xl border border-indigo-100 p-4 flex flex-col justify-center">
                                <span className="text-[9px] font-black text-indigo-600 uppercase tracking-widest mb-1">Conviction</span>
                                <span className="text-xl font-black text-slate-900 tracking-tighter">Alpha-9</span>
                             </div>
                          </div>
                       </div>
                    </div>
                 </div>
                 <div className="absolute -inset-12 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none -z-10 group-hover:bg-indigo-500/10 transition-colors"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Pillar Grid */}
        <section className="bg-slate-50 py-32 px-8">
          <div className="max-w-7xl mx-auto space-y-24">
            <div className="text-center max-w-3xl mx-auto space-y-6">
              <h3 className="text-[11px] font-black text-[#0ABAB5] uppercase tracking-[0.4em]">The Britespeck Standard</h3>
              <h2 className="text-5xl font-black text-slate-900 tracking-tighter leading-tight">Universal Analysis, <br/> Reconciled to Truth.</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {/* Pillar 1 */}
              <div className="bg-white p-12 rounded-[50px] border border-slate-100 hover-3d soft-shadow group relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="w-20 h-20 bg-indigo-50 rounded-[28px] flex items-center justify-center mb-10 group-hover:scale-110 transition-transform shadow-inner">
                  <Database className="w-10 h-10 text-indigo-600" />
                </div>
                <h4 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">Order Books</h4>
                <p className="text-slate-500 font-bold leading-relaxed">
                  Aggregated depth from Kalshi, Robinhood, and Polymarket. No more platform switching.
                </p>
              </div>

              {/* Pillar 2 */}
              <div className="bg-white p-12 rounded-[50px] border border-slate-100 hover-3d soft-shadow group relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-purple-50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="w-20 h-20 bg-purple-50 rounded-[28px] flex items-center justify-center mb-10 group-hover:scale-110 transition-transform shadow-inner">
                  <BarChart3 className="w-10 h-10 text-purple-500" />
                </div>
                <h4 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">Forensic Visualization</h4>
                <p className="text-slate-500 font-bold leading-relaxed">
                  Deep analysis of contract volatility using high-fidelity vector path tracing.
                </p>
              </div>

              {/* Pillar 3 */}
              <div className="bg-white p-12 rounded-[50px] border border-slate-100 hover-3d soft-shadow group relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-emerald-50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="w-20 h-20 bg-emerald-50 rounded-[28px] flex items-center justify-center mb-10 group-hover:scale-110 transition-transform shadow-inner">
                  <ShieldCheck className="w-10 h-10 text-emerald-500" />
                </div>
                <h4 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">Grounding Protocol</h4>
                <p className="text-slate-500 font-bold leading-relaxed">
                  Every contract is reconciled against Bloomberg and WSJ terminals in real-time.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Reconciled CTA */}
        <section className="py-32 pb-48 px-8">
          <div className="max-w-6xl mx-auto rounded-[80px] reconciled-gradient p-24 text-center relative overflow-hidden shadow-[0_50px_100px_-20px_rgba(79,70,229,0.4)]">
             <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.25)_0%,transparent_60%)]"></div>
             <div className="relative z-10 space-y-12">
                <div className="inline-flex items-center gap-4 px-6 py-3 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
                   <ShieldCheck className="w-5 h-5 text-white" />
                   <span className="text-xs font-black text-white uppercase tracking-[0.3em]">Forensic Analytics Engine v1.0</span>
                </div>
                <h2 className="text-6xl md:text-8xl font-black text-white tracking-tighter leading-[0.9">Start Your Analysis.</h2>
                <p className="text-white/80 text-xl font-bold max-w-xl mx-auto leading-relaxed">
                  Join the network of professional analysts bridging the gap between speculation and reconciled truth.
                </p>
                <button 
                  onClick={onLogin}
                  className="px-20 py-8 text-slate-900 rounded-[40px] text-2xl font-black uppercase tracking-tight plastic-tiffany-btn hover:scale-105 active:scale-95 transition-all shadow-2xl hover-3d"
                >
                  Launch Terminal
                </button>
             </div>
             
             <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-white/10 rounded-full blur-[100px]"></div>
             <div className="absolute -top-40 -right-40 w-96 h-96 bg-indigo-400/20 rounded-full blur-[100px]"></div>
          </div>
        </section>
      </div>
      
      <footer className="bg-[#060b13] py-24 px-8 text-center relative overflow-hidden mt-auto">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-full opacity-10 pointer-events-none">
           <div className="absolute bottom-[-100px] left-1/4 w-[600px] h-[300px] bg-indigo-500 rounded-full blur-[120px]"></div>
           <div className="absolute bottom-[-100px] right-1/4 w-[600px] h-[300px] bg-emerald-500 rounded-full blur-[120px]"></div>
        </div>

        <div className="max-w-4xl mx-auto space-y-12 relative z-10">
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 transition-opacity hover:opacity-100 opacity-80">
             <span className="font-black text-emerald-400 hover:text-emerald-300 transition-colors text-sm tracking-tighter cursor-default uppercase">KALSHI</span>
             <span className="font-black text-green-400/50 hover:text-green-400 transition-colors text-sm tracking-tighter cursor-default uppercase">ROBINHOOD</span>
             <span className="font-black text-indigo-400/50 hover:text-indigo-400 transition-colors text-sm tracking-tighter cursor-default uppercase">POLYMARKET</span>
             <span className="font-black text-blue-400/50 hover:text-blue-400 transition-colors text-sm tracking-tighter cursor-default uppercase">COINBASE</span>
             <span className="font-black text-white/40 hover:text-white transition-colors text-sm tracking-tighter cursor-default uppercase">PREDICTIT</span>
          </div>
          
          <div className="space-y-6">
            <p className="font-black uppercase tracking-[0.4em] text-white text-base">Britespeck - Analysis Reconciled</p>
            <p className="font-medium text-slate-400 px-6 leading-relaxed max-w-2xl mx-auto text-sm md:text-base opacity-80">
              The single source of truth for global predictive contracts. 
              Bridging Kalshi, Robinhood, and Polymarket with high-fidelity 
              reconciliation from Bloomberg, WSJ, and Reuters.
            </p>
          </div>
          
          <div className="pt-8 border-t border-white/5 space-y-2">
            <p className="text-slate-500 font-bold uppercase tracking-[0.2em] text-[10px]">Forensic Reconciled™ Protocol v1.6.0</p>
            <p className="text-slate-600 font-bold uppercase tracking-widest text-[9px]">© 2026 Britespeck Universal Systems</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;