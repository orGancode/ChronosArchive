import { defineConfig } from 'vite';
import uni from '@dcloudio/vite-plugin-uni';
import path from 'path';

export default defineConfig({
  plugins: [
    uni(),
  ],
  resolve: {
    alias: {
      // 设置路径别名，在 VS Code 中引用组件更方便
      '@': path.resolve(__dirname, 'src'), 
    },
  },
  // 针对易经库等第三方依赖的优化
  optimizeDeps: {
    include: ['lunar-javascript'],
  },
  // 打包优化
  build: {
    rollupOptions: {
      external: []
    },
    minify: 'terser',
    terserOptions: {
      compress: {
        // 生产环境移除 console，提升 App 运行性能
        drop_console: true,
      },
    },
  },
});