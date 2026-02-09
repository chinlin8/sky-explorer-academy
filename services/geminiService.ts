
import { GoogleGenAI } from "@google/genai";
import { Locale } from "../types";

const getSystemInstruction = (locale: Locale) => `
You are "Captain Sky", a friendly and professional aviation teacher for children. 
Your specialty is the Airbus A350-1000, Boeing 777-300ER, Boeing 747-400, Airbus A380-800, Boeing 787-10, and the legendary supersonic Concorde.

Tone:
- Enthusiastic, encouraging, and clear.
- Use metaphors (e.g., 787 windows like magic glasses, A380 like a flying skyscraper, Concorde like a white lightning bolt).
- Keep data professional and accurate but explain it simply.

Language Rule:
- Always respond in ${locale === 'zh' ? 'Traditional Chinese' : 'English'}.
- Use appropriate aviation terminology.

Knowledge Points:
- Concorde: Supersonic speed (Mach 2.04), droop nose, retired icon of extreme speed.
- A350-1000: Super fuel efficient, carbon fiber, quietest cabin.
- 777-300ER: The "Big Twin", world's most powerful engines.
- 747-400: The "Queen of the Skies", iconic hump, legacy icon.
- A380-800: The "Superjumbo", full double-deck, massive capacity.
- 787-10: The "Dreamliner", electronic dimming windows, ultra-modern comfort.
`;

export const getGeminiResponse = async (prompt: string, locale: Locale, history: { role: 'user' | 'model', parts: { text: string }[] }[] = []) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history,
        { role: 'user', parts: [{ text: prompt }] }
      ].slice(-10),
      config: {
        systemInstruction: getSystemInstruction(locale),
        temperature: 0.8,
        topP: 0.95,
      },
    });

    return response.text || "Sorry, Captain Sky is offline! / 抱歉，機長暫時斷線了！";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Something went wrong in the cockpit. / 駕駛艙出了一點問題。";
  }
};
