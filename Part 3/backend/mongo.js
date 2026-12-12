require('dotenv').config()

const dns = require('node:dns')
const mongoose = require('mongoose')

dns.setServers(['8.8.8.8', '8.8.4.4'])

const url = process.env.MONGODB_URI

mongoose.set('strictQuery', false)

const personSchema = new mongoose.Schema({
  name: String,
  number: String,
})

const Person = mongoose.model('Person', personSchema)

const main = async () => {
  await mongoose.connect(url)


  const persons = await Person.find({})

  if (process.argv.length === 2) {
    console.log('phonebook:')

    persons.forEach(person => {
      console.log(`${person.name} ${person.number}`)
    })
  }

  if (process.argv.length === 4) {
    const person = new Person({
      name: process.argv[2],
      number: process.argv[3],
    })

    await person.save()

    console.log(`added ${person.name} number ${person.number} to phonebook`)
  }

  await mongoose.connection.close()
}

main()
