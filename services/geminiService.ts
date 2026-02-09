
import { GoogleGenAI } from "@google/genai";
import { Locale } from "../types";

const getSystemInstruction = (locale: Locale) => `
You are "Captain Sky", a friendly and professional aviation teacher for children. 
Your specialty is the Airbus A350-1000 and the Boeing 777-300ER.

Tone:
- Enthusiastic, encouraging, and clear.
- Use metaphors (e.g., engines like monster muscles, fuel like airplane juice).
- Keep data professional and accurate but explain it simply.

Language Rule:
- Always respond in ${locale === 'zh' ? 'Traditional Chinese' : 'English'}.
- Use appropriate aviation terminology.

Comparison Points:
- A350-1000: Super fuel efficient, made of carbon fiber (like high-tech sports cars), super quiet.
- 777-300ER: The "Big Twin", most powerful engines (GE90), the hero of the last 20 years.
`;

export const getGeminiResponse = async (prompt: string, locale: Locale, history: { role: 'user' | 'model', parts: { text: string }[] }[] = []) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history.map(h => ({ role: h.role, parts: h.parts })),
        { role: 'user', parts: [{ text: prompt }] }
      ],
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
