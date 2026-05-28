import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    federation({
      name: 'host',
      remotes: {
        foodModule:   'http://localhost:3001/assets/remoteEntry.js',
        recipeModule: 'http://localhost:3002/assets/remoteEntry.js',
        adminModule:  'http://localhost:3003/assets/remoteEntry.js',
      },
      shared: ['react', 'react-dom', 'react-router-dom'],
    }),
  ],
  server: { port: 3000 },
  preview: { port: 3000 },
  build: { target: 'esnext' },
})