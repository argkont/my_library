import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';
import { resolve } from 'path';

export default defineConfig({
  build: {
    lib: {
      entry: {
        index: resolve(__dirname, 'src/index.ts'),
        'api/index': resolve(__dirname, 'src/api/index.ts'),
        'converters/index': resolve(__dirname, 'src/converters/index.ts'),
        'validators/index': resolve(__dirname, 'src/validators/index.ts'),
        'formatters/index': resolve(__dirname, 'src/formatters/index.ts'),
        'hooks/index': resolve(__dirname, 'src/hooks/index.ts'),
        'utils/index': resolve(__dirname, 'src/utils/index.ts'),
      },
      formats: ['es', 'cjs'],
      fileName: (format, entryName) => `${entryName}.${format === 'es' ? 'mjs' : 'js'}`,
    },
    rollupOptions: {
      external: ['react', 'react-dom'],
    },
    sourcemap: true,
    minify: false,
  },
  plugins: [
    dts({
      include: ['src/**/*'],
      exclude: ['**/*.test.ts'],
    }),
  ],
});
