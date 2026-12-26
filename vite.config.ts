import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// build ออกมาเป็น dist/index.html ไฟล์เดียว เอาไปวางบนโฮสต์ไหนก็ได้
export default defineConfig({ plugins: [react(), tailwindcss(), viteSingleFile()] })
