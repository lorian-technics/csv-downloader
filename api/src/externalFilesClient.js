'use strict'

const { externalApi } = require('./config')
const { requestJson, requestText } = require('./httpClient')

function createExternalFilesClient (options) {
  const settings = options || externalApi
  const headers = {
    authorization: settings.token
  }

  function listFiles () {
    return requestJson(`${settings.baseUrl}/v1/secret/files`, headers).then((data) => {
      return Array.isArray(data && data.files) ? data.files : []
    })
  }

  function downloadFile (fileName) {
    return requestText(`${settings.baseUrl}/v1/secret/file/${encodeURIComponent(fileName)}`, headers)
  }

  return {
    listFiles,
    downloadFile
  }
}

module.exports = {
  createExternalFilesClient
}
