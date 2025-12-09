import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  build: {
    lib: {
      entry: path.resolve(__dirname, 'src/index.js'),
      name: 'BigBossCartUIKit', // Tên biến global mới
      // Tên file output mới (khớp với package.json)
      fileName: (format) => `big-boss-cart.${format}.js`,
    },
    rollupOptions: {
      external: ['react', 'react-dom'],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
        },
        // Đổi tên file CSS output cho đẹp
        assetFileNames: (assetInfo) => {
          if (assetInfo.name === 'style.css') return 'big-boss-cart.css';
          return assetInfo.name;
        },
      },
    },
    emptyOutDir: true,
  },
});