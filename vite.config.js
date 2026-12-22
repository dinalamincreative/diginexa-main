import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue({ template: { transformAssetUrls: false, compilerOptions: { comments: false } } })],
  define: { __VUE_OPTIONS_API__: false, __VUE_PROD_DEVTOOLS__: false, __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: false },
  css: { devSourcemap: false },
  build: {
    target: 'esnext',          // top-level await (firebase config লোড)
    sourcemap: false,          // সোর্স ম্যাপ বন্ধ
    minify: 'terser',
    cssCodeSplit: false,
    reportCompressedSize: false,
    terserOptions: { format: { comments: false } },
    rollupOptions: {
      output: { entryFileNames: 'assets/app.js', chunkFileNames: 'assets/[name].js', assetFileNames: 'assets/[name][extname]', inlineDynamicImports: true }
    }
  }
})
