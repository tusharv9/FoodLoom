import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    federation({
      name: 'foodModule',
      filename: 'remoteEntry.js',
      exposes: {
        './FoodApp': './src/FoodApp.jsx',
      },
      shared: ['react', 'react-dom', 'react-router-dom'],
    }),
  ],
  server: { port: 3001 },
  preview: { port: 3001 },
  build: { target: 'esnext' },
})