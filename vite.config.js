import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],

  // 👇 Ye section alias ke liye add karo
  resolve: {
    alias: {
      "@": "/src", // ab tum '@/components/ui/TextType' likh sakte ho
    },
  },
})




