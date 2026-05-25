import React from 'react';
import { motion } from 'framer-motion';
import { Trash2 } from 'lucide-react';
import { Habit } from '@/types/habito';
import { getDateKey } from '@/lib/habito-utils';

interface HabitListProps {
  habits: Habit[];
  completions: Record<string, Record<string, boolean>>;
  onToggleHabit: (habitId: string, dateKey: string) => void;
  onDeleteHabit: (id: string) => void;
}

export const HabitList: React.FC<HabitListProps> = ({ 
  habits, 
  completions, 
  onToggleHabit, 
  onDeleteHabit 
}) => {
  const todayKey = getDateKey(new Date());

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-3"
    >
      {habits.length === 0 ? (
        <div className="text-center py-16 opacity-40">
          <div className="text-4xl mb-4">✦</div>
          <h3 className="font-playfair text-xl mb-2">Comienza tu primera racha</h3>
          <p className="text-sm">Agrega un hábito y empieza a construir la mejor versión de ti.</p>
        </div>
      ) : (
        habits.map((habit, idx) => {
          const isDone = !!completions[todayKey]?.[habit.id];
          
          return (
            <motion.div
              key={habit.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className={`group relative flex items-center gap-4 p-4 bg-[#141416] border ${isDone ? 'border-[rgba(93,184,138,0.2)]' : 'border-[rgba(255,255,255,0.07)]'} rounded-2xl transition-all hover:border-[rgba(255,255,255,0.14)] hover:-translate-y-0.5`}
            >
              {isDone && <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#5db88a] rounded-l-2xl" />}
              
              <button 
                onClick={() => onToggleHabit(habit.id, todayKey)}
                className={`flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${isDone ? 'bg-[#5db88a] border-[#5db88a] shadow-[0_0_16px_rgba(93,184,138,0.3)]' : 'border-[rgba(255,255,255,0.14)] hover:border-[#5db88a]'}`}
              >
                {isDone && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-white"><polyline points="20 6 9 17 4 12"></polyline></svg>}
              </button>

              <div className="flex-1 min-w-0">
                <div className={`text-[15px] font-medium transition-colors ${isDone ? 'text-[rgba(240,237,232,0.7)]' : 'text-[#f0ede8]'}`}>
                  {habit.emoji} {habit.name}
                </div>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-[11px] font-medium text-[rgba(240,237,232,0.45)] uppercase tracking-wider">
                    {habit.freq === 'daily' ? 'Diario' : habit.freq === 'mon-fri' ? 'Lun-Vie' : habit.freq === 'weekends' ? 'Fines de semana' : 'Semanal'}
                  </span>
                </div>
              </div>

              <button 
                onClick={() => onDeleteHabit(habit.id)}
                className="opacity-0 group-hover:opacity-100 p-2 text-[rgba(240,237,232,0.45)] hover:text-[#e07070] hover:bg-[rgba(224,112,112,0.08)] rounded-lg transition-all"
              >
                <Trash2 size={14} />
              </button>
            </motion.div>
          );
        })
      )}
    </motion.div>
  );
};