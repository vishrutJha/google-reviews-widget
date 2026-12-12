import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    lib: {
      entry: 'src/widget.js',
      name: 'GoogleReviewsCarousel',
      fileName: (format) => `reviews-widget.${format}.js`,
      formats: ['es', 'umd']
    },
    outDir: 'dist',
    minify: 'esbuild'
  }
});
