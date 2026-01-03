
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { Book, SearchResult } from "../types";

// Always use the process.env.API_KEY directly
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const searchBookWithGrounding = async (query: string): Promise<SearchResult> => {
  // Use gemini-3-flash-preview for the fastest performance with Google Search grounding
  const prompt = `Research the book: "${query}". 
  Provide:
  1. A 1-paragraph summary.
  2. 3 key themes (no bullets).
  3. EXACTLY this footer:
     [RATINGS_START]
     Average Reader Ratings (early 2026):
     Goodreads: [Rating]/5 stars
     Amazon: [Rating]/5 stars
     Audible: [Rating]/5 stars
     [RATINGS_END]

  Rules: NO asterisks (*), NO markdown lists, English only. Use Google Search for real 2026 stats.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        // No thinking budget for flash to maximize speed
      },
    });

    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks
      ?.map((chunk: any) => ({
        title: chunk.web?.title || 'Verified Source',
        uri: chunk.web?.uri || '',
      }))
      .filter((s: any) => s.uri) || [];

    return {
      title: query,
      author: "", 
      summary: response.text || "No details found.",
      sources: sources.slice(0, 5),
    };
  } catch (error) {
    console.error("Gemini Search Error:", error);
    throw error;
  }
};

export const getQuickSummary = async (bookTitle: string) => {
  // Lightweight call for a quick hook
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `1-sentence English hook for the book: "${bookTitle}". No markdown.`,
  });
  return response.text;
};

export const analyzeBookCover = async (base64Image: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        { inlineData: { data: base64Image, mimeType: 'image/jpeg' } },
        { text: "Identify this English book cover. Return JSON: {title, author, suggestedPrice (INR), conditionNotes}." }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          author: { type: Type.STRING },
          suggestedPrice: { type: Type.NUMBER },
          conditionNotes: { type: Type.STRING }
        },
        required: ["title", "author", "suggestedPrice"]
      }
    }
  });
  return JSON.parse(response.text);
};

export const deepLiteraryAnalysis = async (query: string) => {
  // Keep Pro for deep analysis but with a moderate thinking budget for speed/quality balance
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: query,
    config: {
      thinkingConfig: { thinkingBudget: 1000 }
    }
  });
  return response.text;
};

export const createChatSession = () => {
  return ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: "You are Lumina, an expert English literary guide. Provide clean text without asterisks or markdown symbols.",
    }
  });
};
