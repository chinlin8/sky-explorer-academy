import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
    // 這裡會抓取本地 .env 檔案
    const env = loadEnv(mode, '.', '');
    
    // 這裡優先抓取 Vercel 的系統環境變數，如果沒有才抓 env 檔案裡的
    const apiKey = process.env.GEMINI_API_KEY || env.GEMINI_API_KEY;

    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [react()],
      define: {
        // 確保即便 apiKey 是 undefined，也不會讓 JS 語法出錯
        'process.env.API_KEY': JSON.stringify(apiKey || ""),
        'process.env.GEMINI_API_KEY': JSON.stringify(apiKey || "")
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});
