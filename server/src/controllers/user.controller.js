import cloudinary from './../lib/cloudinary.js'
import bcrypt from "bcryptjs"
import User from "../models/user.model.js"
import { signupVerification } from "../services/user.service.js"

export const getAllUsers = async (req, res) => {
    try {
        const { email: emailUser } = req.user

        const users = await User.find({ email: { $not: { $eq: emailUser } } }).select("-password")
        const count = await User.estimatedDocumentCount()

        console.log(users, count)
        res.status(200).json({ users, count })

    } catch (error) {
        console.log("Error en getAllUsers", error)
        res.status(500).json({ message: "Internal server error." })
    }
}

export const getOneUser = async (req, res) => {
    const { id } = req.params
    try {
        const user = await User.findById(id).select(["-password", "-updatedAt", "-__v", "-phone"])
        if (!user)
            return res.status(400).json({ message: "Usuario no encontrado" })

        res.status(200).json({ user })
    } catch (error) {
        console.log("Error en getOneUser: ", error)
        res.status(500).json({ message: "Internal server error." })
    }
}

export const createUser = async (req, res) => {
    const { name, email, password, phone, role } = req.body

    try {

        signupVerification({ name, email, password, phone, role }, res)

        const user = await User.findOne({ email })

        if (user)
            return res.status(400).json({ message: "Correo exitente." })

        const salt = await bcrypt.genSalt(10)
        const passwordEncrypted = await bcrypt.hash(password, salt)

        const newUser = new User({ name, email, password: passwordEncrypted, phone, role })

        if (!newUser)
            return res.status(400).json({ message: "Datos de usuario invalidos." })

        await newUser.save()

        res.status(201).json({
            _id: newUser._id,
            name: newUser.name,
            email: newUser.email,
            phone: newUser.phone,
            profilePicture: newUser.profilePicture
        })

    } catch (error) {
        console.log("Error en createUser", error)
        res.status(500).json({ message: "Internal server error." })
    }
}

export const deleteUser = async (req, res) => {
    const { id } = req.params

    try {
        const user = await User.findOneAndDelete(id)
        console.log(user)
        if (!user)
            return res.status(400).json({ message: "Usuario no encontrado." })

        res.status(204).json({ message: "Usuario eliminado." })
    } catch (error) {
        console.log("Error en deleteUser", error)
        res.status(500).json({ message: "Internal server error." })
    }
}

export const updateUser = async (req, res) => {
    const { id } = req.params
    const { name, email, phone, role, password } = req.body

    signupVerification({ name, email, password, phone, role }, res)
    try {

        const oldUser = await User.findById(id)

        const isNewPassword = await bcrypt.compare(password, oldUser.password)

        if (!isNewPassword) {
            console.log('Entró al condicional')
            const userUpdated = await User.findByIdAndUpdate(id,
                { name, email, phone, role },
                { new: true })

            return res.status(204).json({ message: "El usuario se actualizó correctamente.", user: userUpdated })
        }

        console.log("No entró condicional")
        const salt = await bcrypt.genSalt(10)
        const newPassword = await bcrypt.hash(password, salt)

        const userUpdated = await User.findByIdAndUpdate(id,
            { name, email, phone, role, password: newPassword },
            { new: true }
        )

        res.status(204).json({ user: userUpdated, message: "El usuario se actualizó correctamente." })

    } catch (error) {
        console.log("Error en updateUser", error)
        res.status(500).json({ message: "Internal server error" })
    }
}

// TODO: Falta prueba, front requerido
// TODO: Falta verificación si ya tiene, y eliminarlo

export const updateImg = async (req, res) => {
    const { profilePicture } = req.params
    const { _id: id } = req.user

    if (!profilePicture)
        return res.status(400).json({ message: "Url es requerida" })

    try {

        const uploadResponse = await cloudinary.uploader.upload(profilePicture)
        const updatedUser = await User.findByIdAndUpdate(id,
            { profilePicture: uploadResponse.secure_url },
            { new: true }
        )

        res.status(200).json({ message: "Imagen Actualizada exitosamente", user: updatedUser })

    } catch (error) {
        console.log("Error en updateImg", error)
        res.status(500).json({ message: "Internal server error." })
    }
}