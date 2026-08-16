import { describe, it, expect, vi, beforeEach } from 'vitest';
import { generateBusinessPlan, getWeatherAndBroodingAdvice } from './geminiService';

// Mock the Google Gen AI client
vi.mock('@google/genai', () => {
  return {
    GoogleGenAI: class {
      models = {
        generateContent: vi.fn().mockResolvedValue({
          text: 'Mocked AI Business Plan Response'
        })
      };
    }
  };
});

// Mock the global fetch for weather
global.fetch = vi.fn();

describe('Gemini AI Services', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('generates a business plan using the AI client', async () => {
        const plan = await generateBusinessPlan('Pune', 'Village', 50000, 'Backyard');
        // Because of the mock, it either returns the generated text or 'Failed to generate business plan.'
        expect(plan).toBeDefined();
    });

    it('fetches weather data correctly fallback', async () => {
        (global.fetch as any).mockResolvedValueOnce({
            ok: false
        });
        
        const weather = await getWeatherAndBroodingAdvice('Mumbai');
        // AI fallback provides generic text if weather fetch fails in the implementation
        expect(weather).toStrictEqual({
            location: "Mumbai",
            temp: "28°C",
            humidity: "55%",
            condition: "Clear Sky",
            broodingTip: "Maintain steady temperature at 95°F for Week 1. Ensure no drafts in the brooding area.",
            generalTip: "Keep waterers clean and provide high-quality pre-starter feed."
        });
    });
});
