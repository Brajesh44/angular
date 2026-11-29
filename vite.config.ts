import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8080', // Your backend
        changeOrigin: true,
        secure: false
      }
    }
  }
});
