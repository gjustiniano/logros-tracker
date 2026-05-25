import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';

const EMOJIS = ['🏃','🚭','🧘','📚','💪','🥗','💧','😴','🧠','✍️','🎯','🌿','☀️','🎨','🎵','🧹','💼','🫀','🧗','🚴'];

interface HabitModalProps {
  isOpen: boolean;
  onClose: () => void;
  newHabitName: string;
  setNewHabitName: (name: string) => void;
  selectedEmoji: string;
  setSelectedEmoji: (emoji: string) => void;
  selectedFreq: string;
  setSelectedFreq: (freq: string) => void;
  isShared: boolean;
  setIsShared: (shared: boolean) => void;
  onSave: () => void;
}

export const HabitModal: React.FC<HabitModalProps> = ({
  isOpen,
  onClose,
  newHabitName,
  setNewHabitName,
  selectedEmoji,
  setSelectedEmoji,
  selectedFreq,
  setSelectedFreq,
  isShared,
  setIsShared,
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
          <h3 className="font-playfair text-2xl mb-6">Nuevo hábito</h3>
          
          <div className="space-y-5">
            <div>
              <label className="block text-[10px] font-bold text-[rgba(240,237,232,0.45)] uppercase tracking-wider mb-2">Nombre</label>
              <input 
                type="text" 
                value={newHabitName}
                onChange={e => setNewHabitName(e.target.value)}
                placeholder="ej. Salir a correr, No fumar…"
                className="w-full bg-[#1a1a1d] border border-[rgba(255,255,255,0.07)] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#c9a96e] transition-colors"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-[rgba(240,237,232,0.45)] uppercase tracking-wider mb-2">Icono</label>
              <div className="grid grid-cols-8 gap-2">
                {EMOJIS.map(e => (
                  <button 
                    key={e}
                    onClick={() => setSelectedEmoji(e)}
                    className={`aspect-square flex items-center justify-center rounded-lg text-lg transition-all ${selectedEmoji === e ? 'bg-[rgba(201,169,110,0.15)] border border-[#c9a96e]' : 'bg-[#1a1a1d] border border-transparent hover:border-[rgba(255,255,255,0.14)]'}`}
                  >
                    {e}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-[rgba(240,237,232,0.45)] uppercase tracking-wider mb-2">Frecuencia</label>
                <select 
                  value={selectedFreq}
                  onChange={e => setSelectedFreq(e.target.value)}
                  className="w-full bg-[#1a1a1d] border border-[rgba(255,255,255,0.07)] rounded-xl px-3 py-2.5 text-xs outline-none focus:border-[#c9a96e] transition-colors"
                >
                  <option value="daily">Diario</option>
                  <option value="weekly">Semanal</option>
                  <option value="mon-fri">Lun-Vie</option>
                  <option value="weekends">Fines de semana</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-[rgba(240,237,232,0.45)] uppercase tracking-wider mb-2">Privacidad</label>
                <button
                  onClick={() => setIsShared(!isShared)}
                  className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-medium transition-all ${isShared ? 'bg-[rgba(93,184,138,0.1)] text-[#5db88a] border border-[rgba(93,184,138,0.2)]' : 'bg-[#1a1a1d] text-[rgba(240,237,232,0.45)] border border-[rgba(255,255,255,0.07)]'}`}
                >
                  {isShared ? <Eye size={14} /> : <EyeOff size={14} />}
                  {isShared ? 'Compartido' : 'Privado'}
                </button>
              </div>
            </div>
          </div>

          <div className="flex gap-3 mt-8">
            <button onClick={onClose} className="flex-1 py-3 rounded-xl text-sm font-medium text-[rgba(240,237,232,0.45)] border border-[rgba(255,255,255,0.07)] hover:border-[rgba(255,255,255,0.14)] transition-all">Cancelar</button>
            <button onClick={onSave} className="flex-[2] py-3 rounded-xl text-sm font-bold bg-[#c9a96e] text-[#0d0d0f] hover:bg-[#d4b47a] hover:-translate-y-0.5 transition-all shadow-[0_4px_20px_rgba(201,169,110,0.25)]">Guardar hábito</button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};