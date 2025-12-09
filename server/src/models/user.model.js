import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'El nombre es obligatorio.'] // mensaje si no se proporciona
        },
        email: {
            type: String,
            required: true, 
            unique: [true, 'El email es obligatorio']
        },
        password: {
            type: String,
            required: [true, 'Debe de haber contraseña'] // Obligatorio
        },

        phone: {
            type: Number, 
            required: true, 
            validate: { 
                validator: Number.isInteger, // Debe ser un número entero
                message: 'El telefono debe de ser un número entero' // Mensaje si falla la validación
            }
        },

        role: {
            type: String, 
            enum: { 
                values: ['admin', 'client'], // Valores que pidieron
                message: '{VALUE} no es un estado válido' // Mensaje si no es válido
            },
            default: 'client' // Valor por defecto
        },

        profilePicture : {
            type: String, // (URL o ruta) -> Cloudinary
            default: ''
        }
    },
    { timestamps: true } // "createdAt" y "updatedAt"
);

//Creo el modelo acorde al schema
const User = mongoose.model("User", userSchema);

export default User;