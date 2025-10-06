import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  css: {
    // Optional: Enable PostCSS (Tailwind uses this automatically)
    postcss: './postcss.config.js',
  },
  server: {
    port: 5173, // You can change this if needed
    open: true, // Automatically opens browser
  },
});
