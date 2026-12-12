import { useState, useEffect } from 'react'
import personService from './services/persons'

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [search, setSearch] = useState('')
  const [errorMessage, setErrorMessage] = useState(null)

  useEffect(() => {
    personService
      .getAll()
      .then(initialPersons => {
        setPersons(initialPersons)
      })
  }, [])

  const addPerson = (event) => {
    event.preventDefault()

    setErrorMessage(null)

    const personObject = {
      name: newName,
      number: newNumber
    }

    const existingPerson = persons.find(person => person.name === newName)

    if (existingPerson) {
      const confirmed = window.confirm(
        `${newName} is already added to phonebook, replace the old number with a new one?`
      )

      if (confirmed) {
        personService
          .updatePerson(existingPerson._id, personObject)
          .then(returnedPerson => {
            setPersons(persons.map(person =>
              person._id === existingPerson._id ? returnedPerson : person
            ))

            setNewName('')
            setNewNumber('')
          })
          .catch(error => {
            setErrorMessage(error.response.data.error)
          })
      }
    } else {
      personService
        .create(personObject)
        .then(returnedPerson => {
          setPersons(persons.concat(returnedPerson))
          setNewName('')
          setNewNumber('')
        })
        .catch(error => {
          setErrorMessage(error.response.data.error)
        })
    }
  }

  const deletePerson = (id) => {
    personService
      .deletePerson(id)
      .then(() => {
        setPersons(persons.filter(person => person._id !== id))
      })
  }

  const handleNameChange = (event) => {
    setNewName(event.target.value)
  }

  const handleNumberChange = (event) => {
    setNewNumber(event.target.value)
  }

  const handleSearchChange = (event) => {
    setSearch(event.target.value)
  }

  const personsToShow = persons.filter(person =>
    person.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <h2>Phonebook</h2>

      {errorMessage && (
        <div style={{
          color: 'red',
          background: '#eeeeee',
          border: '1px solid red',
          padding: 10,
          marginBottom: 10
        }}>
          {errorMessage}
        </div>
      )}

      <div>
        Filter shown with:
        <input value={search} onChange={handleSearchChange} />
      </div>

      <h2>Add a new</h2>

      <form onSubmit={addPerson}>
        <div>
          name: <input value={newName} onChange={handleNameChange} />
        </div>

        <div>
          number: <input value={newNumber} onChange={handleNumberChange} />
        </div>

        <button type="submit">add</button>
      </form>

      <h2>Numbers</h2>

      {personsToShow.map(person =>
        <div key={person._id}>
          {person.name} {person.number}
          <button onClick={() => deletePerson(person._id)}>
            delete
          </button>
        </div>
      )}
    </div>
  )
}

export default App