import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({ apiKey });
}

export const generateLoveNote = async (partnerName: string = "My Love"): Promise<string> => {
  if (!ai) {
    console.warn("Gemini API Key not found. Returning fallback note.");
    return "Roses are red, violets are blue, life is beautiful, but not as beautiful as you!";
  }

  try {
    const model = "gemini-3-flash-preview";
    const prompt = `Write a short, very romantic, cute, and rhyming 4-line poem for a Valentine's card for someone named "${partnerName}". Make it sweet, heartwarming, and slightly cheesy in a good way. Do not include any intro text, just the poem.`;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text || "You make my heart smile in ways I never knew possible.";
  } catch (error) {
    console.error("Error generating love note:", error);
    return "Even when technology fails, my love for you never will. (AI Error, but the love is real!)";
  }
};
