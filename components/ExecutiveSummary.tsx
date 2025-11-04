
import React from 'react';

interface ExecutiveSummaryProps {
  summary: string;
}

export const ExecutiveSummary: React.FC<ExecutiveSummaryProps> = ({ summary }) => {
  return (
    <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 shadow-lg">
      <h2 className="text-2xl font-bold text-sky-400 mb-3">AI Executive Summary</h2>
      <p className="text-slate-300 whitespace-pre-wrap leading-relaxed">{summary}</p>
    </div>
  );
};
