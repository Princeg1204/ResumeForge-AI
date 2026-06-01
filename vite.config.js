import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    port: 5173,       // Always use the same port
    strictPort: false, // If 5173 is busy, pick next available
    open: true,        // Auto-open browser when server starts
    host: true,        // Allow access from network
  },
});
