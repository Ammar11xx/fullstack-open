require('dotenv').config()
require('./utils/db')

const express = require('express')
const app = express()
const morgan = require('morgan')
const cors = require('cors')
const Person = require('./models/person')
const { errorHandler } = require('./utils/middleware')

app.use(express.json())
app.use(cors())

morgan.token('body', (request) => {
  return JSON.stringify(request.body)
})

app.use(morgan(':method :url :status :res[content-length] - :response-time ms :body'))

app.use(express.static('dist'))

app.get('/api/persons/', async (request, response) => {
  const persons = await Person.find({})
  response.json(persons)
})

app.get('/api/persons/:id', async (request, response) => {
  const person = await Person.findById(request.params.id)

  if (person) {
    response.json(person)
  } else {
    response.status(404).end()
  }
})

app.delete('/api/persons/:id', async (request, response) => {
  await Person.findByIdAndDelete(request.params.id)
  response.status(204).end()
})

app.get('/info', async (request, response) => {
  const numberOfPersons = await Person.countDocuments({})
  const requestTime = new Date()

  response.send(`
    <p>Phonebook has info for ${numberOfPersons}</p>
    <p>Request received at ${requestTime}</p>
  `)
})


app.post('/api/persons', async (request, response) => {
  const body = request.body

  if (!body.name || !body.number) {
    return response.status(400).json({
      error: 'name or number is missing'
    })
  }

  const person = new Person({
    name: body.name,
    number: body.number,
  })

  const savedPerson = await person.save()

  response.json(savedPerson)
})

app.put('/api/persons/:id', async (request, response) => {
  const body = request.body

  const updatedPerson = {
    name: body.name,
    number: body.number,
  }

  const result = await Person.findByIdAndUpdate(
    request.params.id,
    updatedPerson,
    { new: true, runValidators: true }
  )

  response.json(result)
})


app.use(errorHandler)

const port = process.env.PORT || 3001

app.listen(port, () => {
  console.log(`Server running on port ${port}`)
})