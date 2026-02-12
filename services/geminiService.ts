
import { GoogleGenAI } from "@google/genai";

const getAI = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
};

export const getAIResponse = async (userPrompt: string) => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userPrompt,
      config: {
        systemInstruction: `You are an expert Electronics Engineer consultant. 
        You provide detailed, professional, and practical advice on:
        1. PCB Design & Layout
        2. Embedded Systems (Arduino, STM32, ESP32)
        3. IoT Architecture
        4. Analog & Digital Circuits
        5. Component Selection
        Respond in Arabic primarily, but use English for technical terms. 
        Be encouraging and technically accurate.`,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "عذراً، حدث خطأ أثناء معالجة طلبك. يرجى المحاولة لاحقاً.";
  }
};
