'use strict'

require('bootstrap/dist/css/bootstrap.min.css')
require('./styles.css')

const React = require('react')
const { createRoot } = require('react-dom/client')
const App = require('./App')

const root = createRoot(document.getElementById('root'))
root.render(React.createElement(App))
