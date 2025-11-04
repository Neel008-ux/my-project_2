
import React from 'react';
import type { AnalysisResult } from '../types';
import { ExecutiveSummary } from './ExecutiveSummary';
import { SentimentTrendChart } from './SentimentTrendChart';
import { WordCloud } from './WordCloud';

interface DashboardProps {
  result: AnalysisResult | null;
  isLoading: boolean;
}

const LoadingSkeleton: React.FC<{className?: string}> = ({ className }) => (
  <div className={`bg-slate-800/50 p-6 rounded-2xl border border-slate-700 animate-pulse ${className}`}>
    <div className="h-6 bg-slate-700 rounded w-1/3 mb-4"></div>
    <div className="space-y-3">
      <div className="h-4 bg-slate-700 rounded w-full"></div>
      <div className="h-4 bg-slate-700 rounded w-5/6"></div>
      <div className="h-4 bg-slate-700 rounded w-full"></div>
      <div className="h-4 bg-slate-700 rounded w-3/4"></div>
    </div>
  </div>
);

export const Dashboard: React.FC<DashboardProps> = ({ result, isLoading }) => {
  if (isLoading) {
    return (
      <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <LoadingSkeleton className="lg:col-span-3" />
        <LoadingSkeleton className="lg:col-span-2 h-96" />
        <LoadingSkeleton className="h-96" />
      </div>
    );
  }

  if (!result) {
    return (
      <div className="mt-8 text-center py-16 px-6 bg-slate-800/50 rounded-2xl border border-dashed border-slate-600">
        <h2 className="text-2xl font-semibold text-slate-400">Your Report Will Appear Here</h2>
        <p className="text-slate-500 mt-2">Enter some reviews and click "Generate Report" to start.</p>
      </div>
    );
  }

  return (
    <div className="mt-8 grid gap-8">
      <ExecutiveSummary summary={result.executiveSummary} />
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <SentimentTrendChart data={result.sentimentTrend} />
        </div>
        <WordCloud data={result.wordCloud} />
      </div>
    </div>
  );
};
