import { defineConfig } from 'vite'
import uni from '@dcloudio/vite-plugin-uni'
import { resolve } from 'path'

export default defineConfig({
  plugins: [
    uni({
      vueOptions: {

      }
    })
  ],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src')
    }
  },
  build: {
    chunkSizeWarningLimit: 1500,
    minify: 'terser',
    terserOptions: {
      compress: {
        // drop_console: true,
        // drop_debugger: true,
        // pure_funcs: ['console.debug']
      }
    },
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('@dcloudio/uni-ui')) {
            return 'ui-libs';
          }
          if (id.includes('echarts')) {
            return 'chart-libs';
          }

          if (id.includes('node_modules')) {
            if (id.includes('pinia')) {
              return 'vendor-state';
            }
            if (id.includes('vue')) {
              return 'vendor-vue';
            }
            // 更细粒度的拆分
            const matchedModule = id.toString().split('node_modules/')[1].split('/')[0];
            if (['@vue', '@dcloudio'].some(prefix => matchedModule.startsWith(prefix))) {
              return `vendor-${matchedModule.replace('@', '')}`;
            }
            return 'vendor-others';
          }
        },
        chunkFileNames: 'static/js/[name]-[hash].js',
        entryFileNames: 'static/js/[name]-[hash].js',
        assetFileNames: 'static/[ext]/[name]-[hash].[ext]'
      }
    },
  }
})