
import { GoogleGenAI, Type } from "@google/genai";
import { AIParsedSnippet } from "../types";

/* Fixed: Use process.env.API_KEY directly for initialization as per guidelines */
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeSnippet = async (content: string): Promise<AIParsedSnippet> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze the following snippet and provide a title, a one-sentence summary, 3-5 relevant tags, and a broad category.
      Snippet: ${content}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "A catchy, short title for the snippet." },
            summary: { type: Type.STRING, description: "A concise one-sentence summary of the main point." },
            tags: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "3-5 keyword tags for categorization."
            },
            category: { type: Type.STRING, description: "A broad category like 'Work', 'Inspiration', 'Learning', 'Personal', etc." }
          },
          required: ["title", "summary", "tags", "category"]
        }
      }
    });

    /* Correctly using .text property instead of .text() method */
    const result = JSON.parse(response.text || '{}');
    return {
      title: result.title || "New Insight",
      summary: result.summary || "No summary available.",
      tags: result.tags || [],
      category: result.category || "Uncategorized"
    };
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return {
      title: "Untitled Insight",
      summary: "Analysis failed, but content saved.",
      tags: ["untagged"],
      category: "General"
    };
  }
};
