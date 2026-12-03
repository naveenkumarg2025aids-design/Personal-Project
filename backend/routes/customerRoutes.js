const express = require("express")
const router = express.Router()
const authmiddleware = require("../middleware/authmiddleware")
const authorizedrole = require("../middleware/rolemiddleware")

const {
    registerCustomer,
    loginCustomer,
    getCustomers
} = require("../controller/customerController")

router.post("/register", registerCustomer)
router.post("/login", loginCustomer)
router.get("/", authmiddleware, authorizedrole("admin"), getCustomers)

module.exports = router
