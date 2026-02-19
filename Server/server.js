import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

const app = express()
dotenv.config();
const PORT = process.env.PORT || 5000

const corsOption = {
    origin: ["http://localhost:5173", "http://myecompage.com"]
}

app.use(cors(corsOption))

app.get('/api/user', (req, res) => {
    const user = {id: 1123, name: "TOM", phone: 1234567890}
    res.send(user)
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
})