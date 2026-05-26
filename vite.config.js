import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/react-api-dashboard/', // <--- WAJIB TAMBAH INI (Sesuaikan dengan nama repository GitHub-mu)
})