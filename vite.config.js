import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Saved reading data belongs to one address, so the port must never change.
const server = { port: 5173, strictPort: true };

export default defineConfig({
  base: './', // works from any folder on any static host
  plugins: [react()],
  server,
  preview: server,
});
