const express = require('express')
const app = express()
const morgan = require('morgan')
const cors = require('cors')
app.use(express.json())
app.use(cors())
app.use(morgan(':method :url :status :res[content-length] - :response-time ms :body'))

morgan.token('body', (request) => {
    return JSON.stringify(request.body)
})

let persons = [
  {
    id: "1",
    name: "Arto Hellas",
    number: "040-123456"
  },
  {
    id: "2",
    name: "Ada Lovelace",
    number: "39-44-5323523"
  },
  {
    id: "3",
    name: "Dan Abramov",
    number: "12-43-234345"
  },
  {
    id: "4",
    name: "Mary Poppendieck",
    number: "39-23-6423122"
  }
]

app.get('/api/persons/', (request, response) => {
    response.json(persons)
})

app.get('/api/persons/:id' , (request, response) => {
    const id = request.params.id
    const person = persons.find(person => person.id === id)
    if (person) {
        response.json(person)
    } else {
        response.status(404).end()
    }
})

app.delete('/api/persons/:id', (request, response) => {
    const id = request.params.id
    persons = persons.filter(person => person.id !== id)
    response.status(204).end()
})

app.get('/info', (request, response) => {
    const numberOfPersons = persons.length
    const requestTime = new Date()
    response.send(`
        <p>Phonebook has info for ${numberOfPersons}</p>
        <p>Request received at ${requestTime}</p>`)
})

app.post('/api/persons', (request, response) => {
    const person = request.body
    if (!person.name || !person.number)  {
        return response.status(400).json({
            error: 'name or number is missing'})
    } const existingPerson = persons.find(person => person.name === request.body.name)
    if (existingPerson) {
        return response.status(400).json({
            error: 'name must be unique'
        })
    }
    person.id = String(Math.floor(Math.random() * 1000000))
    persons = persons.concat(person)
    response.json(person)
})
const PORT = process.env.PORT || 3001
const port = 3001
app.listen(port, () => {
    console.log(`Server running on port ${port}`)
})