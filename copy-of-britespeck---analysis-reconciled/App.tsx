import { useState, useEffect, useCallback, useRef } from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import EventDetails from './components/EventDetails';
import LandingPage from './components/LandingPage';
import { PredictionEvent } from './types';
import { searchAndGenerateEvents, getCachedEvents, ForensicQuotaError } from './geminiService';
import { AlertCircle, Wifi, Clock, Database } from 'lucide-react';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    const mainElement = document.getElementById('main-content');
    if (mainElement) {
      mainElement.scrollTo({ top: 0, behavior: 'instant' });
    }
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AppContent() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('britespeck_auth_active') === 'true';
  });
  const [events, setEvents] = useState<PredictionEvent[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('Trending');
  const [isSearching, setIsSearching] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [error, setError] = useState<{message: string, isQuota: boolean} | null>(null);
  
  const navigate = useNavigate();
  const location = useLocation();
  const searchTimeoutRef = useRef<number | null>(null);

  const fetchEvents = async (query: string, category?: string, isBackground = false) => {
    if (isBackground) setIsSyncing(true);
    else setIsSearching(true);
    
    setError(null);
    try {
      const newEvents = await searchAndGenerateEvents(query, category);
      if (newEvents && newEvents.length > 0) {
        setEvents(prev => {
          // If background sync, we merge carefully. If foreground search, we replace to show freshness.
          if (isBackground) {
            const combined = [...newEvents, ...prev];
            return Array.from(new Map(combined.map(item => [item.id, item])).values())
              .sort((a, b) => b.convictionScore - a.convictionScore);
          }
          return newEvents;
        });
      }
    } catch (err: any) {
      console.error("Britespeck Bridge Failure:", err);
      if (err instanceof ForensicQuotaError) {
        setError({ message: "Forensic Quota Lock: Please wait 60s for node recovery.", isQuota: true });
      } else if (!isBackground && events.length === 0) {
        setError({ message: "Forensic Node Timeout. Rapid retry initiated.", isQuota: false });
      }
      setTimeout(() => setError(null), 5000);
    } finally {
      setIsSearching(false);
      setIsSyncing(false);
    }
  };

  const handleCategoryChange = useCallback(async (category: string) => {
    setActiveCategory(category);
    if (location.pathname !== '/') navigate('/');

    const query = category === 'Trending' 
      ? "latest trending live prediction markets on Kalshi and Polymarket" 
      : `active live ${category} prediction contracts from all platforms`;

    const cached = getCachedEvents(query, category);
    if (cached) {
      setEvents(cached);
      // Background sync to update prices
      fetchEvents(query, category, true);
    } else {
      await fetchEvents(query, category);
    }
  }, [location.pathname, navigate]);

  useEffect(() => {
    if (isAuthenticated && events.length === 0) {
      handleCategoryChange('Trending');
    }
  }, [isAuthenticated, handleCategoryChange, events.length]);

  const handleDeepSearch = (query: string) => {
    if (!query.trim()) return;
    if (searchTimeoutRef.current) window.clearTimeout(searchTimeoutRef.current);
    searchTimeoutRef.current = window.setTimeout(() => {
      fetchEvents(query);
    }, 100);
  };

  const login = () => {
    localStorage.setItem('britespeck_auth_active', 'true');
    setIsAuthenticated(true);
  };

  const logout = () => {
    setIsAuthenticated(false);
    setSearchTerm('');
    setActiveCategory('Trending');
    setEvents([]);
    localStorage.clear();
  };

  const filteredEvents = events.filter(e => {
    const matchesSearch = !searchTerm || 
      e.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
      e.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'Trending' || e.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen flex flex-col theme-bg relative">
      <ScrollToTop />
      
      {(isSyncing || isSearching) && (
        <div className="fixed bottom-10 right-10 z-[20000] flex items-center gap-4 px-6 py-3 bg-slate-900 rounded-[24px] border border-white/10 shadow-2xl animate-in slide-in-from-bottom-10 fade-in duration-300">
          <div className="relative">
             <Wifi className="w-5 h-5 text-tiffany-blue" />
             <div className="absolute inset-0 bg-[#0ABAB5] blur-md opacity-40 animate-pulse" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-white uppercase tracking-widest">Real-Time Syncing</span>
            <span className="text-[8px] font-bold text-slate-400 uppercase tracking-[0.2em]">Updating Forensic Order Books...</span>
          </div>
        </div>
      )}

      {error && (
        <div className="fixed top-32 left-1/2 -translate-x-1/2 z-[20000] animate-in slide-in-from-top-4 fade-in duration-300 w-full px-6 flex justify-center">
          <div className={`${error.isQuota ? 'bg-[#0ABAB5]' : 'bg-amber-500'} border-2 ${error.isQuota ? 'border-[#0ABAB5]/50' : 'border-amber-600'} rounded-2xl p-6 shadow-2xl flex items-center gap-5 text-white min-w-[320px] max-w-lg`}>
            {error.isQuota ? <Clock className="w-8 h-8 animate-pulse" /> : <AlertCircle className="w-8 h-8" />}
            <div className="flex flex-col">
              <p className="text-xs font-black uppercase tracking-[0.2em] opacity-70 mb-1">
                {error.isQuota ? 'Protocol Rate Limit' : 'Bridge Error'}
              </p>
              <p className="text-sm font-black uppercase tracking-widest leading-tight">{error.message}</p>
            </div>
            <button 
              onClick={() => setError(null)}
              className="ml-auto p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              <span className="text-[10px] font-black uppercase tracking-widest">Dismiss</span>
            </button>
          </div>
        </div>
      )}

      {isAuthenticated && (
        <Navbar 
          onSearch={setSearchTerm} 
          onDeepSearch={handleDeepSearch} 
          isSearching={isSearching} 
          onLogout={logout}
          activeCategory={activeCategory}
          onCategoryChange={handleCategoryChange}
        />
      )}
      
      <main id="main-content" className="flex-1 overflow-auto">
        <Routes>
          <Route 
            path="/" 
            element={
              isAuthenticated ? (
                <Dashboard 
                  events={filteredEvents} 
                  isSearching={isSearching} 
                  activeCategory={activeCategory} 
                />
              ) : (
                <LandingPage onLogin={login} />
              )
            } 
          />
          <Route 
            path="/event/:id" 
            element={isAuthenticated ? <EventDetails events={events} /> : <Navigate to="/" />} 
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  );
}

export default App;