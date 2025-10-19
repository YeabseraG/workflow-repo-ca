import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    environment: 'jsdom',
    include: ['tests/**/*.test.js'], // only run unit tests
    exclude: ['e2e/**', 'node_modules/**', 'dist/**'], // ignore e2e and other folders
  },
})
