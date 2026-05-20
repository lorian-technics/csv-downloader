'use strict'

const EXPECTED_HEADERS = ['file', 'text', 'number', 'hex']
const HEX_32 = /^[a-fA-F0-9]{32}$/

function formatCsvFile (fileName, content) {
  if (!content || !content.trim()) {
    return {
      file: fileName,
      lines: []
    }
  }

  const rows = content.split(/\r?\n/).filter(Boolean)
  const header = parseCsvLine(rows.shift() || '')

  if (!hasExpectedHeaders(header)) {
    return {
      file: fileName,
      lines: []
    }
  }

  const lines = rows
    .map(parseCsvLine)
    .map((row) => toLine(fileName, row))
    .filter(Boolean)

  return {
    file: fileName,
    lines
  }
}

function parseCsvLine (line) {
  const values = []
  let value = ''
  let quoted = false

  for (let index = 0; index < line.length; index += 1) {
    const char = line[index]
    const nextChar = line[index + 1]

    if (char === '"' && quoted && nextChar === '"') {
      value += '"'
      index += 1
      continue
    }

    if (char === '"') {
      quoted = !quoted
      continue
    }

    if (char === ',' && !quoted) {
      values.push(value)
      value = ''
      continue
    }

    value += char
  }

  values.push(value)
  return quoted ? [] : values
}

function hasExpectedHeaders (headers) {
  return headers.length === EXPECTED_HEADERS.length &&
    headers.every((header, index) => header.trim() === EXPECTED_HEADERS[index])
}

function toLine (fileName, row) {
  if (row.length !== 4) return null

  const number = Number(row[2])
  const hex = row[3]

  if (row[0] !== fileName) return null
  if (!Number.isFinite(number) || !HEX_32.test(hex)) return null

  return {
    text: row[1],
    number,
    hex
  }
}

module.exports = {
  formatCsvFile,
  parseCsvLine
}
