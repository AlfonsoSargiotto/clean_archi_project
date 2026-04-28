import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';
import { dirname, resolve } from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default defineConfig({
  test: {
    include: ['tests/**/*.spec.ts', 'tests/**/*.test.ts'],
    environment: 'node',
    globals: true,
  },
  resolve: {
    alias: {
      '@': '/src',
      '@application': resolve(__dirname, '/src/application'),
      '@composition': resolve(__dirname, '/src/composition'),
      '@domain': resolve(__dirname, '/src/domain'),
      '@infrastructure': resolve(__dirname, '/src/infrastructure'),
      '@shared': resolve(__dirname, '/src/shared'),
    },
  },
});