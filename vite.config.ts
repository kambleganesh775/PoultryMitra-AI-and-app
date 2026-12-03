/// <reference types="vitest" />
import path from 'path';
import { createRequire } from 'module';
import { defineConfig, loadEnv, Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const requireFromRoot = createRequire(import.meta.url);

function localGeminiProxyPlugin(apiKey: string): Plugin {
  return {
    name: 'local-gemini-proxy',
    configureServer(server) {
      server.middlewares.use('/api/gemini', async (req, res) => {
        if (req.method === 'OPTIONS') {
          res.statusCode = 200;
          res.end();
          return;
        }
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Method not allowed' }));
          return;
        }
        if (!apiKey) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'GEMINI_API_KEY is not configured in .env' }));
          return;
        }

        let rawBody = '';
        req.on('data', (chunk) => {
          rawBody += chunk;
        });
        req.on('end', async () => {
          try {
            const parsed = JSON.parse(rawBody || '{}');
            const { GoogleGenAI } = requireFromRoot('./node_modules/@google/genai/dist/index.cjs');
            const ai = new GoogleGenAI({ apiKey });
            const response = await ai.models.generateContent({
              model: parsed.model || 'gemini-2.5-flash-lite',
              contents: parsed.contents,
              config: parsed.config,
            });
            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({
              text: response.text || '',
              candidates: response.candidates || [],
            }));
          } catch (error: any) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: error?.message || 'Gemini proxy request failed' }));
          }
        });
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const serverApiKey = env.GEMINI_API_KEY || env.VITE_GEMINI_API_KEY || env.API_KEY || '';

  return {
    build: {
      minify: true,
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ['react', 'react-dom', 'react-router-dom', 'recharts', 'lucide-react'],
          },
        },
      },
    },
    server: {
      port: 3000,
      host: '0.0.0.0',
    },
    plugins: [react(), localGeminiProxyPlugin(serverApiKey)],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
        '@google/genai': path.resolve(__dirname, 'node_modules/@google/genai/dist/index.cjs'),
      },
    },
    test: {
      environment: 'jsdom',
      globals: true,
      setupFiles: ['./vitest.setup.ts'],
    },
  };
});
