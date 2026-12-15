import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), babel({ presets: [reactCompilerPreset()] })],
  ssr: {
    // Bundle styled-components into the SSR build: when externalized, its CJS
    // default export interops incorrectly under Node's ESM loader.
    noExternal: ['styled-components'],
  },
})
