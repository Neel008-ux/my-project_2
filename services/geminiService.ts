
import { GoogleGenAI, Type } from "@google/genai";
import type { AnalysisResult, ChatMessage } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const analysisSchema = {
  type: Type.OBJECT,
  properties: {
    executiveSummary: {
      type: Type.STRING,
      description: "A concise summary (around 150 words) identifying top 3 actionable areas for improvement."
    },
    sentimentTrend: {
      type: Type.ARRAY,
      description: "An array of sentiment scores for each review, in order.",
      items: {
        type: Type.OBJECT,
        properties: {
          reviewIndex: { type: Type.NUMBER, description: "The 1-based index of the review." },
          sentimentScore: { type: Type.NUMBER, description: "Sentiment score from -1.0 (very negative) to 1.0 (very positive)." }
        },
        required: ["reviewIndex", "sentimentScore"]
      }
    },
    wordCloud: {
      type: Type.OBJECT,
      description: "Data for generating word clouds for praises and complaints.",
      properties: {
        praises: {
          type: Type.ARRAY,
          description: "Top 20 keywords/phrases from positive reviews with their frequencies.",
          items: {
            type: Type.OBJECT,
            properties: {
              text: { type: Type.STRING },
              value: { type: Type.NUMBER, description: "Frequency count." }
            },
            required: ["text", "value"]
          }
        },
        complaints: {
          type: Type.ARRAY,
          description: "Top 20 keywords/phrases from negative reviews with their frequencies.",
          items: {
            type: Type.OBJECT,
            properties: {
              text: { type: Type.STRING },
              value: { type: Type.NUMBER, description: "Frequency count." }
            },
            required: ["text", "value"]
          }
        }
      },
      required: ["praises", "complaints"]
    }
  },
  required: ["executiveSummary", "sentimentTrend", "wordCloud"]
};


export const analyzeSentiment = async (reviewsText: string, isDeepAnalysis: boolean): Promise<AnalysisResult> => {
  const model = isDeepAnalysis ? 'gemini-2.5-pro' : 'gemini-2.5-flash';
  const config = isDeepAnalysis ? { thinkingConfig: { thinkingBudget: 32768 } } : {};

  const prompt = `
    Analyze the following customer reviews. Provide a detailed sentiment analysis in a structured JSON format.

    Instructions:
    1.  **Executive Summary:** Write a concise executive summary (around 150 words) that identifies the top 3 most critical and actionable areas for improvement based on the reviews. Be specific and suggest concrete actions.
    2.  **Sentiment Trend:** For each review provided, assign a sentiment score from -1.0 (very negative) to 1.0 (very positive). Create a data point for each review using its 1-based index as the identifier. If there are more than 100 reviews, provide a representative sample of 100 data points.
    3.  **Word Cloud Data:** Identify the most frequent keywords or short phrases. Separate them into two lists: 'praises' for positive feedback and 'complaints' for negative feedback. For each word/phrase, provide a frequency count. Return the top 20 for each category.

    Input Reviews:
    ---
    ${reviewsText}
    ---

    Return ONLY the JSON object that adheres to the provided schema. Do not include any other text, explanations, or markdown formatting around the JSON.
  `;
  
  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        ...config,
        responseMimeType: 'application/json',
        responseSchema: analysisSchema,
      }
    });

    const jsonText = response.text.trim();
    return JSON.parse(jsonText) as AnalysisResult;
  } catch (error) {
    console.error("Error in analyzeSentiment:", error);
    throw new Error("Failed to analyze sentiment. The AI model might be overloaded or the input is invalid.");
  }
};


export const continueChat = async (history: ChatMessage[], newMessage: string): Promise<string> => {
    const chat = ai.chats.create({ model: 'gemini-2.5-flash', history: history.map(msg => ({
        role: msg.role,
        parts: [{text: msg.content}]
    })) });
    
    try {
        const response = await chat.sendMessage({ message: newMessage });
        return response.text;
    } catch (error) {
        console.error("Error in continueChat:", error);
        throw new Error("Failed to get response from chatbot.");
    }
};
