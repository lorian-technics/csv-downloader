'use strict'

const request = require('supertest')
const { expect } = require('chai')
const { createApp } = require('../src/app')

describe('app routes', () => {
  it('returns available files', async () => {
    const app = createApp({
      fileService: {
        listFiles: () => Promise.resolve(['one.csv']),
        getFilesData: () => Promise.resolve([])
      }
    })

    const response = await request(app).get('/files/list').expect(200)

    expect(response.headers['content-type']).to.match(/application\/json/)
    expect(response.body).to.deep.equal({ files: ['one.csv'] })
  })

  it('returns normalized file data', async () => {
    const app = createApp({
      fileService: {
        listFiles: () => Promise.resolve([]),
        getFilesData: (fileName) => Promise.resolve([
          {
            file: fileName,
            lines: [
              {
                text: 'Alpha',
                number: 1,
                hex: '70ad29aacf0b690b0467fe2b2767f765'
              }
            ]
          }
        ])
      }
    })

    const response = await request(app).get('/files/data?fileName=one.csv').expect(200)

    expect(response.body).to.deep.equal([
      {
        file: 'one.csv',
        lines: [
          {
            text: 'Alpha',
            number: 1,
            hex: '70ad29aacf0b690b0467fe2b2767f765'
          }
        ]
      }
    ])
  })
})
