import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
  ],
  server: {
    proxy: {
      // Proxy ShopeePay API requests to handle CORS
      // [*inferred URL - actual sandbox URL may differ*]
      '/api/shopeepay': {
        target: 'https://api.uat.wallet.airpay.vn',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/shopeepay/, ''),
        secure: false,
      },
    },
  },
})
