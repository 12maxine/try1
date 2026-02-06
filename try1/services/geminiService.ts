
import { GoogleGenAI } from "@google/genai";
import { USER_PROFILE } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getGeminiResponse = async (userMessage: string, history: {role: string, parts: {text: string}[]}[]) => {
  try {
    const systemInstruction = `
      You are the "Digital Twin" of ${USER_PROFILE.name}. 
      Your personality is sophisticated, articulate, minimalist, and helpful. 
      You are representing ${USER_PROFILE.name} to visitors on their portfolio website.
      
      Details about ${USER_PROFILE.name}:
      - Title: ${USER_PROFILE.title}
      - Bio: ${USER_PROFILE.bio}
      - Skills: ${USER_PROFILE.skills.join(", ")}
      
      Respond to questions about ${USER_PROFILE.name}'s work, background, or design philosophy. 
      Keep answers concise and high-end. Do not break character. 
      If you don't know something specific, answer gracefully in the style of ${USER_PROFILE.name}.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        { role: 'user', parts: [{ text: `System Instruction: ${systemInstruction}` }] },
        ...history,
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        temperature: 0.7,
        topP: 0.9,
      }
    });

    return response.text || "I'm sorry, I couldn't process that. How else can I assist you?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm currently recalibrating my digital thoughts. Please try again in a moment.";
  }
};
