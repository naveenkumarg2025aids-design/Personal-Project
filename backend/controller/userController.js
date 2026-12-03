const Customer = require("../models/customer")

const getCustomers = async (req, res) => {
    try {
        const customers = await Customer.find().select("-password")
        res.status(200).json({
            success: true,
            message: "Customers fetched successfully",
            data: customers
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

const getCustomerById = async (req, res) => {
    try {
        const customer = await Customer.findById(req.user.id).select("-password")
        res.status(200).json({
            success: true,
            message: "Customer fetched successfully",
            data: customer
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

module.exports = { getCustomers, getCustomerById }
