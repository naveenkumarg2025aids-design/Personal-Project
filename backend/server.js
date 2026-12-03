const express = require("express")
const cors = require("cors")
const dotenv = require("dotenv")
const connectDB = require("./config/db")
const authRoutes = require("./routes/authRoutes")
const userRoutes = require("./routes/userRoutes")
const errormiddleware = require("./middleware/errorhandlingmiddleware")

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())

app.use("/api/auth", authRoutes)
app.use("/api/users", userRoutes)
app.use(errormiddleware)

const startServer = async () => {
    try {
        await connectDB()
        app.listen(5001, () => {
            console.log("Server is running on port 5001")
        })
    } catch (error) {
        console.error("Server could not start:", error.message)
        process.exit(1)
    }
}

startServer()
