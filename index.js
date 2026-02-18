const express = require('express')
const cors = require('cors')
const app = express()
const port = 3123

app.use(cors())
app.use(express.json())

const users = [
    { id: 1, name: "Rashik", email: "rashik@gmail.com" },
    { id: 2, name: "Rayhan", email: "rayhan@gmail.com" },
    { id: 3, name: "Maliha", email: "maliha@gmail.com" },
]

app.get('/', (req, res) => {
    res.send('user management server is running')
})


app.get('/users', (req, res) => {
    res.send(users)
})

app.post('/users', (req, res) => {
    const newUser = req.body
    newUser.id = users.length + 1
    
    users.push(newUser)
    res.send(users)

})

app.listen(port, () => {
    console.log(`This server is running on port: ${port}`);
})