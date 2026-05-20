'use strict'

const express = require('express')
const cors = require('cors')
const { createFileService } = require('./fileService')

function createApp (options) {
  const app = express()
  const fileService = options && options.fileService ? options.fileService : createFileService()

  app.use(cors())
  app.use(express.json())

  app.get('/health', (req, res) => {
    res.json({ status: 'ok' })
  })

  app.get('/files/list', async (req, res, next) => {
    try {
      const files = await fileService.listFiles()
      res.type('application/json').json({ files })
    } catch (error) {
      next(error)
    }
  })

  app.get('/files/data', async (req, res, next) => {
    try {
      const data = await fileService.getFilesData(req.query.fileName)
      res.type('application/json').json(data)
    } catch (error) {
      next(error)
    }
  })

  app.use((error, req, res, next) => {
    res.status(error.statusCode || 500).type('application/json').json({
      message: error.message || 'Unexpected error'
    })
  })

  return app
}

module.exports = {
  createApp
}
