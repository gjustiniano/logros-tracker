import React from 'react';

interface StatsCardProps {
  label: string;
  value: string | number;
  sub: string;
}

export const StatsCard: React.FC<StatsCardProps> = ({ label, value, sub }) => {
  return (
    <div className="relative overflow-hidden bg-[#141416] border border-[rgba(255,255,255,0.07)] rounded-2xl p-5 hover:border-[rgba(255,255,255,0.14)] transition-colors">
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[rgba(201,169,110,0.15)] to-transparent" />
      <div className="text-[10px] font-bold text-[rgba(240,237,232,0.45)] uppercase tracking-wider mb-2">{label}</div>
      <div className="font-playfair text-3xl text-[#f0ede8] leading-none">{value}</div>
      <div className="text-[10px] text-[rgba(240,237,232,0.45)] mt-1">{sub}</div>
    </div>
  );
};