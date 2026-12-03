const express = require("express")
const router = express.Router()
const { getCustomers, getCustomerById } = require("../controller/userController")
const authmiddleware = require("../middleware/authmiddleware")
const authorizedrole = require("../middleware/rolemiddleware")

router.get("/getCustomers",
    authmiddleware,
    authorizedrole("admin"),
    getCustomers
)
router.get("/getCustomerById", authmiddleware, getCustomerById)

module.exports = router
