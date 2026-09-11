import React, { useState } from 'react';
import { CheckCircle2, Check, ChevronDown, ChevronUp } from 'lucide-react';

interface ActionItemsProps {
  items: string[];
}

const defaultItems = [
  'Learn about AI tools and how to use them effectively.',
  'Build relevant skills for the emerging automation economy.',
  'Support responsible AI policies and ethical safeguards.',
];

const PREVIEW_COUNT = 3;

export const ActionItems: React.FC<ActionItemsProps> = ({ items }) => {
  const [showAll, setShowAll] = useState(false);
  const [completedIndices, setCompletedIndices] = useState<Record<number, boolean>>({});

  const list = items && items.length > 0 ? items : defaultItems;
  const hasMore = list.length > PREVIEW_COUNT;
  const displayItems = showAll ? list : list.slice(0, PREVIEW_COUNT);
  const completedCount = Object.values(completedIndices).filter(Boolean).length;

  const toggleComplete = (idx: number) => {
    setCompletedIndices((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-100 dark:border-neutral-800">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-md bg-emerald-50 dark:bg-emerald-950/50 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
          </div>
          <h3 className="text-sm font-semibold text-neutral-900 dark:text-white tracking-tight">
            Action Items
          </h3>
          {completedCount > 0 && (
            <span className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400 ml-0.5">
              {completedCount}/{list.length}
            </span>
          )}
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

      {/* Items */}
      <div className="divide-y divide-neutral-100 dark:divide-neutral-800/80">
        {displayItems.map((item, idx) => {
          const isDone = !!completedIndices[idx];
          return (
            <button
              key={idx}
              type="button"
              onClick={() => toggleComplete(idx)}
              className={`w-full text-left flex items-start gap-3 px-4 py-3 transition-colors duration-150 cursor-pointer group ${
                isDone
                  ? 'bg-emerald-50/40 dark:bg-emerald-950/10'
                  : 'hover:bg-neutral-50 dark:hover:bg-neutral-800/40'
              }`}
            >
              {/* Checkbox */}
              <div
                className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center shrink-0 border transition-all duration-150 ${
                  isDone
                    ? 'bg-emerald-600 border-emerald-600'
                    : 'border-neutral-300 dark:border-neutral-600 group-hover:border-emerald-400 dark:group-hover:border-emerald-600'
                }`}
              >
                {isDone && <Check className="w-2.5 h-2.5 text-white stroke-[3]" />}
              </div>

              {/* Text */}
              <p
                className={`text-[13px] leading-relaxed transition-colors duration-150 ${
                  isDone
                    ? 'line-through text-neutral-400 dark:text-neutral-500'
                    : 'text-neutral-700 dark:text-neutral-300'
                }`}
              >
                {item}
              </p>
            </button>
          );
        })}
      </div>

      {/* Footer expand */}
      {hasMore && (
        <button
          type="button"
          onClick={() => setShowAll(!showAll)}
          className="w-full flex items-center justify-center gap-1.5 px-4 py-2.5 border-t border-neutral-100 dark:border-neutral-800 text-xs font-medium text-neutral-500 dark:text-neutral-400 hover:text-neutral-800 dark:hover:text-neutral-100 hover:bg-neutral-50 dark:hover:bg-neutral-800/40 transition-all duration-150 cursor-pointer"
        >
          {showAll ? (
            <><ChevronUp className="w-3.5 h-3.5" />Show less</>
          ) : (
            <><ChevronDown className="w-3.5 h-3.5" />{list.length - PREVIEW_COUNT} more items</>
          )}
        </button>
      )}
    </div>
  );
};
