import React from 'react';
import { Lightbulb, CheckCircle2, AlertTriangle, Info } from 'lucide-react';
import { StructuredSummary } from '../../types/summary';

interface InsightCardsProps {
  summary: StructuredSummary;
}

const formatInsightText = (txt: string): string => {
  if (!txt) return '';
  const clean = txt.trim();
  if (clean.length <= 240) return clean;
  const sentenceMatch = clean.match(/^(.+?[.!?])(?:\s|$)/);
  if (sentenceMatch && sentenceMatch[1].length >= 35) return sentenceMatch[1];
  const slice = clean.slice(0, 220);
  const lastSpace = slice.lastIndexOf(' ');
  return (lastSpace > 50 ? slice.slice(0, lastSpace) : slice) + '…';
};

const CARDS = [
  {
    key: 'keyIdea',
    label: 'Key Idea',
    icon: <Lightbulb className="w-3 h-3" />,
    card: 'border-purple-200/70 dark:border-purple-900/40 bg-purple-50/50 dark:bg-purple-950/10',
    badge: 'bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300',
  },
  {
    key: 'recommendation',
    label: 'Recommendation',
    icon: <CheckCircle2 className="w-3 h-3" />,
    card: 'border-emerald-200/70 dark:border-emerald-900/40 bg-emerald-50/50 dark:bg-emerald-950/10',
    badge: 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300',
  },
  {
    key: 'important',
    label: 'Important',
    icon: <AlertTriangle className="w-3 h-3" />,
    card: 'border-amber-200/70 dark:border-amber-900/40 bg-amber-50/50 dark:bg-amber-950/10',
    badge: 'bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300',
  },
  {
    key: 'fact',
    label: 'Fact',
    icon: <Info className="w-3 h-3" />,
    card: 'border-blue-200/70 dark:border-blue-900/40 bg-blue-50/50 dark:bg-blue-950/10',
    badge: 'bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300',
  },
] as const;

export const InsightCards: React.FC<InsightCardsProps> = ({ summary }) => {
  const texts: Record<string, string> = {
    keyIdea:
      summary.importantPoints?.find((p) => p.type === 'KEY IDEA')?.content ||
      summary.importantPoints?.find((p) => p.type === 'KEY_CONCEPT')?.content ||
      summary.keyTakeaways?.[0]?.summary ||
      'Transformative impact across key industries.',

    recommendation:
      summary.importantPoints?.find((p) => p.type === 'RECOMMENDATION')?.content ||
      summary.actionItems?.[0] ||
      'Prepare strategically for technological transitions.',

    important:
      summary.importantPoints?.find((p) => p.type === 'IMPORTANT')?.content ||
      summary.importantPoints?.find((p) => p.type === 'WARNING')?.content ||
      summary.keyTakeaways?.[1]?.summary ||
      'Focus on responsible execution and safety.',

    fact:
      summary.importantPoints?.find((p) => p.type === 'FACT')?.content ||
      summary.importantPoints?.find((p) => p.type === 'STATISTIC')?.content ||
      (summary.facts?.[0] ? `${summary.facts[0].fact}: ${summary.facts[0].value}` : null) ||
      'Rapid adoption accelerating globally.',
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 pt-2 mt-1 border-t border-neutral-100 dark:border-neutral-800">
      {CARDS.map(({ key, label, icon, card, badge }) => (
        <div
          key={key}
          className={`flex flex-col gap-2 p-3.5 rounded-xl border ${card} transition-all duration-150 hover:shadow-sm`}
        >
          {/* Badge */}
          <span
            className={`inline-flex items-center gap-1 self-start px-1.5 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider ${badge}`}
          >
            {icon}
            {label}
          </span>

          {/* Text */}
          <p className="text-[12px] text-neutral-700 dark:text-neutral-300 leading-relaxed font-normal">
            {formatInsightText(texts[key])}
          </p>
        </div>
      ))}
    </div>
  );
};
