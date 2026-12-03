const jwt = require("jsonwebtoken")
const Customer = require("../models/customer")

const authmiddleware = async (req, res, next) => {
    const authorization = req.headers.authorization
    const [scheme, token, ...extraParts] = authorization ? authorization.split(" ") : []

    if (!scheme || scheme.toLowerCase() !== "bearer" || !token || extraParts.length > 0) {
        return res.status(401).json({
            success: false,
            message: "Authentication token is required"
        })
    }

    if (!process.env.JWT_SECRET) {
        return res.status(500).json({
            success: false,
            message: "Authentication is not configured"
        })
    }

    let decoded
    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET)
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token"
        })
    }

    if (!decoded || typeof decoded !== "object" || !decoded.sub) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token"
        })
    }

    try {
        const customer = await Customer.findById(decoded.sub).select("-password")
        if (!customer) {
            return res.status(401).json({
                success: false,
                message: "Invalid or expired token"
            })
        }

        req.user = customer
        next()
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Authentication failed"
        })
    }
}

module.exports = authmiddleware
