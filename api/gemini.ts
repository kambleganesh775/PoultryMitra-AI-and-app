import { GoogleGenAI } from '@google/genai';

export const config = {
  runtime: 'nodejs',
};

export default async function handler(req: any, res: any) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'Server Gemini API key is not configured.' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    const { model = 'gemini-3.5-flash-lite', contents, config: genConfig } = body || {};

    if (!contents) {
      return res.status(400).json({ error: 'Missing contents payload.' });
    }

    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model,
      contents,
      config: genConfig,
    });

    return res.status(200).json({
      text: response.text || '',
      candidates: response.candidates || [],
    });
  } catch (error: any) {
    console.error('Gemini Proxy Error:', error);
    return res.status(500).json({ error: error?.message || 'Gemini proxy request failed' });
  }
}
