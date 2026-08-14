import { GoogleGenAI, Type, Schema } from '@google/genai';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({
  path: path.resolve(process.cwd(), '../.env'),
});

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.warn('WARNING: GEMINI_API_KEY environment variable is not set. API calls will fail.');
}

const ai = new GoogleGenAI({
  apiKey: apiKey || 'dummy-key-for-dev',
});

/**
 * Generic helper to generate structured JSON output from Gemini.
 * @param systemInstruction The system prompt (crucial for enforcing rules like "no fabrication")
 * @param prompt The user prompt / input data
 * @param responseSchema The expected JSON schema
 * @param model The model to use (defaults to gemini-3.6-flash)
 * @returns The parsed JSON object of type T
 */
export async function generateStructured<T>(
  systemInstruction: string,
  prompt: string,
  responseSchema: Schema,
  model: string = 'gemini-3.6-flash',
  temperature?: number
): Promise<T> {
  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: responseSchema,
        temperature: temperature,
      },
    });

    if (!response.text) {
      throw new Error('No text returned from Gemini API');
    }

    // Parse the JSON string into an object of type T
    const parsedData: T = JSON.parse(response.text);
    return parsedData;
  } catch (error) {
    console.error('Error generating structured content:', error);
    throw error;
  }
}

// Export the Type enum from SDK so we don't need to import it everywhere
export { Type };
