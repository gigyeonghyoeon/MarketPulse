import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { fileURLToPath } from 'node:url'
import process from 'node:process'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
/** 항상 vite.config.js와 같은 폴더에서 .env를 읽습니다 (npm 실행 위치와 무관). */
const projectRoot = path.resolve(__dirname)

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, projectRoot, '')
  const newsApiKey = (
    env.NEWSAPI_KEY ||
    env.VITE_NEWSAPI_KEY ||
    process.env.NEWSAPI_KEY ||
    process.env.VITE_NEWSAPI_KEY ||
    ''
  ).trim()

  if (mode === 'development' && !newsApiKey) {
    console.warn(
      '\n[MarketPulse] NEWSAPI_KEY가 비어 있습니다. 프로젝트 루트( package.json 과 같은 폴더 )에 .env 파일을 만들고 다음을 넣은 뒤 dev 서버를 재시작하세요:\n  NEWSAPI_KEY=발급받은_키\n',
    )
  }

  return {
    plugins: [react()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    server: {
      port: 3000,
      proxy: {
        '/newsapi': {
          target: 'https://newsapi.org',
          changeOrigin: true,
          rewrite: (p) => p.replace(/^\/newsapi/, ''),
          configure: (proxy) => {
            proxy.on('proxyReq', (proxyReq) => {
              if (newsApiKey) {
                proxyReq.setHeader('X-API-Key', newsApiKey)
              }
            })
          },
        },
      },
    },
    preview: {
      port: 4173,
      proxy: {
        '/newsapi': {
          target: 'https://newsapi.org',
          changeOrigin: true,
          rewrite: (p) => p.replace(/^\/newsapi/, ''),
          configure: (proxy) => {
            proxy.on('proxyReq', (proxyReq) => {
              if (newsApiKey) {
                proxyReq.setHeader('X-API-Key', newsApiKey)
              }
            })
          },
        },
      },
    },
  }
})
