import mongoose from "mongoose"
import bcrypt from "bcryptjs"
import { randomBytes } from "node:crypto"

const { Schema, model } = mongoose

const usuarioSchema = new Schema({
    nombre: {
        type: String,
        required: true,
        trim: true
    },
    apellido: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        unique: true
    },
    direccion: {
        type: String,
        trim: true,
        default: ""
    },
    telefono: {
        type: String,
        trim: true,
        default: ""
    },
    password: {
        type: String,
        required: true
    },
    status: {
        type: Boolean,
        default: true
    },
    token: {
        type: String,
        default: null
    },
    tokenPurpose: {
        type: String,
        enum: ["confirmacion", "recuperacion"],
        default: null
    },
    tokenExpiresAt: {
        type: Date,
        default: null
    },
    confirmEmail: {
        type: Boolean,
        default: false
    },
    rol: {
        type: String,
        enum: ["estudiante", "administrador"],
        default: "estudiante"
    },
}, {
    timestamps: true
})

// Método para cifrar el password
usuarioSchema.methods.encryptPassword = async function (passwordUser) {
    const salt = await bcrypt.genSalt(10)
    return await bcrypt.hash(passwordUser, salt)
}

// Método para verificar si el password es el mismo de la BDD
usuarioSchema.methods.matchPassword = async function (passwordUser) {
    return await bcrypt.compare(passwordUser, this.password)
}

// Método para crear un token (no JWT) que se envía por correo
usuarioSchema.methods.createToken = function (purpose, ttlMinutes = 30) {
    const tokenGenerado = randomBytes(16).toString("hex")
    this.token = tokenGenerado
    this.tokenPurpose = purpose
    this.tokenExpiresAt = new Date(Date.now() + ttlMinutes * 60 * 1000)
    return tokenGenerado
}

export default model("Usuario", usuarioSchema)
