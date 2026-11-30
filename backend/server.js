const express = require("express")
const cors = require("cors")
const dotenv = require("dotenv")
const connectDB = require("./config/db")
const customerRoutes = require("./routes/customerRoutes")

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())

app.get("/api/get", (req, res) => {
    res.status(200).json({
        message: "ok success"
    })
})

app.use("/api/customers", customerRoutes)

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
