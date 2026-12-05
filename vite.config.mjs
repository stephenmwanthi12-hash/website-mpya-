import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
  ],
  server: {
    host: true, // Listen on all network interfaces (0.0.0.0) so other devices can access it
    port: 5173,
    strictPort: true, // Don't silently switch ports - keeps the URL predictable
    open: false,
  },
});