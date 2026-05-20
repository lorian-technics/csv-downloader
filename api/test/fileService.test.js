'use strict'

const { expect } = require('chai')
const { createFileService } = require('../src/fileService')

describe('fileService', () => {
  it('lists files using the external client', async () => {
    const service = createFileService({
      listFiles: () => Promise.resolve(['one.csv', 'two.csv']),
      downloadFile: () => Promise.resolve('')
    })

    expect(await service.listFiles()).to.deep.equal(['one.csv', 'two.csv'])
  })

  it('formats all downloadable files and skips download errors', async () => {
    const service = createFileService({
      listFiles: () => Promise.resolve(['one.csv', 'broken.csv']),
      downloadFile: (fileName) => {
        if (fileName === 'broken.csv') return Promise.reject(new Error('missing'))

        return Promise.resolve([
          'file,text,number,hex',
          'one.csv,Alpha,1,70ad29aacf0b690b0467fe2b2767f765'
        ].join('\n'))
      }
    })

    expect(await service.getFilesData()).to.deep.equal([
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

  it('uses a fileName filter when it is provided', async () => {
    const requestedFiles = []
    const service = createFileService({
      listFiles: () => Promise.resolve(['one.csv', 'two.csv']),
      downloadFile: (fileName) => {
        requestedFiles.push(fileName)
        return Promise.resolve([
          'file,text,number,hex',
          `${fileName},Alpha,1,70ad29aacf0b690b0467fe2b2767f765`
        ].join('\n'))
      }
    })

    await service.getFilesData('two.csv')

    expect(requestedFiles).to.deep.equal(['two.csv'])
  })
})
