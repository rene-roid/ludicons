import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { iconSource } from './plugins/icon-source.mjs'
import { seo } from './plugins/seo.mjs'

export default defineConfig({
  plugins: [iconSource(), react(), seo()],
  build: {
    // ~1 MB of Lucide data and ~600 kB of animations in their own files: they download in parallel,
    // and a deploy that only adds an animation leaves React and the Lucide data cached
    chunkSizeWarningLimit: 1000,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'react', test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/ },
            { name: 'lucide-data', test: /src[\\/]generated[\\/]icons\.json/ },
            { name: 'animated', test: /^(?!\0)[^?]*src[\\/]icons[\\/]animated[\\/][^?]*\.tsx$/ },
          ],
        },
      },
    },
  },
})
