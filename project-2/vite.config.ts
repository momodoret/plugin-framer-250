import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Workaround #16.3b (from the component .md docs): exclude the precompiled
// Framer bundles from React Fast Refresh. react-refresh's computeFullKey
// recurses forever on the bundle's mutual component references and overflows
// the stack, killing HMR. Excluded files do a full reload instead.
export default defineConfig({
  plugins: [
    react({
      exclude: [
        /_framer-runtime\.js$/,
        /_responsive-runtime\.js$/,
        /\/components\/[A-Za-z][^/]*\/[A-Za-z][^/]*\.js$/, // any precompiled Framer component bundle
      ],
    }),
  ],
})
