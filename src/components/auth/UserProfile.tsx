"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './AuthProvider';
import { LogOut, User } from 'lucide-react';

const UserProfile = () => {
  const { session } = useAuth();

  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };

  if (!session) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-3 p-3 bg-[#141416] border border-[rgba(255,255,255,0.07)] rounded-xl hover:border-[rgba(255,255,255,0.14)] transition-all"
    >
      <div className="w-8 h-8 rounded-full bg-[rgba(201,169,110,0.15)] border border-[rgba(201,169,110,0.25)] flex items-center justify-center">
        <User size={16} className="text-[#c9a96e]" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium text-[#f0ede8] truncate">
          {session.user.email}
        </div>
        <div className="text-xs text-[rgba(240,237,232,0.45)]">
          Usuario
        </div>
      </div>
      <button 
        onClick={handleSignOut}
        className="p-2 text-[rgba(240,237,232,0.45)] hover:text-[#e07070] hover:bg-[rgba(224,112,112,0.08)] rounded-lg transition-all"
      >
        <LogOut size={16} />
      </button>
    </motion.div>
  );
};

export default UserProfile;