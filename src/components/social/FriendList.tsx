"use client";

import React from 'react';
import { useSocial } from '@/hooks/use-social';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, Clock, Flame } from 'lucide-react';

export const FriendList = () => {
  const { friends, incoming, outgoing, acceptFriend, rejectFriend, isLoading } = useSocial();

  if (isLoading) return <div className="text-center py-10 text-sm opacity-40 italic">Cargando comunidad...</div>;

  return (
    <div className="space-y-8">
      {/* Solicitudes Entrantes */}
      {incoming.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-[10px] font-bold text-[#c9a96e] uppercase tracking-[2px] mb-4">Solicitudes pendientes</h3>
          <AnimatePresence>
            {incoming.map((user) => (
              <motion.div
                key={user.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="flex items-center justify-between p-4 bg-[rgba(201,169,110,0.05)] border border-[rgba(201,169,110,0.1)] rounded-2xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[rgba(201,169,110,0.15)] flex items-center justify-center font-playfair text-[#c9a96e]">
                    {user.username?.charAt(0).toUpperCase()}
                  </div>
                  <div className="text-sm font-medium">{user.username}</div>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => acceptFriend.mutate(user.id)}
                    className="p-2 bg-[#5db88a] text-white rounded-lg hover:bg-[#4ea679] transition-all"
                  >
                    <Check size={16} />
                  </button>
                  <button 
                    onClick={() => rejectFriend.mutate(user.id)}
                    className="p-2 bg-[rgba(224,112,112,0.1)] text-[#e07070] rounded-lg hover:bg-[rgba(224,112,112,0.2)] transition-all"
                  >
                    <X size={16} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Amigos aceptados */}
      <div className="space-y-4">
        <h3 className="text-[10px] font-bold text-[rgba(240,237,232,0.45)] uppercase tracking-[2px] mb-4">Mis conexiones</h3>
        {friends.length === 0 && incoming.length === 0 && outgoing.length === 0 ? (
          <div className="text-center py-12 opacity-40 border border-dashed border-[rgba(255,255,255,0.07)] rounded-2xl">
            <p className="text-sm">Aún no tienes amigos. ¡Busca a alguien abajo!</p>
          </div>
        ) : (
          friends.map((friend, idx) => (
            <motion.div
              key={friend.id}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-4 p-4 bg-[#141416] border border-[rgba(255,255,255,0.07)] rounded-2xl hover:border-[rgba(255,255,255,0.14)] transition-all"
            >
              <div className="relative">
                <div className="w-12 h-12 rounded-full bg-[rgba(201,169,110,0.1)] border border-[rgba(201,169,110,0.2)] flex items-center justify-center font-playfair text-lg text-[#c9a96e]">
                  {friend.username?.charAt(0).toUpperCase()}
                </div>
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#0d0d0f] rounded-full flex items-center justify-center border border-[rgba(255,255,255,0.07)]">
                  <Flame size={10} className="text-[#c9a96e]" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[15px] font-medium">{friend.username}</div>
                <div className="text-[10px] text-[#5db88a] uppercase tracking-wider">Viendo progreso compartido</div>
              </div>
              <button 
                onClick={() => rejectFriend.mutate(friend.id)}
                className="p-2 text-[rgba(240,237,232,0.3)] hover:text-[#e07070] transition-colors"
              >
                <X size={14} />
              </button>
            </motion.div>
          ))
        )}

        {/* Solicitudes enviadas */}
        {outgoing.map((user) => (
          <div key={user.id} className="flex items-center gap-4 p-4 bg-[#141416] border border-[rgba(255,255,255,0.07)] rounded-2xl opacity-60 grayscale">
            <div className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center font-playfair text-gray-500">
              {user.username?.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium">{user.username}</div>
              <div className="text-[10px] flex items-center gap-1 uppercase tracking-wider"><Clock size={10} /> Pendiente</div>
            </div>
            <button onClick={() => rejectFriend.mutate(user.id)} className="p-2 hover:text-[#e07070]"><X size={14} /></button>
          </div>
        ))}
      </div>
    </div>
  );
};