import React from 'react';
import { Zap, Clock } from 'lucide-react';

interface TLDRSectionProps {
  tldr: string;
  readingTime?: string;
}

export const TLDRSection: React.FC<TLDRSectionProps> = ({ tldr, readingTime = '2 min read' }) => {
  return (
    <div className="bg-gradient-to-br from-indigo-50/60 via-white to-violet-50/40 dark:from-indigo-950/30 dark:via-neutral-900 dark:to-violet-950/20 rounded-xl border border-indigo-100/80 dark:border-indigo-900/40 overflow-hidden shadow-[0_1px_4px_rgba(99,102,241,0.08)]">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-indigo-100/60 dark:border-indigo-900/30">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-indigo-50 dark:bg-indigo-950/60 flex items-center justify-center shrink-0">
            <Zap className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 fill-indigo-600 dark:fill-indigo-400" />
          </div>
          <h3 className="text-sm font-semibold text-neutral-900 dark:text-white tracking-tight">
            TL;DR
          </h3>
        </div>

        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/70 dark:bg-neutral-800/70 border border-indigo-100 dark:border-indigo-900/50 text-[11px] font-medium text-indigo-500 dark:text-indigo-400 backdrop-blur-sm">
          <Clock className="w-3 h-3" />
          {readingTime}
        </span>
      </div>

      {/* Body */}
      <div className="px-5 py-4">
        <p className="text-[13px] text-neutral-700 dark:text-neutral-300 leading-relaxed">
          {tldr}
        </p>
      </div>
    </div>
  );
};
