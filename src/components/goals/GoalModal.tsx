import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';

const EMOJIS = ['🏃','🚭','🧘','📚','💪','🥗','💧','😴','🧠','✍️','🎯','🌿','☀️','🎨','🎵','🧹','💼','🫀','🧗','🚴'];

interface GoalModalProps {
  isOpen: boolean;
  onClose: () => void;
  newGoalName: string;
  setNewGoalName: (name: string) => void;
  newGoalDesc: string;
  setNewGoalDesc: (desc: string) => void;
  selectedGoalEmoji: string;
  setSelectedGoalEmoji: (emoji: string) => void;
  onSave: () => void;
}

export const GoalModal: React.FC<GoalModalProps> = ({
  isOpen,
  onClose,
  newGoalName,
  setNewGoalName,
  newGoalDesc,
  setNewGoalDesc,
  selectedGoalEmoji,
  setSelectedGoalEmoji,
  onSave
}) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/70 backdrop-blur-md"
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-[440px] bg-[#141416] border border-[rgba(255,255,255,0.14)] rounded-[24px] p-8 overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[rgba(201,169,110,0.4)] to-transparent" />
          <h3 className="font-playfair text-2xl mb-6">Nueva meta</h3>
          
          <div className="space-y-5">
            <div>
              <label className="block text-[10px] font-bold text-[rgba(240,237,232,0.45)] uppercase tracking-wider mb-2">Meta</label>
              <input 
                type="text" 
                value={newGoalName}
                onChange={e => setNewGoalName(e.target.value)}
                placeholder="ej. Correr 5K sin parar"
                className="w-full bg-[#1a1a1d] border border-[rgba(255,255,255,0.07)] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#c9a96e] transition-colors"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-[rgba(240,237,232,0.45)] uppercase tracking-wider mb-2">Icono</label>
              <div className="grid grid-cols-8 gap-2">
                {EMOJIS.map(e => (
                  <button 
                    key={e}
                    onClick={() => setSelectedGoalEmoji(e)}
                    className={`aspect-square flex items-center justify-center rounded-lg text-lg transition-all ${selectedGoalEmoji === e ? 'bg-[rgba(201,169,110,0.15)] border border-[#c9a96e]' : 'bg-[#1a1a1d] border border-transparent hover:border-[rgba(255,255,255,0.14)]'}`}
                  >
                    {e}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-[rgba(240,237,232,0.45)] uppercase tracking-wider mb-2">Descripción (opcional)</label>
              <textarea 
                value={newGoalDesc}
                onChange={e => setNewGoalDesc(e.target.value)}
                placeholder="¿Por qué es importante para ti?"
                rows={2}
                className="w-full bg-[#1a1a1d] border border-[rgba(255,255,255,0.07)] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#c9a96e] transition-colors resize-none"
              />
            </div>
          </div>

          <div className="flex gap-3 mt-8">
            <button onClick={onClose} className="flex-1 py-3 rounded-xl text-sm font-medium text-[rgba(240,237,232,0.45)] border border-[rgba(255,255,255,0.07)] hover:border-[rgba(255,255,255,0.14)] transition-all">Cancelar</button>
            <button onClick={onSave} className="flex-[2] py-3 rounded-xl text-sm font-bold bg-[#c9a96e] text-[#0d0d0f] hover:bg-[#d4b47a] hover:-translate-y-0.5 transition-all shadow-[0_4px_20px_rgba(201,169,110,0.25)]">Guardar meta</button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};