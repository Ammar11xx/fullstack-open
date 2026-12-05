import { useState, useEffect } from 'react'
import personService from './services/persons'

const Filter = (props) => {
  return (
    <div>
      filter shown with: <input
        value={props.search}
        onChange={(event) => props.setSearch(event.target.value)}
      />
    </div>
  )
}

const PersonForm = (props) => {
  return (
    <div>
      <form onSubmit={props.addPerson}>
        <div>
          name: <input
            value={props.newName}
            onChange={(event) => props.setNewName(event.target.value)}
          />
        </div>

        <div>
          number: <input
            value={props.newNumber}
            onChange={(event) => props.setNewNumber(event.target.value)}
          />
        </div>

        <div>
          <button type="submit">add</button>
        </div>
      </form>
    </div>
  )
}

const Persons = (props) => {
  return (
    <div>
      <ul>
        {props.persons.map(person => {
          return (
            <li key={person.id}>
              {person.name} - {person.number}
              <button onClick={() => props.deletePerson(person.id)}>
                delete
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [search, setSearch] = useState('')

  useEffect(() => {
    personService
      .getAll()
      .then(initialPersons => {
        setPersons(initialPersons)
      })
  }, [])

  const addPerson = (event) => {
    event.preventDefault()

    if (newName === '' || newNumber === '') {
      alert('You must fill both inputs')
      return
    }

    const personExists = persons.find(person => person.name === newName)

    if (personExists) {
      const confirmUpdate = window.confirm(
        `${newName} is already added to phonebook. Replace the old number with a new one?`
      )

      if (confirmUpdate) {
        const changedPerson = {
          ...personExists,
          number: newNumber
        }

        personService
          .update(personExists.id, changedPerson)
          .then(returnedPerson => {
            setPersons(persons.map(person =>
              person.id === personExists.id ? returnedPerson : person
            ))

            setNewName('')
            setNewNumber('')
          })
      }
    } else {
      const newObject = {
        name: newName,
        number: newNumber
      }

      personService
        .create(newObject)
        .then(returnedPerson => {
          setPersons(persons.concat(returnedPerson))
          setNewName('')
          setNewNumber('')
        })
    }
  }

  const deletePerson = (id) => {
    if (window.confirm('Delete this person?')) {
      personService
        .deletePerson(id)
        .then(() => {
          setPersons(persons.filter(person => person.id !== id))
        })
    }
  }

  const filteredPersons = persons.filter(person =>
    person.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <h2>Phonebook</h2>

      <Filter
        search={search}
        setSearch={setSearch}
      />

      <PersonForm
        addPerson={addPerson}
        newName={newName}
        setNewName={setNewName}
        newNumber={newNumber}
        setNewNumber={setNewNumber}
      />

      <h2>Numbers</h2>

      <Persons
        persons={filteredPersons}
        deletePerson={deletePerson}
      />
    </div>
  )
}

export default App