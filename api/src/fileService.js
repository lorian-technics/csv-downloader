'use strict'

const { createExternalFilesClient } = require('./externalFilesClient')
const { formatCsvFile } = require('./csvFormatter')

function createFileService (client) {
  const filesClient = client || createExternalFilesClient()

  async function listFiles () {
    return filesClient.listFiles()
  }

  async function getFilesData (fileName) {
    const files = fileName ? [fileName] : await listFiles()
    const results = await Promise.all(files.map(downloadAndFormat))

    return results.filter(Boolean)
  }

  async function downloadAndFormat (fileName) {
    try {
      const content = await filesClient.downloadFile(fileName)
      return formatCsvFile(fileName, content)
    } catch (error) {
      return null
    }
  }

  return {
    listFiles,
    getFilesData
  }
}

module.exports = {
  createFileService
}
