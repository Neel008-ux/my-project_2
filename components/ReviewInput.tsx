
import React, { useState } from 'react';
import { SparklesIcon } from './icons';

interface ReviewInputProps {
  onAnalyze: (reviewsText: string, isDeepAnalysis: boolean) => void;
  isLoading: boolean;
}

export const ReviewInput: React.FC<ReviewInputProps> = ({ onAnalyze, isLoading }) => {
  const [reviewsText, setReviewsText] = useState('');
  const [isDeepAnalysis, setIsDeepAnalysis] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAnalyze(reviewsText, isDeepAnalysis);
  };

  return (
    <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 shadow-lg">
      <form onSubmit={handleSubmit}>
        <textarea
          value={reviewsText}
          onChange={(e) => setReviewsText(e.target.value)}
          placeholder="Paste a large batch of raw text reviews here..."
          className="w-full h-48 p-4 bg-slate-900 border border-slate-600 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-none transition-shadow text-slate-300 resize-y"
          disabled={isLoading}
        />
        <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3 cursor-pointer select-none" onClick={() => !isLoading && setIsDeepAnalysis(!isDeepAnalysis)}>
            <div className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${isDeepAnalysis ? 'bg-sky-500' : 'bg-slate-600'}`}>
              <span className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${isDeepAnalysis ? 'translate-x-6' : 'translate-x-1'}`} />
            </div>
            <div className="flex items-center space-x-2">
              <SparklesIcon className="w-5 h-5 text-sky-400" />
              <span className="font-medium text-slate-300">Deep Analysis</span>
            </div>
          </div>
          <button
            type="submit"
            disabled={isLoading || !reviewsText.trim()}
            className="w-full sm:w-auto bg-sky-600 hover:bg-sky-500 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 disabled:scale-100 flex items-center justify-center"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Analyzing...
              </>
            ) : 'Generate Report'}
          </button>
        </div>
      </form>
    </div>
  );
};
