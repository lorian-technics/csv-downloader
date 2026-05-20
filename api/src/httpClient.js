'use strict'

const https = require('https')

function requestJson (url, headers) {
  return request(url, headers).then((body) => {
    if (!body) return null
    return JSON.parse(body)
  })
}

function requestText (url, headers) {
  return request(url, headers)
}

function request (url, headers) {
  return new Promise((resolve, reject) => {
    const req = https.get(url, { headers }, (res) => {
      let body = ''

      res.setEncoding('utf8')
      res.on('data', (chunk) => {
        body += chunk
      })

      res.on('end', () => {
        if (res.statusCode < 200 || res.statusCode >= 300) {
          const error = new Error(`Request failed with status ${res.statusCode}`)
          error.statusCode = res.statusCode
          reject(error)
          return
        }

        resolve(body)
      })
    })

    req.on('error', reject)
    req.setTimeout(10000, () => {
      req.destroy(new Error('Request timed out'))
    })
  })
}

module.exports = {
  requestJson,
  requestText
}
