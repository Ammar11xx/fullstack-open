require('dotenv').config()

const dns = require('node:dns')
dns.setServers(['8.8.8.8', '8.8.4.4'])

const mongoose = require('mongoose')

const mongoUrl = process.env.MONGODB_URI

mongoose.connect(mongoUrl, { family: 4 })

module.exports = mongoose