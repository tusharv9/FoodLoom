import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    federation({
      name: 'recipeModule',
      filename: 'remoteEntry.js',
      exposes: {
        './RecipeApp': './src/RecipeApp.jsx',
      },
      shared: ['react', 'react-dom', 'react-router-dom'],
    }),
  ],
  server: { port: 3002 },
  preview: { port: 3002 },
  build: { target: 'esnext' },
})