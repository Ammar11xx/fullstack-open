const dns = require('node:dns')
const mongoose = require('mongoose')

dns.setServers(['1.1.1.1', '1.0.0.1'])

const url = process.env.MONGODB_URI

mongoose.set('strictQuery', false)

mongoose.connect(url)
  .then(() => {
    console.log('connected to MongoDB')
  })
  .catch(error => {
    console.log('error connection to MongoDB:', error.message)
  })

module.exports = mongoose