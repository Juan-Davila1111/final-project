import jwt from 'jsonwebtoken'

/*
    httOnly: true -> no es accesible via JS
    sameSite: "strict" -> Sólo se envía por navegación interna
    secure: true -> Se envía https en producción
*/

export const generateToken = (user, res) => {
    const token = jwt.sign({ user }, process.env.JWT_SECRET, {
        expiresIn: "7d"
    })

    res.cookie("jwt", token, {
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true,
        sameSite: "strict",
        secure: process.env.NODE_ENV !== "development"
    })

    return token
}