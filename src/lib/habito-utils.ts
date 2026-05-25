import { Habit, Completions } from "@/types/habito";

export const DAYS_ES = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
export const MONTHS_ES = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

export const getDateKey = (date: Date) => {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
};

export const shouldDoOnDate = (habit: Habit, date: Date) => {
  const dow = date.getDay();
  if (habit.freq === 'daily') return true;
  if (habit.freq === 'mon-fri') return dow >= 1 && dow <= 5;
  if (habit.freq === 'weekends') return dow === 0 || dow === 6;
  if (habit.freq === 'weekly') return dow === habit.createdDow;
  return true;
};

export const calcHabitStreak = (habitId: string, completions: Completions) => {
  let streak = 0;
  for (let i = 0; i < 365; i++) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dk = getDateKey(d);
    if (completions[dk]?.[habitId]) streak++;
    else break;
  }
  return streak;
};