require('dotenv').config()

const dns = require('node:dns')
dns.setServers(['1.1.1.1', '1.0.0.1'])

const mongoose = require('mongoose')

const mongoUrl = process.env.NODE_ENV === 'test'
  ? process.env.MONGODB_URI_TEST
  : process.env.MONGODB_URI

const connectDB = async () => {
  await mongoose.connect(mongoUrl, { family: 4 })
  console.log('Connected to MongoDB')
}

module.exports = { mongoose, connectDB }