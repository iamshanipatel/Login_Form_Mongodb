const express = require('express')
const mongoose = require('mongoose')

const app = express()
const port = 5000

mongoose.connect('mongodb://127.0.0.1:27017/logindb') // 'logindb' = database name
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err))

  const schema = mongoose.Schema;
  const dataschema = new schema({
    name:String,
    email:String,
    age: Number
  })

app.get('/', (req, res) => {
  res.send('Welcome')
})

app.listen(port, () => {
  console.log(`Server is running at port ${port}`)
})
