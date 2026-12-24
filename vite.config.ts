import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { ICON_FILE, iconBlock, iconSource } from './plugins/icon-source.mjs'
import { seo } from './plugins/seo.mjs'

export default defineConfig({
  plugins: [iconSource(), react(), seo()],
  build: {
    // The Lucide data (~1 MB) gets its own file, so a deploy that only touches animations leaves it and React cached.
    // The animations (~12 MB in all) go in alphabetical blocks, the order the grid shows them in: a page loads just
    // the blocks it has on screen
    chunkSizeWarningLimit: 1000,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'react', test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/ },
            { name: 'lucide-data', test: /src[\\/]generated[\\/]icons\.json/ },
            { name: iconBlock, test: ICON_FILE },
          ],
        },
      },
    },
  },
})
