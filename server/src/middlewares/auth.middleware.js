import jwt from "jsonwebtoken"
import User from "../models/user.model.js"


export const ProtectedRoute = async (req, res, next) => {
    try {
        const token = req.cookies.jwt

        if (!token)
            return res.status(401).json({ message: "No autorizado" })

        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        const user = await User.findById(decoded.user._id).select("-password")

        console.log(decoded)
        console.log(user)

        if (!user) {
            res.cookie("jwt", "", { maxAge: 0 })
            return res.status(404).json({ message: "No autorizado." })
        }

        req.user = user

        next()
    } catch (error) {
        console.log("Error en Protected Route: ", error)
        res.status(500).json({ message: "Internal Server Error" })
    }
}

export const OnlyAdmins = (req, res, next) => {
    const user = req.user

    if (user.role !== "admin")
        return res.status(401).json({ message: "No autorizado porque no es admin" })

    next()
}