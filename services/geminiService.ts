
import { GoogleGenAI, Type, Modality } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const fileToGenerativePart = (base64: string, mimeType: string) => {
  return {
    inlineData: {
      data: base64.split(',')[1],
      mimeType,
    },
  };
};

export const generateCaptions = async (imageBase64: string): Promise<string[]> => {
  const mimeType = imageBase64.match(/data:(image\/\w+);base64,/)?.[1] || 'image/png';
  const imagePart = fileToGenerativePart(imageBase64, mimeType);

  const prompt = `Analyze this image and generate 5 short, witty, and funny captions suitable for a meme. The captions should be relevant to the image content. Return the response as a JSON object.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts: [imagePart, { text: prompt }] },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            captions: {
              type: Type.ARRAY,
              items: {
                type: Type.STRING,
                description: 'A witty and funny caption for the meme.'
              },
              description: 'An array of 5 suggested meme captions.'
            }
          },
          required: ['captions']
        }
      }
    });

    const jsonText = response.text.trim();
    const result = JSON.parse(jsonText);
    
    if (result && Array.isArray(result.captions) && result.captions.length > 0) {
      return result.captions.slice(0, 5);
    } else {
      console.warn("AI response did not contain valid captions:", result);
      return ["Try again!", "Hmm, clever.", "I got nothing.", "So meta.", "This is fine."];
    }
  } catch (error) {
    console.error("Error generating captions:", error);
    throw error;
  }
};


export const editImage = async (imageBase64: string, prompt: string): Promise<string> => {
  const mimeType = imageBase64.match(/data:(image\/\w+);base64,/)?.[1] || 'image/png';
  const imagePart = fileToGenerativePart(imageBase64, mimeType);
  const textPart = { text: prompt };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: { parts: [imagePart, textPart] },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });
    
    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return part.inlineData.data;
      }
    }
    throw new Error("No image data returned from API");

  } catch (error) {
    console.error("Error editing image:", error);
    throw error;
  }
};
