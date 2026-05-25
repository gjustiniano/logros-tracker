"use client";

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/components/auth/AuthProvider';
import { showSuccess, showError } from '@/utils/toast';

export function useSocial() {
  const { session } = useAuth();
  const queryClient = useQueryClient();

  const socialQuery = useQuery({
    queryKey: ['social-data', session?.user?.id],
    queryFn: async () => {
      // 1. Obtener todas las relaciones
      const { data: relations, error: rError } = await supabase
        .from('friendships')
        .select('*')
        .or(`user_id.eq.${session?.user?.id},friend_id.eq.${session?.user?.id}`);

      if (rError) throw rError;

      // 2. Separar por estados e IDs
      const friendsIds: string[] = [];
      const pendingIncomingIds: string[] = [];
      const pendingOutgoingIds: string[] = [];

      relations.forEach(rel => {
        if (rel.status === 'accepted') {
          friendsIds.push(rel.user_id === session?.user?.id ? rel.friend_id : rel.user_id);
        } else if (rel.status === 'pending') {
          if (rel.friend_id === session?.user?.id) {
            pendingIncomingIds.push(rel.user_id);
          } else {
            pendingOutgoingIds.push(rel.friend_id);
          }
        }
      });

      // 3. Obtener perfiles de todos los involucrados
      const allIds = [...friendsIds, ...pendingIncomingIds, ...pendingOutgoingIds];
      if (allIds.length === 0) return { friends: [], incoming: [], outgoing: [] };

      const { data: profiles, error: pError } = await supabase
        .from('profiles')
        .select('*')
        .in('id', allIds);

      if (pError) throw pError;

      return {
        friends: profiles.filter(p => friendsIds.includes(p.id)),
        incoming: profiles.filter(p => pendingIncomingIds.includes(p.id)),
        outgoing: profiles.filter(p => pendingOutgoingIds.includes(p.id))
      };
    },
    enabled: !!session?.user?.id,
  });

  const addFriend = useMutation({
    mutationFn: async (friendId: string) => {
      const { error } = await supabase
        .from('friendships')
        .insert([{ user_id: session?.user?.id, friend_id: friendId, status: 'pending' }]);
      if (error) throw error;
    },
    onSuccess: () => {
      showSuccess("Solicitud enviada");
      queryClient.invalidateQueries({ queryKey: ['social-data'] });
    },
  });

  const acceptFriend = useMutation({
    mutationFn: async (userId: string) => {
      const { error } = await supabase
        .from('friendships')
        .update({ status: 'accepted' })
        .eq('user_id', userId)
        .eq('friend_id', session?.user?.id);
      if (error) throw error;
    },
    onSuccess: () => {
      showSuccess("Solicitud aceptada");
      queryClient.invalidateQueries({ queryKey: ['social-data'] });
    },
  });

  const rejectFriend = useMutation({
    mutationFn: async (userId: string) => {
      const { error } = await supabase
        .from('friendships')
        .delete()
        .or(`and(user_id.eq.${userId},friend_id.eq.${session?.user?.id}),and(user_id.eq.${session?.user?.id},friend_id.eq.${userId})`);
      if (error) throw error;
    },
    onSuccess: () => {
      showSuccess("Solicitud eliminada");
      queryClient.invalidateQueries({ queryKey: ['social-data'] });
    },
  });

  const searchUsers = async (query: string) => {
    if (!query) return [];
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .ilike('username', `%${query}%`)
      .neq('id', session?.user?.id)
      .limit(10);
    if (error) throw error;
    return data;
  };

  return {
    friends: socialQuery.data?.friends || [],
    incoming: socialQuery.data?.incoming || [],
    outgoing: socialQuery.data?.outgoing || [],
    isLoading: socialQuery.isLoading,
    addFriend,
    acceptFriend,
    rejectFriend,
    searchUsers
  };
}