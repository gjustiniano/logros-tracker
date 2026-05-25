import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Habit } from '@/types/habito';
import { getDateKey, shouldDoOnDate } from '@/lib/habito-utils';
import { MONTHS_ES, DAYS_ES } from '@/lib/habito-utils';

interface WeekViewProps {
  habits: Habit[];
  completions: Record<string, Record<string, boolean>>;
  weekOffset: number;
  onWeekOffsetChange: (offset: number) => void;
  onToggleHabit: (habitId: string, dateKey: string) => void;
}

export const WeekView: React.FC<WeekViewProps> = ({ 
  habits, 
  completions, 
  weekOffset, 
  onWeekOffsetChange,
  onToggleHabit 
}) => {
  const today = new Date();
  const weekStart = new Date(today);
  weekStart.setDate(today.getDate() - today.getDay() + 1 + weekOffset * 7);
  
  const days = [...Array(7)].map((_, i) => {
    const d = new Date(weekStart);
    d.setDate(weekStart.getDate() + i);
    return d;
  });

  const startLabel = `${days[0].getDate()} ${MONTHS_ES[days[0].getMonth()]}`;
  const endLabel = `${days[6].getDate()} ${MONTHS_ES[days[6].getMonth()]}`;
  const todayKey = getDateKey(new Date());

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <button 
          onClick={() => onWeekOffsetChange(weekOffset - 1)} 
          className="p-2 hover:bg-[#1a1a1d] rounded-lg transition-colors"
        >
          <ChevronLeft size={18} />
        </button>
        <span className="font-playfair text-lg">{startLabel} – {endLabel}</span>
        <button 
          onClick={() => onWeekOffsetChange(Math.min(0, weekOffset + 1))} 
          className="p-2 hover:bg-[#1a1a1d] rounded-lg transition-colors"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      <div className="overflow-x-auto pb-4">
        <div className="min-w-[600px]">
          <div className="grid grid-cols-[180px_repeat(7,1fr)] gap-1 mb-2">
            <div />
            {days.map(d => {
              const dk = getDateKey(d);
              const isToday = dk === todayKey;
              return (
                <div key={dk} className={`text-center py-2 ${isToday ? 'text-[#c9a96e]' : 'text-[rgba(240,237,232,0.45)]'}`}>
                  <div className="text-[10px] font-bold uppercase tracking-wider">{DAYS_ES[d.getDay()]}</div>
                  <div className="text-sm">{d.getDate()}</div>
                </div>
              );
            })}
          </div>

          {habits.map(habit => (
            <div key={habit.id} className="grid grid-cols-[180px_repeat(7,1fr)] gap-1 mb-1">
              <div className="bg-[#141416] border border-[rgba(255,255,255,0.07)] rounded-lg p-2 text-xs font-medium truncate">
                {habit.emoji} {habit.name}
              </div>
              {days.map(d => {
                const dk = getDateKey(d);
                const active = shouldDoOnDate(habit, d);
                const done = !!completions[dk]?.[habit.id];
                const isFuture = d > today && dk !== todayKey;
                
                if (!active) return <div key={dk} className="opacity-10" />;
                
                return (
                  <button
                    key={dk}
                    disabled={isFuture}
                    onClick={() => onToggleHabit(habit.id, dk)}
                    className={`aspect-square rounded-lg border flex items-center justify-center transition-all ${done ? 'bg-[rgba(93,184,138,0.12)] border-[rgba(93,184,138,0.3)] text-[#5db88a]' : 'bg-[#141416] border-[rgba(255,255,255,0.07)] hover:border-[#5db88a]'} ${isFuture ? 'opacity-30 cursor-not-allowed' : ''} ${dk === todayKey ? 'border-[rgba(201,169,110,0.3)]' : ''}`}
                  >
                    {done && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};