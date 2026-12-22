import dotenv from "dotenv"
import mongoose from "mongoose"
import Usuario from "../models/Usuario.js"

dotenv.config()

const [emailIngresado, confirmacion] = process.argv.slice(2)

if (!emailIngresado || confirmacion !== "CONFIRMAR") {
    console.error("Uso: npm run confirmar-correo -- correo@ejemplo.com CONFIRMAR")
    process.exit(1)
}

if (!process.env.MONGODB_URI) {
    console.error("Falta configurar MONGODB_URI en el entorno")
    process.exit(1)
}

try {
    await mongoose.connect(process.env.MONGODB_URI)
    const email = emailIngresado.trim().toLowerCase()
    const usuario = await Usuario.findOne({ email })

    if (!usuario) {
        console.error("No existe una cuenta con ese correo en esta base de datos")
        process.exitCode = 1
    } else if (usuario.confirmEmail) {
        console.log("La cuenta ya estaba confirmada")
    } else {
        usuario.confirmEmail = true
        usuario.token = null
        usuario.tokenPurpose = null
        usuario.tokenExpiresAt = null
        await usuario.save()
        console.log(`Cuenta confirmada: ${email}`)
    }
} catch (error) {
    console.error("No se pudo confirmar la cuenta:", error.message)
    process.exitCode = 1
} finally {
    await mongoose.disconnect().catch(() => {})
}
