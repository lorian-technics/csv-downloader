'use strict'

const { expect } = require('chai')
const { formatCsvFile, parseCsvLine } = require('../src/csvFormatter')

describe('csvFormatter', () => {
  it('formats valid CSV rows', () => {
    const content = [
      'file,text,number,hex',
      'test.csv,RgTya,64075909,70ad29aacf0b690b0467fe2b2767f765',
      'test.csv,AtjW,6,d33a8ca5d36d3106219f66f939774cf5'
    ].join('\n')

    expect(formatCsvFile('test.csv', content)).to.deep.equal({
      file: 'test.csv',
      lines: [
        {
          text: 'RgTya',
          number: 64075909,
          hex: '70ad29aacf0b690b0467fe2b2767f765'
        },
        {
          text: 'AtjW',
          number: 6,
          hex: 'd33a8ca5d36d3106219f66f939774cf5'
        }
      ]
    })
  })

  it('drops malformed rows', () => {
    const content = [
      'file,text,number,hex',
      'test.csv,Valid,10,70ad29aacf0b690b0467fe2b2767f765',
      'test.csv,MissingHex,10',
      'test.csv,BadNumber,abc,70ad29aacf0b690b0467fe2b2767f765',
      'test.csv,BadHex,10,not-a-hex'
    ].join('\n')

    expect(formatCsvFile('test.csv', content).lines).to.deep.equal([
      {
        text: 'Valid',
        number: 10,
        hex: '70ad29aacf0b690b0467fe2b2767f765'
      }
    ])
  })

  it('supports quoted CSV values', () => {
    expect(parseCsvLine('file.csv,"hello, ""world""",12,70ad29aacf0b690b0467fe2b2767f765')).to.deep.equal([
      'file.csv',
      'hello, "world"',
      '12',
      '70ad29aacf0b690b0467fe2b2767f765'
    ])
  })
})
