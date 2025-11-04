
export interface Word {
  text: string;
  value: number;
}

export interface WordCloudData {
  praises: Word[];
  complaints: Word[];
}

export interface SentimentDataPoint {
  reviewIndex: number;
  sentimentScore: number;
}

export interface AnalysisResult {
  executiveSummary: string;
  sentimentTrend: SentimentDataPoint[];
  wordCloud: WordCloudData;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}
