import React, { useState } from 'react';
import { Lightbulb, ChevronDown, ChevronUp } from 'lucide-react';
import { KeyTakeaway } from '../../types/summary';

interface KeyTakeawaysProps {
  takeaways: KeyTakeaway[];
}

const PREVIEW_COUNT = 3;

const importanceConfig = {
  high: {
    dot: 'bg-rose-500',
    label: 'High priority',
    badge: 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300 border-rose-200/70 dark:border-rose-800/50',
  },
  medium: {
    dot: 'bg-amber-500',
    label: 'Medium priority',
    badge: 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300 border-amber-200/70 dark:border-amber-800/50',
  },
  low: {
    dot: 'bg-neutral-400',
    label: 'Low priority',
    badge: 'bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400 border-neutral-200 dark:border-neutral-700',
  },
} as const;

export const KeyTakeaways: React.FC<KeyTakeawaysProps> = ({ takeaways }) => {
  const [showAll, setShowAll] = useState(false);

  if (!takeaways || takeaways.length === 0) return null;

  const hasMore = takeaways.length > PREVIEW_COUNT;
  const displayList = showAll ? takeaways : takeaways.slice(0, PREVIEW_COUNT);

  return (
    <div className="space-y-3">
      {/* Section header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-md bg-indigo-50 dark:bg-indigo-950/60 flex items-center justify-center shrink-0">
            <Lightbulb className="w-3 h-3 text-indigo-600 dark:text-indigo-400" />
          </div>
          <h2 className="text-sm font-semibold text-neutral-900 dark:text-white tracking-tight">
            Key Takeaways
          </h2>
          <span className="text-[11px] font-medium text-neutral-400 dark:text-neutral-500 ml-0.5">
            {takeaways.length}
          </span>
        </div>

        {hasMore && (
          <button
            type="button"
            onClick={() => setShowAll(!showAll)}
            className="flex items-center gap-0.5 text-xs font-medium text-neutral-400 dark:text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-200 transition-colors duration-150 cursor-pointer"
          >
            {showAll ? (
              <><span>Show less</span><ChevronUp className="w-3.5 h-3.5" /></>
            ) : (
              <><span>View all</span><ChevronDown className="w-3.5 h-3.5" /></>
            )}
          </button>
        )}
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {displayList.map((item, index) => {
          const imp = item.importance ?? 'high';
          const cfg = importanceConfig[imp as keyof typeof importanceConfig] ?? importanceConfig.high;

          return (
            <div
              key={index}
              className="flex flex-col bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:border-neutral-300 dark:hover:border-neutral-700 hover:shadow-[0_2px_8px_rgba(0,0,0,0.06)] transition-all duration-150 group"
            >
              {/* Number + title */}
              <div className="flex items-start gap-2.5 mb-2.5">
                <span className="w-5 h-5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {index + 1}
                </span>
                <h3 className="text-[13px] font-semibold text-neutral-900 dark:text-white leading-snug group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-2">
                  {item.title}
                </h3>
              </div>

              {/* Summary */}
              <p className="text-[12px] text-neutral-600 dark:text-neutral-400 leading-relaxed flex-1 mb-3">
                {item.summary}
              </p>

              {/* Footer */}
              <div className="pt-2.5 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between">
                <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider border ${cfg.badge}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                  {imp}
                </span>
                <span className="text-[10px] text-neutral-400 dark:text-neutral-500">
                  #{index + 1}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer expand */}
      {hasMore && (
        <button
          type="button"
          onClick={() => setShowAll(!showAll)}
          className="w-full flex items-center justify-center gap-1.5 py-2 text-xs font-medium text-neutral-500 dark:text-neutral-400 hover:text-neutral-800 dark:hover:text-neutral-100 transition-colors duration-150 cursor-pointer"
        >
          {showAll ? (
            <><ChevronUp className="w-3.5 h-3.5" />Show less</>
          ) : (
            <><ChevronDown className="w-3.5 h-3.5" />{takeaways.length - PREVIEW_COUNT} more takeaways</>
          )}
        </button>
      )}
    </div>
  );
};
