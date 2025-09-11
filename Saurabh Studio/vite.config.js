import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path' // 🔥 Import path for resolving aliases

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'), // ✅ This line adds '@' as alias to 'src'
    },
  },server: {
    proxy: {
      '/api': {
        target: 'https://saurabhstudiosite.onrender.com', // Your backend port
        changeOrigin: true,
        secure: false,
      }
    }
  }
})