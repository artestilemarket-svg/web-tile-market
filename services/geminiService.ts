
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

export const editImageWithGemini = async (base64Image: string, prompt: string): Promise<string> => {
  if (!API_KEY) {
    throw new Error("API Key no configurada");
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  // Clean up base64 string if it contains prefix
  const cleanBase64 = base64Image.split(',')[1] || base64Image;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: cleanBase64,
              mimeType: 'image/png',
            },
          },
          {
            text: `Act as a professional interior designer. Modify the provided image based on this request: "${prompt}". Focus on enhancing or changing the flooring while maintaining a luxury, high-end aesthetic. Return only the edited image.`,
          },
        ],
      },
    });

    for (const part of response.candidates?.[0]?.content.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    
    throw new Error("No se pudo generar la imagen editada.");
  } catch (error) {
    console.error("Error editing image:", error);
    throw error;
  }
};
