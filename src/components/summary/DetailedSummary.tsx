import React, { useState } from 'react';
import { BookOpen, Clock, ChevronDown, ChevronUp, ExternalLink, ListCollapse } from 'lucide-react';
import { SummarySection } from '../../types/summary';

interface DetailedSummaryProps {
  sections: SummarySection[];
  videoId?: string;
}

export const DetailedSummary: React.FC<DetailedSummaryProps> = ({ sections, videoId }) => {
  const [expandedIndices, setExpandedIndices] = useState<Set<number>>(new Set());

  if (!sections || sections.length === 0) return null;

  const hasAnyBullets = sections.some((s) => s.bullets && s.bullets.length > 0);
  const allExpanded =
    hasAnyBullets &&
    sections.every((s, idx) => !s.bullets || s.bullets.length === 0 || expandedIndices.has(idx));

  const formatTimestamp = (seconds?: number | null, index?: number) => {
    if (seconds !== undefined && seconds !== null && seconds >= 0) {
      const m = Math.floor(seconds / 60);
      const s = Math.floor(seconds % 60);
      return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    }
    const est = [75, 288, 410, 680, 1020][index ?? 0] ?? (index ?? 0) * 240;
    const m = Math.floor(est / 60);
    const s = Math.floor(est % 60);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const getYoutubeUrl = (seconds?: number | null, index?: number) => {
    if (!videoId) return '#';
    const s = seconds ?? [75, 288, 410, 680, 1020][index ?? 0] ?? (index ?? 0) * 240;
    return `https://www.youtube.com/watch?v=${videoId}&t=${s}s`;
  };

  const toggleExpand = (idx: number) => {
    setExpandedIndices((prev) => {
      const next = new Set(prev);
      next.has(idx) ? next.delete(idx) : next.add(idx);
      return next;
    });
  };

  const toggleAll = () => {
    if (allExpanded) {
      setExpandedIndices(new Set());
    } else {
      setExpandedIndices(new Set(sections.map((_, i) => i)));
    }
  };

  return (
    <div className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
      {/* Card Header */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-neutral-100 dark:border-neutral-800">
        <div className="flex items-center gap-2.5">
          <div className="w-6 h-6 rounded-md bg-indigo-50 dark:bg-indigo-950/60 flex items-center justify-center shrink-0">
            <BookOpen className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-neutral-900 dark:text-white tracking-tight leading-none">
              Detailed Summary
            </h2>
            <p className="text-[11px] text-neutral-400 dark:text-neutral-500 mt-0.5">
              Chapter-by-chapter breakdown and key insights
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {hasAnyBullets && (
            <button
              type="button"
              onClick={toggleAll}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-[12px] font-medium text-neutral-600 dark:text-neutral-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-200 dark:hover:border-indigo-800 transition-all duration-150 cursor-pointer"
            >
              <ListCollapse className="w-3.5 h-3.5" />
              {allExpanded ? 'Collapse All' : 'Expand All'}
            </button>
          )}
          <span className="inline-flex items-center px-2.5 py-1.5 rounded-lg bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-[12px] font-medium text-neutral-500 dark:text-neutral-400">
            {sections.length} Chapters
          </span>
        </div>
      </div>

      {/* Chapter list */}
      <div className="divide-y divide-neutral-100 dark:divide-neutral-800/80">
        {sections.map((section, idx) => {
          const isExpanded = expandedIndices.has(idx);
          const timeFormatted = formatTimestamp(section.timestamp, idx);
          const ytUrl = getYoutubeUrl(section.timestamp, idx);
          const hasBullets = section.bullets && section.bullets.length > 0;

          return (
            <div
              key={idx}
              className="flex items-start gap-4 px-5 py-4 hover:bg-neutral-50/70 dark:hover:bg-neutral-800/30 transition-colors duration-150 group"
            >
              {/* Step number */}
              <div className="shrink-0 mt-0.5">
                <div className="w-7 h-7 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 text-[11px] font-bold flex items-center justify-center border border-neutral-200 dark:border-neutral-700 group-hover:bg-indigo-50 group-hover:border-indigo-200 group-hover:text-indigo-600 dark:group-hover:bg-indigo-950/40 dark:group-hover:border-indigo-800 dark:group-hover:text-indigo-400 transition-all duration-150">
                  {idx + 1}
                </div>
              </div>

              {/* Chapter body */}
              <div className="flex-1 min-w-0">
                {/* Title row */}
                <div className="flex flex-wrap items-start justify-between gap-2 mb-1.5">
                  <h3 className="text-[13px] font-semibold text-neutral-900 dark:text-white leading-snug group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-150 flex-1 min-w-0">
                    {section.title}
                  </h3>

                  {/* Timestamp link */}
                  {videoId ? (
                    <a
                      href={ytUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-[11px] font-mono text-neutral-500 dark:text-neutral-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-200 dark:hover:border-indigo-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 transition-all duration-150 shrink-0"
                      title="Jump to this section on YouTube"
                    >
                      <Clock className="w-3 h-3 text-indigo-400" />
                      {timeFormatted}
                      <ExternalLink className="w-2.5 h-2.5 opacity-50" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-[11px] font-mono text-neutral-400 shrink-0">
                      <Clock className="w-3 h-3" />
                      {timeFormatted}
                    </span>
                  )}
                </div>

                {/* Summary text */}
                <p className="text-[13px] text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {section.summary}
                </p>

                {/* Bullets / expand */}
                {hasBullets && (
                  <div className="mt-2.5">
                    {isExpanded && (
                      <ul className="mt-2 mb-2.5 space-y-1.5 pl-1">
                        {section.bullets!.map((b, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2">
                            <span className="mt-[5px] w-1.5 h-1.5 rounded-full bg-indigo-400 dark:bg-indigo-500 shrink-0" />
                            <span className="text-[12px] text-neutral-600 dark:text-neutral-400 leading-relaxed">
                              {b}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <button
                      type="button"
                      onClick={() => toggleExpand(idx)}
                      className="inline-flex items-center gap-1 text-[12px] font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors duration-150 cursor-pointer mt-0.5"
                    >
                      {isExpanded ? (
                        <>Hide Details <ChevronUp className="w-3.5 h-3.5" /></>
                      ) : (
                        <>Show {section.bullets!.length} Key Points <ChevronDown className="w-3.5 h-3.5" /></>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
