import dotenv from "dotenv"
import mongoose from "mongoose"
import Usuario from "../models/Usuario.js"

dotenv.config()

const [nombre, apellido, email, password, rol = "estudiante"] = process.argv.slice(2)

if (!nombre || !apellido || !email || !password) {
    console.log("Uso: npm run seed -- Nombre Apellido correo@epn.edu.ec Clave123 [rol]")
    process.exit(1)
}

if (password.length < 8) {
    console.log("La contraseña debe tener al menos 8 caracteres")
    process.exit(1)
}

if (!["estudiante", "administrador"].includes(rol)) {
    console.log("El rol debe ser estudiante o administrador")
    process.exit(1)
}

await mongoose.connect(process.env.MONGODB_URI)

const existe = await Usuario.findOne({ email: email.toLowerCase() })
if (existe) {
    console.log("Ya existe un usuario con ese correo")
} else {
    const nuevoUsuario = new Usuario({ nombre, apellido, email, rol, confirmEmail: true })
    nuevoUsuario.password = await nuevoUsuario.encryptPassword(password)
    await nuevoUsuario.save()
    console.log(`Usuario creado: ${email} (${rol})`)
}

await mongoose.disconnect()