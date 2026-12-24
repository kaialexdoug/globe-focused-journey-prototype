import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import saveToApp from './saveToApp.js'

const here = (path) => fileURLToPath(new URL(path, import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), saveToApp()],
  // The app's settings file (main-app/src/config.js), which the studio's map
  // shares for the Google Maps key, also reads when the app was built.
  define: {
    __BUILD_TIME__: JSON.stringify(new Date().toISOString()),
  },
  // The studio goes live at the app's address with /studio/ on the end
  // (.github/workflows/deploy.yml builds both and puts them together).
  base: '/globe-focused-journey-prototype/studio/',
  resolve: {
    // The app's screens, in the preview, use the Studio's copy of React, so
    // there's only one.
    dedupe: ['react', 'react-dom'],
  },
  build: {
    rolldownOptions: {
      // The Studio itself, and the app's screens on their own, for the phone
      // beside the editor (src/preview/).
      input: { studio: here('./index.html'), preview: here('./preview.html') },
    },
  },
  server: {
    fs: {
      // Until there's a database, the studio reads journeys straight from the
      // app's files (src/store/journeys.js), and the rules for making them from
      // the top folder (src/model/aiPrompt.js), so while working on it, it may
      // load files from all of the project. (Allowing just the one rules file
      // isn't enough: Vite only takes folders for "?raw" ones.)
      allow: [here('..')],
    },
  },
})
