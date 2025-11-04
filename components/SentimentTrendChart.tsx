
import React from 'react';
import type { SentimentDataPoint } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface SentimentTrendChartProps {
  data: SentimentDataPoint[];
}

export const SentimentTrendChart: React.FC<SentimentTrendChartProps> = ({ data }) => {
  return (
    <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 shadow-lg h-96">
      <h2 className="text-2xl font-bold text-sky-400 mb-4">Sentiment Trend</h2>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{ top: 5, right: 20, left: -10, bottom: 40 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis 
            dataKey="reviewIndex" 
            stroke="#94a3b8" 
            label={{ value: 'Review Index', position: 'insideBottom', offset: -25, fill: '#94a3b8' }}
          />
          <YAxis 
            stroke="#94a3b8" 
            domain={[-1, 1]} 
            label={{ value: 'Sentiment Score', angle: -90, position: 'insideLeft', fill: '#94a3b8' }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1e293b',
              borderColor: '#334155',
              color: '#cbd5e1'
            }}
            labelStyle={{ color: '#94a3b8' }}
          />
          <Legend wrapperStyle={{ color: '#e2e8f0', paddingTop: '20px' }} />
          <Line type="monotone" dataKey="sentimentScore" stroke="#22d3ee" strokeWidth={2} dot={{ r: 2 }} activeDot={{ r: 6 }} name="Sentiment Score" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
