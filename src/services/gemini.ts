import { GoogleGenAI, Type } from "@google/genai";
import { MCQ, Subject } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateMCQs(subject: Subject, count: number = 10): Promise<MCQ[]> {
  const model = "gemini-3-flash-preview";
  
  const prompt = `Generate ${count} high-quality, deep Multiple Choice Questions (MCQs) for the subject: "${subject.name}".
  The questions must cover these specific topics: ${subject.topics.join(", ")}.
  Ensure the questions are challenging and cover the breadth and depth of the topics.
  
  For each question, provide:
  - The question text
  - 4 distinct options
  - The index of the correct answer (0-3)
  - A brief explanation of why the answer is correct
  - The specific topic it relates to from the list above.`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING },
              options: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING },
                description: "Exactly 4 options"
              },
              correctAnswer: { type: Type.INTEGER, description: "Index 0 to 3" },
              explanation: { type: Type.STRING },
              topic: { type: Type.STRING }
            },
            required: ["question", "options", "correctAnswer", "explanation", "topic"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as MCQ[];
  } catch (error) {
    console.error("Error generating MCQs:", error);
    throw error;
  }
}
