"use client";

import * as React from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { Habit, Goal, Frequency } from '@/types/habito';
import { 
  getDateKey, 
  shouldDoOnDate, 
  DAYS_ES, 
  MONTHS_ES 
} from '@/lib/habito-utils';
import { HabitList } from '@/components/habits/HabitList';
import { WeekView } from '@/components/habits/WeekView';
import { GoalList } from '@/components/goals/GoalList';
import { HabitModal } from '@/components/habits/HabitModal';
import { GoalModal } from '@/components/goals/GoalModal';
import { StatsCard } from '@/components/stats/StatsCard';
import UserProfile from '@/components/auth/UserProfile';
import { useHabits } from '@/hooks/use-habits';
import { useGoals } from '@/hooks/use-goals';
import { UserSearch } from '@/components/social/UserSearch';
import { FriendList } from '@/components/social/FriendList';

const Index = () => {
  const { habits, completions, isLoading: habitsLoading, createHabit, deleteHabit, toggleCompletion } = useHabits();
  const { goals, isLoading: goalsLoading, createGoal, toggleGoal, deleteGoal } = useGoals();
  
  const [currentTab, setCurrentTab] = React.useState<'today' | 'week' | 'goals' | 'community'>('today');
  const [weekOffset, setWeekOffset] = React.useState(0);
  
  const [isHabitModalOpen, setIsHabitModalOpen] = React.useState(false);
  const [isGoalModalOpen, setIsGoalModalOpen] = React.useState(false);
  
  const [newHabitName, setNewHabitName] = React.useState('');
  const [selectedEmoji, setSelectedEmoji] = React.useState('🏃');
  const [selectedFreq, setSelectedFreq] = React.useState<Frequency>('daily');
  const [isShared, setIsShared] = React.useState(true);
  
  const [newGoalName, setNewGoalName] = React.useState('');
  const [newGoalDesc, setNewGoalDesc] = React.useState('');
  const [selectedGoalEmoji, setSelectedGoalEmoji] = React.useState('🎯');

  const onToggleHabit = (habitId: string, dateKey: string) => {
    const isDone = !!completions[dateKey]?.[habitId];
    toggleCompletion.mutate({ habitId, dateKey, done: !isDone });
  };

  const onSaveHabit = () => {
    if (!newHabitName.trim()) return;
    createHabit.mutate({ 
      name: newHabitName, 
      emoji: selectedEmoji, 
      freq: selectedFreq,
      is_shared: isShared 
    }, {
      onSuccess: () => {
        setIsHabitModalOpen(false);
        setNewHabitName('');
      }
    });
  };

  const onSaveGoal = () => {
    if (!newGoalName.trim()) return;
    createGoal.mutate({ name: newGoalName, emoji: selectedGoalEmoji, description: newGoalDesc }, {
      onSuccess: () => {
        setIsGoalModalOpen(false);
        setNewGoalName('');
        setNewGoalDesc('');
      }
    });
  };

  const todayKey = getDateKey(new Date());
  const todayHabits = habits.filter(h => shouldDoOnDate(h, new Date()));
  const todayDone = todayHabits.filter(h => completions[todayKey]?.[h.id]).length;
  
  let totalStreak = 0;
  const dailyHabits = habits.filter(h => h.freq === 'daily');
  if (dailyHabits.length > 0) {
    for (let i = 0; i < 365; i++) {
      const d = new Date(); d.setDate(d.getDate() - i);
      const dk = getDateKey(d);
      const allDone = dailyHabits.every(h => completions[dk]?.[h.id]);
      if (allDone) totalStreak++;
      else break;
    }
  }

  let weekTotal = 0, weekDone = 0;
  for (let i = 0; i < 7; i++) {
    const d = new Date(); d.setDate(d.getDate() - i);
    const dk = getDateKey(d);
    const dayHabits = habits.filter(h => shouldDoOnDate(h, d));
    weekTotal += dayHabits.length;
    weekDone += dayHabits.filter(h => completions[dk]?.[h.id]).length;
  }
  const successPct = weekTotal > 0 ? Math.round((weekDone / weekTotal) * 100) : null;

  if (habitsLoading || goalsLoading) {
    return (
      <div className="relative min-h-screen flex items-center justify-center">
        <div className="ambient ambient-1" />
        <div className="ambient ambient-2" />
        <div className="font-playfair text-2xl text-[#c9a96e] animate-pulse">Sincronizando...</div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen pb-20">
      <div className="ambient ambient-1" />
      <div className="ambient ambient-2" />
      
      <div className="relative z-10 max-w-[780px] mx-auto px-6">
        <header className="py-12 flex items-center justify-between">
          <div className="font-playfair text-2xl text-[#c9a96e]">
            <span className="italic">Há</span>bito
          </div>
          <div className="text-[11px] font-bold text-[rgba(240,237,232,0.45)] uppercase tracking-[2px]">
            {DAYS_ES[new Date().getDay()]}, {new Date().getDate()} {MONTHS_ES[new Date().getMonth()]}
          </div>
        </header>

        <div className="flex p-1 bg-[#141416] border border-[rgba(255,255,255,0.07)] rounded-xl mb-10 overflow-x-auto scrollbar-hide">
          {(['today', 'week', 'goals', 'community'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setCurrentTab(tab)}
              className={`flex-1 min-w-[80px] py-2.5 rounded-lg text-xs font-medium transition-all ${currentTab === tab ? 'bg-[#1a1a1d] text-[#f0ede8] shadow-lg' : 'text-[rgba(240,237,232,0.45)] hover:text-[rgba(240,237,232,0.7)]'}`}
            >
              {tab === 'today' ? 'Hoy' : tab === 'week' ? 'Semana' : tab === 'goals' ? 'Metas' : 'Comunidad'}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-3 mb-10">
          <StatsCard label="Racha" value={totalStreak} sub="días seguidos" />
          <StatsCard label="Hoy" value={`${todayDone}/${todayHabits.length}`} sub="completados" />
          <StatsCard label="% Éxito" value={successPct ? `${successPct}%` : '–'} sub="esta semana" />
        </div>

        {currentTab === 'today' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-playfair text-xl text-[#f0ede8]">Mis hábitos</h2>
              <button onClick={() => setIsHabitModalOpen(true)} className="flex items-center gap-2 px-4 py-2 bg-[rgba(201,169,110,0.15)] border border-[rgba(201,169,110,0.25)] rounded-lg text-[#c9a96e] text-sm font-medium hover:bg-[rgba(201,169,110,0.22)] transition-all">
                <Plus size={14} /> Nuevo hábito
              </button>
            </div>
            <HabitList habits={habits} completions={completions} onToggleHabit={onToggleHabit} onDeleteHabit={(id) => deleteHabit.mutate(id)} />
          </motion.div>
        )}

        {currentTab === 'week' && (
          <WeekView habits={habits} completions={completions} weekOffset={weekOffset} onWeekOffsetChange={setWeekOffset} onToggleHabit={onToggleHabit} />
        )}

        {currentTab === 'goals' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-playfair text-xl text-[#f0ede8]">Metas a largo plazo</h2>
              <button onClick={() => setIsGoalModalOpen(true)} className="flex items-center gap-2 px-4 py-2 bg-[rgba(201,169,110,0.15)] border border-[rgba(201,169,110,0.25)] rounded-lg text-[#c9a96e] text-sm font-medium hover:bg-[rgba(201,169,110,0.22)] transition-all">
                <Plus size={14} /> Nueva meta
              </button>
            </div>
            <GoalList goals={goals} onToggleGoal={(id) => {
              const g = goals.find(goal => goal.id === id);
              if (g) toggleGoal.mutate({ id, done: !g.done });
            }} onDeleteGoal={(id) => deleteGoal.mutate(id)} />
          </motion.div>
        )}

        {currentTab === 'community' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-10">
            <div className="space-y-6">
              <h2 className="font-playfair text-xl text-[#f0ede8]">Comunidad</h2>
              <FriendList />
            </div>
            <div className="space-y-6">
              <h2 className="font-playfair text-xl text-[#f0ede8]">Buscar personas</h2>
              <UserSearch />
            </div>
          </motion.div>
        )}

        <div className="mt-12 border-t border-[rgba(255,255,255,0.07)] pt-8">
          <UserProfile />
        </div>
      </div>

      <HabitModal 
        isOpen={isHabitModalOpen} 
        onClose={() => setIsHabitModalOpen(false)} 
        newHabitName={newHabitName} 
        setNewHabitName={setNewHabitName} 
        selectedEmoji={selectedEmoji} 
        setSelectedEmoji={setSelectedEmoji} 
        selectedFreq={selectedFreq} 
        setSelectedFreq={(f) => setSelectedFreq(f as Frequency)} 
        isShared={isShared}
        setIsShared={setIsShared}
        onSave={onSaveHabit} 
      />
      <GoalModal isOpen={isGoalModalOpen} onClose={() => setIsGoalModalOpen(false)} newGoalName={newGoalName} setNewGoalName={setNewGoalName} newGoalDesc={newGoalDesc} setNewGoalDesc={setNewGoalDesc} selectedGoalEmoji={selectedGoalEmoji} setSelectedGoalEmoji={setSelectedGoalEmoji} onSave={onSaveGoal} />
    </div>
  );
};

export default Index;