import React from 'react';
import { FileText } from 'lucide-react';
import { StructuredSummary } from '../../types/summary';
import { InsightCards } from './InsightCards';

interface ExecutiveSummaryProps {
  summary: StructuredSummary;
}

export const ExecutiveSummary: React.FC<ExecutiveSummaryProps> = ({ summary }) => {
  return (
    <div className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
      {/* Header */}
      <div className="flex items-center gap-2.5 px-5 py-3.5 border-b border-neutral-100 dark:border-neutral-800">
        <div className="w-6 h-6 rounded-md bg-indigo-50 dark:bg-indigo-950/60 flex items-center justify-center shrink-0">
          <FileText className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
        </div>
        <h2 className="text-sm font-semibold text-neutral-900 dark:text-white tracking-tight">
          Executive Summary
        </h2>
      </div>

      {/* Body */}
      <div className="px-5 py-4 space-y-3">
        {/* Main text */}
        <div className="text-[13px] text-neutral-700 dark:text-neutral-300 leading-relaxed space-y-3">
          {summary.executiveSummary.split('\n\n').map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        {/* Insight cards */}
        <InsightCards summary={summary} />
      </div>
    </div>
  );
};
