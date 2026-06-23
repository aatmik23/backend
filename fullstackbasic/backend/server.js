import express from "express"

const app = express()
const port = 3000

const jokes = [
    { id: 1, title: "Knock Knock", content: "Who's there? Boo. Boo who? Don't cry, it's just a joke." },
    { id: 2, title: "Programmer Joke", content: "Why do programmers prefer dark mode? Because light attracts bugs." },
    { id: 3, title: "Math Joke", content: "Why was the equal sign so humble? Because it knew it wasn't less than or greater than anyone else." }
]

app.get('/', (req, res) => {
    res.send('server is ready')
})

app.get('/jokes', (req, res) => {
    res.json(jokes)
})

app.listen(port, () => {
    console.log(`Server listening on port ${port}`)
})

