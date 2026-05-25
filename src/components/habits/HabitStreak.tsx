import React from 'react';
import { Habit } from '@/types/habito';
import { calcHabitStreak } from '@/lib/habito-utils';

interface HabitStreakProps {
  habit: Habit;
  completions: Record<string, Record<string, boolean>>;
}

export const HabitStreak: React.FC<HabitStreakProps> = ({ habit, completions }) => {
  const streak = calcHabitStreak(habit.id, completions);
  
  if (streak === 0) return null;

  return (
    <span className="text-[11px] text-[#c9a96e] flex items-center gap-1">
      🔥 {streak} días
    </span>
  );
};