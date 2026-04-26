import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';
import { dirname, resolve } from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default defineConfig({
  test: {
    include: ['tests/**/*.spec.ts', 'sr/**/*.spec.ts'],
    environment: 'node',
    globals: true,
  },
  resolve: {
    alias: {
      '@': '/src',
      'domain': resolve(__dirname, '/src/domain'),
      'application': resolve(__dirname, '/src/application'),
      'infrastructure': resolve(__dirname, '/src/infrastructure'),
      'shared': resolve(__dirname, '/src/shared'),
    },
  },
});