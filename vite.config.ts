import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Alamat aset dibuat relatif supaya situs tetap jalan di domain sendiri
  // maupun di subfolder, misalnya https://nama.github.io/sudimampir-kita/.
  base: './',
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react()],
})
