import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // 在构建时跳过 TypeScript 类型检查
  build: {
    // @ts-ignore
    reportCompressedSize: false,
  },
})
