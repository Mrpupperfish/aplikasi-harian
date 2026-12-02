import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import type { IncomingMessage, ServerResponse } from 'node:http'

// Serves /api/* from server/handler.js during `npm run dev` / `npm run preview`,
// the same handler Vercel runs as api/index.js in production.
const harianApi = (): Plugin => {
  const handle = async (req: IncomingMessage, res: ServerResponse, next: () => void) => {
    if (!req.url?.startsWith('/api')) return next()
    try {
      const { handleApiRequest } = await import('./server/handler.js')
      const chunks: Buffer[] = []
      for await (const chunk of req) chunks.push(chunk as Buffer)
      const body = chunks.length ? Buffer.concat(chunks) : undefined
      const request = new Request(`http://${req.headers.host}${req.url}`, {
        method: req.method,
        headers: req.headers as Record<string, string>,
        body: req.method === 'GET' || req.method === 'HEAD' ? undefined : body
      })
      const response = await handleApiRequest(request)
      res.statusCode = response.status
      response.headers.forEach((value, key) => res.setHeader(key, value))
      res.end(Buffer.from(await response.arrayBuffer()))
    } catch (error) {
      console.error('[api]', error)
      res.statusCode = 500
      res.setHeader('content-type', 'application/json')
      res.end(JSON.stringify({ error: 'API lokal gagal dijalankan.' }))
    }
  }
  return {
    name: 'harian-api',
    configureServer(server) {
      server.middlewares.use(handle)
    },
    configurePreviewServer(server) {
      server.middlewares.use(handle)
    }
  }
}

export default defineConfig(({ mode }) => {
  // Make DATABASE_URL from .env.local (written by `neon deploy`) visible to the API.
  Object.assign(process.env, loadEnv(mode, process.cwd(), ''))
  return {
    plugins: [react(), tailwindcss(), harianApi()],
    resolve: {
      dedupe: ['react', 'react-dom'],
    },
  }
})
