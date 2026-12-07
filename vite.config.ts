import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
// base ต้องตรงกับชื่อ repo บน GitHub
export default defineConfig({ base: '/nightphoto/', plugins: [react(), tailwindcss()] })
