import React from 'react';
import {
  FileText,
  LayoutDashboard,
  GitFork,
  List,
  Clock,
  Lightbulb,
  Quote as QuoteIcon,
  CheckCircle2,
  BookMarked,
  Scale,
} from 'lucide-react';

export type SummaryTabType =
  | 'Summary'
  | 'Infographic'
  | 'Mindmap'
  | 'Transcript'
  | 'Timestamps'
  | 'Key Facts'
  | 'Quotes'
  | 'Action Items'
  | 'Concepts'
  | 'Pros & Cons';

interface SummaryTabsProps {
  activeTab: SummaryTabType;
  onTabChange: (tab: SummaryTabType) => void;
  counts?: {
    timestamps?: number;
    facts?: number;
    quotes?: number;
    actionItems?: number;
    concepts?: number;
    prosCons?: number;
  };
}

const ROW_1_TABS: SummaryTabType[] = ['Summary', 'Infographic', 'Mindmap', 'Transcript', 'Timestamps'];
const ROW_2_TABS: SummaryTabType[] = ['Key Facts', 'Quotes', 'Action Items', 'Concepts', 'Pros & Cons'];
const ALL_TABS: SummaryTabType[] = [...ROW_1_TABS, ...ROW_2_TABS];

// Per-tab icon color token (inactive)
const TAB_COLORS: Record<SummaryTabType, string> = {
  'Summary':      'text-indigo-500 group-hover:text-indigo-600 dark:text-indigo-400',
  'Infographic':  'text-blue-500 group-hover:text-blue-600 dark:text-blue-400',
  'Mindmap':      'text-violet-500 group-hover:text-violet-600 dark:text-violet-400',
  'Transcript':   'text-slate-500 group-hover:text-slate-700 dark:text-slate-400',
  'Timestamps':   'text-amber-500 group-hover:text-amber-600 dark:text-amber-400',
  'Key Facts':    'text-amber-500 group-hover:text-amber-600 dark:text-amber-400',
  'Quotes':       'text-purple-500 group-hover:text-purple-600 dark:text-purple-400',
  'Action Items': 'text-emerald-500 group-hover:text-emerald-600 dark:text-emerald-400',
  'Concepts':     'text-sky-500 group-hover:text-sky-600 dark:text-sky-400',
  'Pros & Cons':  'text-rose-500 group-hover:text-rose-600 dark:text-rose-400',
};

function renderIcon(tab: SummaryTabType, isActive: boolean): React.ReactNode {
  const base = 'w-3.5 h-3.5 shrink-0 transition-colors duration-150';
  const color = isActive ? 'text-indigo-600 dark:text-indigo-400' : TAB_COLORS[tab];
  const cls = `${base} ${color}`;
  switch (tab) {
    case 'Summary':      return <FileText className={cls} />;
    case 'Infographic':  return <LayoutDashboard className={cls} />;
    case 'Mindmap':      return <GitFork className={cls} />;
    case 'Transcript':   return <List className={cls} />;
    case 'Timestamps':   return <Clock className={cls} />;
    case 'Key Facts':    return <Lightbulb className={cls} />;
    case 'Quotes':       return <QuoteIcon className={cls} />;
    case 'Action Items': return <CheckCircle2 className={cls} />;
    case 'Concepts':     return <BookMarked className={cls} />;
    case 'Pros & Cons':  return <Scale className={cls} />;
  }
}

export const SummaryTabs: React.FC<SummaryTabsProps> = ({ activeTab, onTabChange, counts }) => {
  const getCount = (tab: SummaryTabType) => {
    if (!counts) return 0;
    if (tab === 'Timestamps')   return counts.timestamps  ?? 0;
    if (tab === 'Key Facts')    return counts.facts       ?? 0;
    if (tab === 'Quotes')       return counts.quotes      ?? 0;
    if (tab === 'Action Items') return counts.actionItems ?? 0;
    if (tab === 'Concepts')     return counts.concepts    ?? 0;
    if (tab === 'Pros & Cons')  return counts.prosCons    ?? 0;
    return 0;
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    let next: number | null = null;
    if (e.key === 'ArrowRight')  next = (index + 1) % ALL_TABS.length;
    else if (e.key === 'ArrowLeft')  next = (index - 1 + ALL_TABS.length) % ALL_TABS.length;
    else if (e.key === 'ArrowDown')  next = (index + 5) % ALL_TABS.length;
    else if (e.key === 'ArrowUp')    next = (index - 5 + ALL_TABS.length) % ALL_TABS.length;
    else if (e.key === 'Home')       next = 0;
    else if (e.key === 'End')        next = ALL_TABS.length - 1;
    if (next !== null) {
      e.preventDefault();
      const nextTab = ALL_TABS[next];
      onTabChange(nextTab);
      document.getElementById(`tab-${nextTab.toLowerCase().replace(/[^a-z0-9]/g, '-')}`)?.focus();
    }
  };

  const renderTab = (tab: SummaryTabType, index: number) => {
    const isActive = activeTab === tab;
    const count = getCount(tab);
    const tabId = `tab-${tab.toLowerCase().replace(/[^a-z0-9]/g, '-')}`;
    const panelId = `panel-${tab.toLowerCase().replace(/[^a-z0-9]/g, '-')}`;

    return (
      <button
        key={tab}
        id={tabId}
        type="button"
        role="tab"
        tabIndex={isActive ? 0 : -1}
        aria-selected={isActive}
        aria-controls={panelId}
        onClick={() => onTabChange(tab)}
        onKeyDown={(e) => handleKeyDown(e, index)}
        className={`
          group relative flex items-center gap-2 px-3 py-2
          rounded-lg text-[13px] font-medium tracking-tight
          transition-all duration-150 cursor-pointer whitespace-nowrap select-none
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500
          focus-visible:ring-offset-1 dark:focus-visible:ring-offset-neutral-900
          ${isActive
            ? 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-semibold'
            : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-50 dark:hover:bg-neutral-800/40'
          }
        `}
      >
        {/* Icon */}
        <span className="flex items-center justify-center shrink-0">
          {renderIcon(tab, isActive)}
        </span>

        {/* Label */}
        <span className="truncate">{tab}</span>

        {/* Count badge */}
        {count > 0 && (
          <span
            className={`
              inline-flex items-center justify-center min-w-[16px] h-4 px-1
              rounded-full text-[10px] font-semibold leading-none
              transition-colors duration-150
              ${isActive
                ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/60 dark:text-indigo-300'
                : 'bg-neutral-100 text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400 group-hover:bg-neutral-200 dark:group-hover:bg-neutral-700 group-hover:text-neutral-700 dark:group-hover:text-neutral-200'
              }
            `}
          >
            {count}
          </span>
        )}


      </button>
    );
  };

  return (
    <div className="w-full bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 shadow-[0_1px_3px_rgba(0,0,0,0.04)] overflow-hidden">
      <div className="w-full overflow-x-auto no-scrollbar scroll-smooth">
        <div
          role="tablist"
          aria-label="Summary Content Sections"
          className="min-w-[600px] sm:min-w-0 flex flex-col p-1"
        >
          {/* Row 1 */}
          <div className="grid grid-cols-5 gap-0.5">
            {ROW_1_TABS.map((tab, i) => renderTab(tab, i))}
          </div>

          {/* Divider */}
          <div className="mx-1 my-1 border-t border-neutral-100 dark:border-neutral-800" />

          {/* Row 2 */}
          <div className="grid grid-cols-5 gap-0.5">
            {ROW_2_TABS.map((tab, i) => renderTab(tab, i + 5))}
          </div>
        </div>
      </div>
    </div>
  );
};
