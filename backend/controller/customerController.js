const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const Customer = require("../models/customer")

const registerCustomer = async (req, res) => {
    try {
        const {
            name,
            email,
            phone,
            dateOfBirth,
            licenseNumber,
            password,
            confirmPassword
        } = req.body

        if (!name || !email || !phone || !dateOfBirth || !licenseNumber || !password || !confirmPassword) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            })
        }

        if (password !== confirmPassword) {
            return res.status(400).json({
                success: false,
                message: "Passwords do not match"
            })
        }

        const normalizedEmail = email.trim().toLowerCase()

        const existingCustomer = await Customer.findOne({ email: normalizedEmail })
        if (existingCustomer) {
            return res.status(409).json({
                success: false,
                message: "A customer with this email already exists"
            })
        }
        const hashedPassword = await bcrypt.hash(password, 10)

        const customer = new Customer({
            name,
            email: normalizedEmail,
            phone,
            dateOfBirth,
            licenseNumber,
            password: hashedPassword
        })

        await customer.save()

        res.status(201).json({
            success: true,
            message: "Registration successful",
            customer: {
                id: customer._id,
                name: customer.name,
                email: customer.email,
                phone: customer.phone,
                dateOfBirth: customer.dateOfBirth,
                licenseNumber: customer.licenseNumber
            }
        })
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "A customer with this email already exists"
            })
        }

        res.status(500).json({
            success: false,
            message: "Registration failed"
        })
    }
}

const loginCustomer = async (req, res) => {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            })
        }

        const normalizedEmail = email.trim().toLowerCase()
        const customer = await Customer.findOne({ email: normalizedEmail })
        if (!customer) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            })
        }

        const passwordMatches = await bcrypt.compare(password, customer.password)
        if (!passwordMatches) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            })
        }

        const token = jwt.sign({}, process.env.JWT_SECRET, {
            subject: customer._id.toString(),
            expiresIn: process.env.JWT_EXPIRES
        })

        res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            customer: {
                id: customer._id,
                name: customer.name,
                email: customer.email,
                phone: customer.phone,
                dateOfBirth: customer.dateOfBirth,
                licenseNumber: customer.licenseNumber
            }
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Login failed"
        })
    }
}

const getCustomers = async (req, res) => {
    try {
        const customers = await Customer.find().select("-password")

        res.status(200).json({
            success: true,
            message: "Customers fetched successfully",
            customers
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Could not fetch customers"
        })
    }
}

module.exports = { registerCustomer, loginCustomer, getCustomers }
