import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base './' : le build statique fonctionne depuis n'importe quel sous-dossier / hébergeur statique.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
