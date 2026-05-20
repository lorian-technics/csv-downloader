'use strict'

async function fetchFiles () {
  const response = await window.fetch('/files/list')
  const data = await parseResponse(response)
  return data.files || []
}

async function fetchFileData (fileName) {
  const query = fileName ? `?fileName=${window.encodeURIComponent(fileName)}` : ''
  return parseResponse(await window.fetch(`/files/data${query}`))
}

async function parseResponse (response) {
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }

  return response.json()
}

module.exports = {
  fetchFiles,
  fetchFileData
}
