import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    federation({
      name: 'adminModule',
      filename: 'remoteEntry.js',
      exposes: {
        './AdminApp': './src/AdminApp.jsx',
      },
      shared: ['react', 'react-dom', 'react-router-dom'],
    }),
  ],
  server: { port: 3003 },
  preview: { port: 3003 },
  build: { target: 'esnext' },
})