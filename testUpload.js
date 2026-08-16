import { GoogleGenAI } from "@google/genai";

async function main() {
  const key = process.env.VITE_GEMINI_API_KEY;
  const aiClient = new GoogleGenAI({ apiKey: key });

  try {
    const response = await aiClient.models.generateContent({
      model: 'gemini-2.5-flash-lite',
      contents: "Hello. What is 1+1?"
    });
    console.log("Success lite:", response.text);
  } catch (error) {
    console.error("Text Error:", error);
  }
}
main().catch(console.error);
