'use strict'

module.exports = {
  port: process.env.PORT || 3001,
  externalApi: {
    baseUrl: 'https://echo-serv.tbxnet.com',
    token: 'Bearer aSuperSecretKey'
  }
}
