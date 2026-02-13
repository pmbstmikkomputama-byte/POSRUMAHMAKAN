
import { GoogleGenAI, Type } from "@google/genai";
import { MenuItem } from "../types";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async getSmartRecommendation(currentItems: string[], menu: MenuItem[]): Promise<string> {
    try {
      const menuContext = menu.map(m => `${m.name} (${m.price})`).join(", ");
      const currentContext = currentItems.length > 0 
        ? `Customer has selected: ${currentItems.join(", ")}.`
        : "Customer hasn't selected anything yet.";

      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `You are a helpful waiter at 'Ayam Goreng & Bakar Putra Wringin Pak Agus'. 
        Current Menu: ${menuContext}.
        ${currentContext}
        Suggest 1 additional item or a combo that would complement their current selection or highlight a house specialty. 
        Keep it very short (max 2 sentences) in Indonesian.`,
        config: {
          temperature: 0.7,
        }
      });

      return response.text || "Cobalah Ayam Goreng Dada kami yang menjadi favorit pelanggan!";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "Saran: Tambahkan Sayur Asem untuk kesegaran ekstra!";
    }
  }

  async chatWithCustomer(query: string, menu: MenuItem[]): Promise<string> {
    try {
      const menuDetails = menu.map(m => `- ${m.name}: ${m.description} (Rp ${m.price})`).join("\n");
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Context: POS for 'Ayam Goreng & Bakar Putra Wringin Pak Agus'.
        Menu:
        ${menuDetails}
        
        Question: ${query}
        
        Answer professionally in Indonesian.`,
        config: {
          temperature: 0.4,
        }
      });
      return response.text || "Maaf, saya tidak mengerti. Ada yang bisa saya bantu dengan menu kami?";
    } catch (error) {
      return "Mohon maaf, layanan asisten sedang tidak tersedia.";
    }
  }
}

export const geminiService = new GeminiService();
