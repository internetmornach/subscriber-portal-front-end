
import { GoogleGenAI } from "@google/genai";

// Fix: Direct use of process.env.API_KEY as per Google GenAI SDK mandatory guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const geminiAssistant = {
  recommendPlan: async (userInput: string): Promise<string> => {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `A WiFi user is asking: "${userInput}".
        Our plans are:
        1. 1 Hour (20 KES) - Basic
        2. 24 Hours (50 KES) - Popular
        3. 30 Days (1500 KES) - Monthly Home
        4. Premium Monthly (2500 KES) - 5 Devices, 50Mbps speed.
        Recommend the best plan and explain why briefly. Be helpful and professional.`,
        config: {
          temperature: 0.7,
        },
      });
      // Fix: Access response.text as a property (not a method) and handle potential undefined values.
      return response.text ?? "I'm sorry, I couldn't generate a recommendation at this time.";
    } catch (error) {
      console.error("Gemini Assistant error:", error);
      return "I'm having trouble recommending a plan right now. Our Premium plan is usually a great choice for multiple devices!";
    }
  }
};