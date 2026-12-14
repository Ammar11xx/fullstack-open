const app = require('./app')
const { connectDB } = require('./utils/mongo')

const PORT = process.env.PORT || 3003

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`)
    })
  })
  .catch(error => {
    console.error('Error connecting to MongoDB:', error.message)
  })