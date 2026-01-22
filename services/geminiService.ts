
import { GoogleGenAI, Type } from "@google/genai";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async getAssetInsights(assetName: string, logs: any[]) {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Analyze the maintenance logs for asset "${assetName}" and provide a brief status report including:
        1. Predicted risk level (0-100)
        2. Key maintenance concern
        3. Recommended next action.
        
        Logs: ${JSON.stringify(logs)}`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              riskLevel: { type: Type.NUMBER },
              concern: { type: Type.STRING },
              nextAction: { type: Type.STRING },
              summary: { type: Type.STRING }
            },
            required: ["riskLevel", "concern", "nextAction", "summary"]
          }
        }
      });

      return JSON.parse(response.text || '{}');
    } catch (error) {
      console.error("Gemini Error:", error);
      return null;
    }
  }
}

export const geminiService = new GeminiService();
