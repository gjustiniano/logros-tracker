"use client";

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Habit, Frequency } from '@/types/habito';
import { useAuth } from '@/components/auth/AuthProvider';
import { showSuccess } from '@/utils/toast';

export function useHabits() {
  const { session } = useAuth();
  const queryClient = useQueryClient();

  const habitsQuery = useQuery({
    queryKey: ['habits', session?.user?.id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('habits')
        .select('*')
        .eq('user_id', session?.user?.id)
        .order('created_at', { ascending: true });
      if (error) throw error;
      return data as Habit[];
    },
    enabled: !!session?.user?.id,
  });

  const completionsQuery = useQuery({
    queryKey: ['completions', session?.user?.id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('completions')
        .select('habit_id, date_key')
        .eq('user_id', session?.user?.id);
      if (error) throw error;
      
      const completions: Record<string, Record<string, boolean>> = {};
      data.forEach(c => {
        if (!completions[c.date_key]) completions[c.date_key] = {};
        completions[c.date_key][c.habit_id] = true;
      });
      return completions;
    },
    enabled: !!session?.user?.id,
  });

  const createHabit = useMutation({
    mutationFn: async (newHabit: { name: string; emoji: string; freq: Frequency; is_shared: boolean }) => {
      const { data, error } = await supabase
        .from('habits')
        .insert([{ 
          ...newHabit, 
          user_id: session?.user?.id, 
          created_dow: new Date().getDay() 
        }])
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      showSuccess("Hábito creado");
      queryClient.invalidateQueries({ queryKey: ['habits'] });
    },
  });

  const deleteHabit = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from('habits')
        .delete()
        .eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['habits'] });
    },
  });

  const toggleCompletion = useMutation({
    mutationFn: async ({ habitId, dateKey, done }: { habitId: string; dateKey: string; done: boolean }) => {
      if (done) {
        const { error } = await supabase
          .from('completions')
          .insert([{ user_id: session?.user?.id, habit_id: habitId, date_key: dateKey }]);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('completions')
          .delete()
          .eq('habit_id', habitId)
          .eq('date_key', dateKey);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['completions'] });
    },
  });

  return {
    habits: habitsQuery.data || [],
    completions: completionsQuery.data || {},
    isLoading: habitsQuery.isLoading || completionsQuery.isLoading,
    createHabit,
    deleteHabit,
    toggleCompletion
  };
}