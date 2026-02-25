import React from 'react';
import { Link } from 'react-router-dom';
import { PredictionEvent } from '../types';
import { Zap, Target, Activity, BarChart3, AlertTriangle, CheckCircle2 } from 'lucide-react';

interface EventCardProps {
  event: PredictionEvent;
}

const EventCard: React.FC<EventCardProps> = ({ event }) => {
  const isReconciled = event.reconciliationStatus === 'reconciled';
  const priceCents = (event.currentOdds * 100).toFixed(0);

  return (
    <Link 
      to={`/event/${event.id}`}
      className={`theme-surface border theme-border-hard rounded-[32px] p-6 hover-3d transition-all cursor-pointer group flex flex-col h-full relative soft-shadow block overflow-hidden ${
        !isReconciled ? 'hover:bg-orange-500/5' : 'hover:bg-[#00e5ff]/5 hover-reconciled'
      }`}
    >
      <div className="absolute -right-4 -top-2 opacity-[0.03] rotate-12 pointer-events-none select-none group-hover:opacity-[0.05] transition-opacity">
        <span className="text-8xl font-black uppercase tracking-tighter">{event.platform}</span>
      </div>

      <div className="flex items-center justify-between mb-5 relative z-10">
        <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all border border-white/20 shadow-sm ${
          isReconciled 
            ? 'bg-britespeck-teal-filled' 
            : 'bg-unreconciled-filled unreconciled-pulse text-white'
        }`}>
          {isReconciled ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertTriangle className="w-3.5 h-3.5" />}
          {event.reconciliationStatus}
        </div>

        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 theme-bg theme-text-muted rounded text-[9px] font-black uppercase tracking-tighter border theme-border">
            {event.platform}
          </span>
        </div>
      </div>

      <h3 className="text-xl font-bold theme-text mb-3 group-hover:theme-text transition-colors leading-tight tracking-tight relative z-10">
        <span className={`${isReconciled ? 'group-hover:text-britespeck-teal' : 'group-hover:text-orange-500'} transition-colors`}>
          {event.title}
        </span>
      </h3>
      
      <div className="relative mb-8 z-10">
        <p className="theme-text-muted text-sm line-clamp-2 font-medium leading-relaxed opacity-80">
          {event.description}
        </p>
      </div>

      <div className={`mt-auto pt-6 border-t theme-border flex items-center justify-between transition-colors relative z-10 ${
        isReconciled ? 'group-hover:border-[#00e5ff]/30' : 'group-hover:border-orange-500/30'
      }`}>
        <div className="space-y-1">
          <p className={`text-[10px] theme-text-muted font-black uppercase tracking-widest transition-colors flex items-center gap-1 ${
            isReconciled ? 'group-hover:text-britespeck-teal' : 'group-hover:text-orange-500'
          }`}>
            <BarChart3 className="w-3 h-3" />
            "YES" PRICE
          </p>
          <div className="flex items-baseline gap-0.5">
            <span className="text-3xl font-black theme-text tracking-tighter">{priceCents}</span>
            <span className="text-sm font-black theme-text-muted uppercase">¢</span>
          </div>
        </div>
        
        <div className="space-y-1 text-right">
          <p className={`text-[10px] theme-text-muted font-black uppercase tracking-widest transition-colors ${
             isReconciled ? 'group-hover:text-britespeck-teal' : 'group-hover:text-orange-500'
          }`}>CONVICTION</p>
          <div className="flex items-center justify-end gap-3">
            <span className={`text-2xl font-black tracking-tighter ${!isReconciled ? 'text-orange-500' : 'text-tiffany-blue'}`}>{event.convictionScore}</span>
            <div className="w-12 h-1.5 theme-bg rounded-full overflow-hidden border theme-border hidden sm:block">
              <div 
                className={`h-full transition-all duration-700 ${!isReconciled ? 'bg-orange-500' : 'bg-tiffany-blue'}`}
                style={{ width: `${event.convictionScore}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default EventCard;