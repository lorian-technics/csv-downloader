'use strict'

const http = require('http')
const path = require('path')
const { URL } = require('url')
const express = require('express')

const app = express()
const port = process.env.FRONTEND_PORT || 8080
const apiProxyTarget = process.env.API_PROXY_TARGET || 'http://localhost:3001'
const distPath = path.resolve(__dirname, '..', 'dist')

app.use(['/files', '/health'], proxyApi)
app.use(express.static(distPath))

app.get('*', (req, res) => {
  res.sendFile(path.join(distPath, 'index.html'))
})

app.listen(port, () => {
  console.log(`Frontend listening on port ${port}`)
})

function proxyApi (req, res) {
  const target = new URL(req.originalUrl, apiProxyTarget)

  const proxyReq = http.request(target, {
    method: req.method,
    headers: {
      ...req.headers,
      host: target.host
    }
  }, (proxyRes) => {
    res.status(proxyRes.statusCode || 500)
    Object.entries(proxyRes.headers).forEach(([key, value]) => {
      if (value !== undefined) res.setHeader(key, value)
    })
    proxyRes.pipe(res)
  })

  proxyReq.on('error', () => {
    res.status(502).json({ message: 'API proxy request failed' })
  })

  req.pipe(proxyReq)
}
