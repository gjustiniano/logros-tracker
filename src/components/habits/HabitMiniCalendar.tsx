import React from 'react';
import { Habit } from '@/types/habito';
import { getDateKey } from '@/lib/habito-utils';

interface HabitMiniCalendarProps {
  habit: Habit;
  completions: Record<string, Record<string, boolean>>;
}

export const HabitMiniCalendar: React.FC<HabitMiniCalendarProps> = ({ habit, completions }) => {
  return (
    <div className="flex gap-1">
      {[...Array(7)].map((_, i) => {
        const d = new Date(); 
        d.setDate(d.getDate() - (6 - i));
        const dk = getDateKey(d);
        const done = !!completions[dk]?.[habit.id];
        const isToday = i === 6;
        return (
          <div 
            key={i} 
            className={`w-2 h-2 rounded-[2px] border ${done ? 'bg-[#5db88a] border-[#5db88a] shadow-[0_0_6px_rgba(93,184,138,0.4)]' : 'bg-[#1a1a1d] border-[rgba(255,255,255,0.07)]'} ${isToday ? 'border-[#c9a96e]' : ''}`} 
          />
        );
      })}
    </div>
  );
};