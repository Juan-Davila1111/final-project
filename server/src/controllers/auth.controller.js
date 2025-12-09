import User from "../models/user.model.js"
import bcrypt from "bcryptjs"
import { generateToken } from "../utils/generateToken.util.js"
import { signupVerification } from "../services/user.service.js"

/*
    Conceptos: 
        Salt -> genera un valor aleatorio y el numero de vueltas repite lo generado
        Así que aunque el usuario tenga la misma contraseña, los hashes van a ser diferentes
        Cuando hago el hash, se combina la salt con la contraseña
*/

export const signup = async (req, res) => {
    const { name, email, password, phone } = req.body
    try {

        signupVerification({ name, email, password, phone }, res)

        const user = await User.findOne({ email })

        if (user)
            return res.status(400).json({ message: "Email existente" })

        const salt = await bcrypt.genSalt(10)
        const passwordEncrypted = await bcrypt.hash(password, salt)

        const newUser = new User({ name, email, password: passwordEncrypted, phone })

        if (!newUser)
            return res.status(400).json({ message: "Datos de usuario inválidos." })

        await newUser.save()

        res.status(201).json({
            _id: newUser._id,
            name: newUser.name,
            email: newUser.email,
            phone: newUser.phone,
            profilePicture: newUser.profilePicture
        })
    } catch (error) {
        console.log("Error en signup", error.message)
        res.status(500).json({ message: "Internal Server Error" })
    }
}

export const login = async (req, res) => {
    const { email, password } = req.body
    try {
        const user = await User.findOne({ email })
        if (!user)
            return res.status(400).json({ message: "Credenciales inválidas" })

        const isPasswordCorrect = await bcrypt.compare(password, user.password)

        if (!isPasswordCorrect)
            return res.status(400).json({ message: "Credenciales inválidas" })

        generateToken(user, res)

        res.status(200).json({
            _id: user.id,
            email: user.email,
            phone: user.phone,
            profilePicture: user.profilePicture,
            name: user.name
        })
    } catch (error) {
        console.log("Error en login", error.message)
        res.status(500).json({ message: "Internal Server Error" })
    }
}

export const logout = (req, res) => {
    try {
        res.cookie("jwt", "", { maxAge: 0 })
        res.status(200).json({ message: "Cerrar sesion exitosa" })
    } catch (error) {
        console.log("Error en logout: ", error)
        res.status(500).json({ message: "Internal Server Error" })
    }
}
