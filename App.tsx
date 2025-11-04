
import React, { useState } from 'react';
import type { AnalysisResult } from './types';
import { analyzeSentiment } from './services/geminiService';
import { ReviewInput } from './components/ReviewInput';
import { Dashboard } from './components/Dashboard';
import { ChatWidget } from './components/ChatWidget';

const App: React.FC = () => {
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (reviewsText: string, isDeepAnalysis: boolean) => {
    if (!reviewsText.trim()) {
      setError("Please paste some reviews before analyzing.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      const result = await analyzeSentiment(reviewsText, isDeepAnalysis);
      setAnalysisResult(result);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "An unknown error occurred during analysis.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-sky-400">
            Customer Sentiment Dashboard
          </h1>
          <p className="mt-2 text-lg text-slate-400">
            Paste raw text reviews to generate an AI-powered visual report.
          </p>
        </header>

        <main>
          <ReviewInput onAnalyze={handleAnalyze} isLoading={isLoading} />

          {error && (
            <div className="mt-6 bg-red-900/50 border border-red-500 text-red-300 px-4 py-3 rounded-lg text-center">
              <p><strong>Error:</strong> {error}</p>
            </div>
          )}

          <Dashboard result={analysisResult} isLoading={isLoading} />
        </main>
      </div>
      <ChatWidget />
    </div>
  );
};

export default App;
