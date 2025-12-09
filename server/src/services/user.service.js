export const signupVerification = ({ name, email, password, phone, role = undefined }, res) => {

    const namePattern = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ]+$/
    if (!namePattern.test(name))
        return res.status(400).json({ message: "El nombre debe ser sólo letras" })

    if (!email.includes('@'))
        return res.status(400).json({ message: "Correo inválido." })

    if (password.length < 6)
        return res.status(400).json({ message: "Contraseña debe de tener al menos 6 caracteres" })

    if (!Number.isInteger(phone))
        return res.status(400).json({ message: "El número debe de ser entero" })

    if(role && role !== "admin" && role !== "client")
        return res.status(400).json({ message: "El rol no existe" })
}