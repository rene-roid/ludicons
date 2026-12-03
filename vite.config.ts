import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { iconSource } from './plugins/icon-source.mjs'

export default defineConfig({
  plugins: [iconSource(), react()],
})
