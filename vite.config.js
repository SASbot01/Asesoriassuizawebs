import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Las webs envían formularios a endpoints relativos `/api/*` (captura de leads,
// webinar, traducción de CV, etc.). En local los reenviamos al backend de
// producción para que los formularios sigan funcionando sin montar el backend.
// Cambia API_TARGET si tienes el backend corriendo en otro sitio.
const API_TARGET = process.env.API_TARGET || 'https://central.blackwolfsec.io'

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
    proxy: {
      '/api': {
        target: API_TARGET,
        changeOrigin: true,
        secure: true,
      },
    },
  },
})
