import express from "express";
import "dotenv/config"

const app = express()
const PORT = process.env.PORT ?? 3002

app.use(express.json())

app.listen(PORT, () => {
    console.log(`Worker-2 is running on ${PORT}`)
})
