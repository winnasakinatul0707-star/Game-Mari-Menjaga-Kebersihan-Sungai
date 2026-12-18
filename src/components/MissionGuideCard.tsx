import React from 'react';
import { HelpCircle } from 'lucide-react';

interface MissionGuideCardProps {
  steps: string[];
}

export const MissionGuideCard: React.FC<MissionGuideCardProps> = ({ steps }) => {
  return (
    <section className="bg-white rounded-2xl border-2 border-[#FFB547]/65 px-4 py-3.5 shadow-[0_4px_14px_rgba(255,181,71,0.12)]">
      <div className="flex items-center gap-2 text-xs font-bold text-[#B46A0A] mb-2">
        <HelpCircle className="w-4 h-4 text-[#FFB547]" />
        <span>Petunjuk Cara Bermain Misi Ini:</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
        {steps.map((step, idx) => (
          <div
            key={idx}
            className="flex items-start gap-2.5 bg-[#FFF9E9] rounded-xl px-3 py-2 border border-[#FFB547]/35"
          >
            <span className="w-6 h-6 rounded-full bg-[#FFB547] text-[#123552] font-display font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
              {idx + 1}
            </span>
            <p className="text-xs sm:text-sm font-semibold text-[#123552] leading-snug">
              {step}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
