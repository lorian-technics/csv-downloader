'use strict'

const React = require('react')
const { useEffect, useMemo, useState } = React
const {
  Alert,
  Badge,
  Button,
  Container,
  Form,
  Navbar,
  Spinner,
  Table
} = require('react-bootstrap')
const { fetchFiles, fetchFileData } = require('./api')

function h (type, props, children) {
  const args = [type, props || {}]

  if (Array.isArray(children)) {
    return React.createElement.apply(React, args.concat(children))
  }

  if (children !== undefined) args.push(children)

  return React.createElement.apply(React, args)
}

function App () {
  const [files, setFiles] = useState([])
  const [selectedFile, setSelectedFile] = useState('')
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    loadFiles()
    loadData('')
  }, [])

  const totalRows = useMemo(() => {
    return data.reduce((total, file) => total + file.lines.length, 0)
  }, [data])

  function loadFiles () {
    fetchFiles()
      .then(setFiles)
      .catch((error) => setError(error.message))
  }

  function loadData (fileName) {
    setLoading(true)
    setError('')

    fetchFileData(fileName)
      .then(setData)
      .catch((error) => setError(error.message))
      .finally(() => setLoading(false))
  }

  function handleFilterChange (event) {
    const fileName = event.target.value
    setSelectedFile(fileName)
    loadData(fileName)
  }

  return h(React.Fragment, null, [
    h(Navbar, { bg: 'dark', variant: 'dark', className: 'app-navbar', key: 'navbar' }, [
      h(Container, { key: 'navbar-container' }, [
        h(Navbar.Brand, { key: 'brand' }, 'File Data Viewer')
      ])
    ]),
    h(Container, { className: 'py-4', key: 'content' }, [
      h('section', { className: 'toolbar', key: 'toolbar' }, [
        h('div', { className: 'summary', key: 'summary' }, [
          h('h1', { key: 'title' }, 'Files'),
          h('div', { className: 'summary-badges', key: 'badges' }, [
            h(Badge, { bg: 'secondary', key: 'file-count' }, `${data.length} files`),
            h(Badge, { bg: 'info', key: 'row-count' }, `${totalRows} rows`)
          ])
        ]),
        h('div', { className: 'filters', key: 'filters' }, [
          h(Form.Select, {
            'aria-label': 'Filter by file',
            value: selectedFile,
            onChange: handleFilterChange,
            disabled: loading,
            key: 'select'
          }, [
            h('option', { value: '', key: 'all' }, 'All files'),
            files.map((fileName) => h('option', { value: fileName, key: fileName }, fileName))
          ]),
          h(Button, {
            variant: 'outline-secondary',
            onClick: () => loadData(selectedFile),
            disabled: loading,
            key: 'refresh'
          }, loading ? 'Loading' : 'Refresh')
        ])
      ]),
      error
        ? h(Alert, { variant: 'danger', key: 'error' }, error)
        : null,
      loading
        ? h('div', { className: 'loading-state', key: 'loading' }, [
          h(Spinner, { animation: 'border', role: 'status', key: 'spinner' }),
          h('span', { key: 'text' }, 'Loading data')
        ])
        : h(FileTables, { data, key: 'tables' })
    ])
  ])
}

function FileTables ({ data }) {
  if (!data.length) {
    return h('div', { className: 'empty-state' }, 'No rows to display')
  }

  return h('div', { className: 'tables' }, data.map((file) => {
    return h('section', { className: 'file-section', key: file.file }, [
      h('div', { className: 'file-heading', key: 'heading' }, [
        h('h2', { key: 'name' }, file.file),
        h(Badge, { bg: 'light', text: 'dark', key: 'count' }, `${file.lines.length} rows`)
      ]),
      h(Table, { striped: true, bordered: true, hover: true, responsive: true, key: 'table' }, [
        h('thead', { key: 'thead' }, h('tr', null, [
          h('th', { key: 'text' }, 'Text'),
          h('th', { key: 'number' }, 'Number'),
          h('th', { key: 'hex' }, 'Hex')
        ])),
        h('tbody', { key: 'tbody' }, file.lines.map((line, index) => {
          return h('tr', { key: `${file.file}-${index}` }, [
            h('td', { key: 'text' }, line.text),
            h('td', { key: 'number', className: 'number-cell' }, String(line.number)),
            h('td', { key: 'hex', className: 'hex-cell' }, line.hex)
          ])
        }))
      ])
    ])
  }))
}

module.exports = App
