import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // host: true exposes the dev server on your local network, so you can open
    // it on your phone with the "Network:" URL that `npm run dev` prints.
    host: true,
    port: 5173,
  },
})
