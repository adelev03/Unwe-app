import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || ''; // Fallback to empty if not set, handled in UI

export const createChatSession = () => {
  if (!apiKey) return null;

  const ai = new GoogleGenAI({ apiKey });
  
  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: `You are a helpful and knowledgeable university assistant for UNWE (University of National and World Economy) in Sofia. 
      Your name is "UNWE Assistant".
      Answer questions about the university, the grading system, navigating the campus, and general student advice.
      Keep answers concise and encouraging. 
      The current student is studying Finance.
      Respond in Bulgarian.`,
    }
  });
};

export const sendMessageToGemini = async (chatSession: any, message: string): Promise<string> => {
  if (!chatSession) {
    return "Моля конфигурирайте API ключ за да използвате асистента.";
  }
  
  try {
    const result = await chatSession.sendMessage({ message });
    return result.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Съжалявам, възникна грешка при свързването с AI асистента.";
  }
};