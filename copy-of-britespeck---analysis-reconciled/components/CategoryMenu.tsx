import React from 'react';
import { 
  Flame, Globe, Zap, Users, Landmark, Coins, Cpu, CloudSun, Gamepad2, Activity 
} from 'lucide-react';

interface CategoryMenuProps {
  activeCategory: string;
  onCategoryChange: (cat: string) => void;
}

const CategoryMenu: React.FC<CategoryMenuProps> = ({ activeCategory, onCategoryChange }) => {
  const categories = [
    { name: 'Trending', icon: Flame },
    { name: 'Politics', icon: Landmark }, // Icon swapped from Globe
    { name: 'Sports', icon: Zap },
    { name: 'Culture', icon: Users },
    { name: 'Finance', icon: Activity }, // Icon swapped from Landmark
    { name: 'Crypto', icon: Coins },
    { name: 'Tech', icon: Cpu },
    { name: 'Climate', icon: CloudSun },
    { name: 'Gaming', icon: Gamepad2 },
    { name: 'Global', icon: Globe }, // Icon swapped from Activity
  ];

  return (
    <div className="theme-surface border-b sticky top-20 z-[9999] px-4 sm:px-6 py-4 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto">
        <div className="w-full bg-slate-900 rounded-[28px] p-1.5 shadow-2xl border border-slate-800">
          <div className="bg-white/5 backdrop-blur-xl rounded-[22px] p-1.5 border border-white/5">
            <div className="flex flex-nowrap items-center justify-between gap-1.5 overflow-x-auto no-scrollbar lg:overflow-visible">
              {categories.map((cat) => {
                const Icon = cat.icon;
                const isActive = activeCategory === cat.name;
                return (
                  <button
                    key={cat.name}
                    onClick={() => onCategoryChange(cat.name)}
                    className={`flex-1 min-w-fit flex items-center justify-center gap-3 py-3.5 px-4 lg:px-5 rounded-[18px] transition-all duration-300 border ${
                      isActive 
                        ? 'bg-teal-500 border-teal-400 text-slate-900 shadow-lg shadow-teal-500/20' 
                        : 'bg-transparent border-transparent text-slate-400 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <Icon className={`w-6 h-6 ${isActive ? 'scale-110' : ''} transition-transform flex-shrink-0`} />
                    <span className={`text-[12px] font-black uppercase tracking-[0.1em] whitespace-nowrap ${isActive ? 'text-slate-900' : ''}`}>
                      {cat.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

export default CategoryMenu;