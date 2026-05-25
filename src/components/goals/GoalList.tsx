import React from 'react';
import { motion } from 'framer-motion';
import { Trash2 } from 'lucide-react';
import { Goal } from '@/types/habito';

interface GoalListProps {
  goals: Goal[];
  onToggleGoal: (id: string) => void;
  onDeleteGoal: (id: string) => void;
}

export const GoalList: React.FC<GoalListProps> = ({ 
  goals, 
  onToggleGoal, 
  onDeleteGoal 
}) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-3"
    >
      {goals.length === 0 ? (
        <div className="text-center py-16 opacity-40">
          <div className="text-4xl mb-4">🎯</div>
          <h3 className="font-playfair text-xl mb-2">Define tus metas</h3>
          <p className="text-sm">¿Qué quieres lograr? Escríbelo y hazlo real.</p>
        </div>
      ) : (
        goals.map((goal, idx) => (
          <motion.div
            key={goal.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className={`group relative flex items-center gap-4 p-4 bg-[#141416] border ${goal.done ? 'border-[rgba(93,184,138,0.2)]' : 'border-[rgba(255,255,255,0.07)]'} rounded-2xl transition-all hover:border-[rgba(255,255,255,0.14)] hover:-translate-y-0.5`}
          >
            <button 
              onClick={() => onToggleGoal(goal.id)}
              className={`flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${goal.done ? 'bg-[#5db88a] border-[#5db88a] shadow-[0_0_16px_rgba(93,184,138,0.3)]' : 'border-[rgba(255,255,255,0.14)] hover:border-[#5db88a]'}`}
            >
              {goal.done && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>}
            </button>

            <div className="flex-1 min-w-0">
              <div className={`text-[15px] font-medium transition-colors ${goal.done ? 'text-[rgba(240,237,232,0.7)]' : 'text-[#f0ede8]'}`}>
                {goal.emoji} {goal.name}
              </div>
              {goal.desc && (
                <p className="text-[11px] text-[rgba(240,237,232,0.45)] mt-1">{goal.desc}</p>
              )}
            </div>

            <button 
              onClick={() => onDeleteGoal(goal.id)}
              className="opacity-0 group-hover:opacity-100 p-2 text-[rgba(240,237,232,0.45)] hover:text-[#e07070] hover:bg-[rgba(224,112,112,0.08)] rounded-lg transition-all"
            >
              <Trash2 size={14} />
            </button>
          </motion.div>
        ))
      )}
    </motion.div>
  );
};