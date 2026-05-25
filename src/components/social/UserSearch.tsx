"use client";

import React from 'react';
import { Search, UserPlus, Check } from 'lucide-react';
import { useSocial } from '@/hooks/use-social';
import { motion, AnimatePresence } from 'framer-motion';

export const UserSearch = () => {
  const [query, setQuery] = React.useState('');
  const [results, setResults] = React.useState<any[]>([]);
  const { searchUsers, addFriend, friends } = useSocial();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("[UI-Search] Iniciando búsqueda para:", query);
    try {
      const data = await searchUsers(query);
      setResults(data);
      if (data.length === 0) {
        console.log("[UI-Search] No se encontraron resultados en la base de datos.");
      }
    } catch (err) {
      console.error("[UI-Search] Error durante la búsqueda:", err);
    }
  };

  const isFriend = (userId: string) => friends.some(f => f.id === userId);

  return (
    <div className="space-y-4">
      <form onSubmit={handleSearch} className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[rgba(240,237,232,0.3)]" size={16} />
        <input 
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar amigos por nombre de usuario..."
          className="w-full bg-[#141416] border border-[rgba(255,255,255,0.07)] rounded-xl pl-10 pr-4 py-3 text-sm focus:border-[#c9a96e] outline-none transition-all"
        />
      </form>

      <div className="space-y-2">
        <AnimatePresence>
          {results.map((user) => (
            <motion.div
              key={user.id}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center justify-between p-3 bg-[#1a1a1d] border border-[rgba(255,255,255,0.07)] rounded-xl"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[rgba(201,169,110,0.1)] border border-[rgba(201,169,110,0.2)] flex items-center justify-center font-playfair text-xs text-[#c9a96e]">
                  {user.username?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div className="text-sm font-medium">{user.username}</div>
                  <div className="text-[10px] text-[rgba(240,237,232,0.45)]">{user.full_name || 'Sin nombre'}</div>
                </div>
              </div>
              
              {isFriend(user.id) ? (
                <div className="text-[#5db88a] p-2">
                  <Check size={16} />
                </div>
              ) : (
                <button 
                  onClick={() => {
                    console.log("[UI-Search] Click en añadir amigo:", user.username);
                    addFriend.mutate(user.id);
                  }}
                  className="p-2 text-[rgba(240,237,232,0.45)] hover:text-[#c9a96e] hover:bg-[rgba(201,169,110,0.08)] rounded-lg transition-all"
                >
                  <UserPlus size={16} />
                </button>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};