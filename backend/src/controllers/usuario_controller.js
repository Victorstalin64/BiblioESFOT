import Usuario from "../models/Usuario.js"
import crearTokenJWT from "../helpers/crearJWT.js"
import { sendMailToRegister, sendMailToRecoveryPassword } from "../helpers/sendMail.js"

const vacio = (valor) => typeof valor !== "string" || !valor.trim()

const registro = async (req, res) => {
    try {
        const { nombre, apellido, email, password } = req.body ?? {}

        if ([nombre, apellido, email, password].some(vacio)) {
            return res.status(400).json({ msg: "Lo sentimos, debes llenar todos los campos" })
        }

        if (password.length < 8) {
            return res.status(400).json({ msg: "La contraseña debe tener al menos 8 caracteres" })
        }

        const emailLimpio = email.trim().toLowerCase()

        const verificarEmailBDD = await Usuario.findOne({ email: emailLimpio })
        if (verificarEmailBDD) {
            if (!verificarEmailBDD.confirmEmail) {
                const token = verificarEmailBDD.createToken("confirmacion", 60)
                await verificarEmailBDD.save()
                try {
                    await sendMailToRegister(verificarEmailBDD.email, token)
                    return res.status(200).json({ msg: "Se reenvió el correo de confirmación" })
                } catch (errorCorreo) {
                    console.log(errorCorreo.code || errorCorreo.message)
                    return res.status(503).json({ msg: "No se pudo enviar el correo en este momento" })
                }
            }
            return res.status(400).json({ msg: "Lo sentimos, el email ya se encuentra registrado" })
        }

        // Solo se toman los campos permitidos: el rol siempre es "estudiante"
        const nuevoUsuario = new Usuario({ nombre, apellido, email: emailLimpio })
        nuevoUsuario.password = await nuevoUsuario.encryptPassword(password)
        const token = nuevoUsuario.createToken("confirmacion", 60)
        await nuevoUsuario.save()

        try {
            await sendMailToRegister(emailLimpio, token)
        } catch (errorCorreo) {
            console.log(errorCorreo.code || errorCorreo.message)
            return res.status(503).json({
                msg: "Tu cuenta fue creada, pero no se pudo enviar el correo de confirmación",
                pendienteConfirmacion: true
            })
        }

        res.status(201).json({ msg: "Revisa tu correo para confirmar tu cuenta" })

    } catch (error) {
        console.log(error)
        res.status(500).json({ msg: "Hubo un error en el servidor" })
    }
}

const reenviarConfirmacion = async (req, res) => {
    try {
        const { email } = req.body ?? {}
        if (vacio(email)) {
            return res.status(400).json({ msg: "Debes ingresar un correo electrónico" })
        }

        const usuarioBDD = await Usuario.findOne({ email: email.trim().toLowerCase() })
        if (usuarioBDD?.confirmEmail) {
            return res.status(200).json({ msg: "Si la cuenta requiere confirmación, recibirás un nuevo correo" })
        }

        if (usuarioBDD) {
            const token = usuarioBDD.createToken("confirmacion", 60)
            await usuarioBDD.save()
            await sendMailToRegister(usuarioBDD.email, token)
        }

        res.status(200).json({ msg: "Si la cuenta requiere confirmación, recibirás un nuevo correo" })
    } catch (error) {
        console.log(error.code || error.message)
        res.status(503).json({ msg: "No se pudo enviar el correo en este momento" })
    }
}

const confirmarEmail = async (req, res) => {
    try {
        const { token } = req.params

        const usuarioBDD = await Usuario.findOne({
            token,
            tokenPurpose: "confirmacion",
            tokenExpiresAt: { $gt: new Date() }
        })
        if (!usuarioBDD) {
            return res.status(404).json({ msg: "Token no válido o cuenta ya confirmada" })
        }

        usuarioBDD.token = null
        usuarioBDD.tokenPurpose = null
        usuarioBDD.tokenExpiresAt = null
        usuarioBDD.confirmEmail = true
        await usuarioBDD.save()

        res.status(200).json({ msg: "Cuenta confirmada correctamente, ya puedes iniciar sesión" })

    } catch (error) {
        console.log(error)
        res.status(500).json({ msg: "Hubo un error en el servidor" })
    }
}

const recuperarPassword = async (req, res) => {
    try {
        const { email } = req.body ?? {}

        if (vacio(email)) {
            return res.status(400).json({ msg: "Debes ingresar un correo electrónico" })
        }

        const usuarioBDD = await Usuario.findOne({ email: email.trim().toLowerCase() })
        if (usuarioBDD?.confirmEmail && usuarioBDD.status) {
            const token = usuarioBDD.createToken("recuperacion", 30)
            await usuarioBDD.save()

            try {
                await sendMailToRecoveryPassword(usuarioBDD.email, token)
            } catch (errorCorreo) {
                console.log(errorCorreo.code || errorCorreo.message)
                return res.status(503).json({ msg: "No se pudo enviar el correo en este momento" })
            }
        }

        res.status(200).json({ msg: "Revisa tu correo para restablecer tu contraseña" })

    } catch (error) {
        console.log(error)
        res.status(500).json({ msg: "Hubo un error en el servidor" })
    }
}

const comprobarTokenPassword = async (req, res) => {
    try {
        const { token } = req.params

        const usuarioBDD = await Usuario.findOne({
            token,
            tokenPurpose: "recuperacion",
            tokenExpiresAt: { $gt: new Date() }
        })
        if (!usuarioBDD || !usuarioBDD.confirmEmail) {
            return res.status(404).json({ msg: "Token no válido o expirado" })
        }

        res.status(200).json({ msg: "Token confirmado, puedes crear un nuevo password" })

    } catch (error) {
        console.log(error)
        res.status(500).json({ msg: "Hubo un error en el servidor" })
    }
}

const crearNuevoPassword = async (req, res) => {
    try {
        const { password, confirmarPassword } = req.body ?? {}
        const { token } = req.params

        if (vacio(password) || vacio(confirmarPassword)) {
            return res.status(400).json({ msg: "Debes llenar todos los campos" })
        }

        if (password.length < 8) {
            return res.status(400).json({ msg: "La contraseña debe tener al menos 8 caracteres" })
        }

        if (password !== confirmarPassword) {
            return res.status(400).json({ msg: "Las contraseñas no coinciden" })
        }

        const usuarioBDD = await Usuario.findOne({
            token,
            tokenPurpose: "recuperacion",
            tokenExpiresAt: { $gt: new Date() }
        })
        if (!usuarioBDD || !usuarioBDD.confirmEmail) {
            return res.status(404).json({ msg: "Lo sentimos, no se pudo validar la cuenta" })
        }

        usuarioBDD.token = null
        usuarioBDD.tokenPurpose = null
        usuarioBDD.tokenExpiresAt = null
        usuarioBDD.password = await usuarioBDD.encryptPassword(password)
        await usuarioBDD.save()

        res.status(200).json({ msg: "Password actualizado correctamente, ya puedes iniciar sesión" })

    } catch (error) {
        console.log(error)
        res.status(500).json({ msg: "Hubo un error en el servidor" })
    }
}

const login = async (req, res) => {
    try {
        const { email, password } = req.body ?? {}

        if (typeof email !== "string" || typeof password !== "string" || !email.trim() || !password) {
            return res.status(400).json({ msg: "Lo sentimos, debes llenar todos los campos" })
        }

        const usuarioBDD = await Usuario.findOne({ email: email.trim().toLowerCase() })

        if (!usuarioBDD) {
            return res.status(401).json({ msg: "Correo o contraseña incorrectos" })
        }

        if (!usuarioBDD.status) {
            return res.status(403).json({ msg: "Lo sentimos, tu cuenta se encuentra desactivada" })
        }

        if (!usuarioBDD.confirmEmail) {
            return res.status(403).json({ msg: "Debes confirmar tu cuenta para iniciar sesión" })
        }

        const verificarPassword = await usuarioBDD.matchPassword(password)
        if (!verificarPassword) {
            return res.status(401).json({ msg: "Correo o contraseña incorrectos" })
        }

        const { nombre, apellido, _id, rol } = usuarioBDD
        const token = crearTokenJWT(_id, rol)

        res.status(200).json({
            msg: "Inicio de sesión exitoso",
            token,
            rol,
            nombre,
            apellido,
            _id,
            email: usuarioBDD.email
        })

    } catch (error) {
        console.log(error)
        res.status(500).json({ msg: "Hubo un error en el servidor" })
    }
}

const perfil = (req, res) => {
    const { _id, nombre, apellido, email, direccion, telefono, rol } = req.usuarioHeader
    res.status(200).json({ _id, nombre, apellido, email, direccion, telefono, rol })
}

const actualizarPerfil = async (req, res) => {
    try {
        const { nombre, apellido, email, direccion = "", telefono = "" } = req.body ?? {}

        if ([nombre, apellido, email].some(vacio)) {
            return res.status(400).json({ msg: "Nombre, apellido y correo son obligatorios" })
        }

        const emailLimpio = email.trim().toLowerCase()
        const correoEnUso = await Usuario.findOne({ email: emailLimpio, _id: { $ne: req.usuarioHeader._id } })
        if (correoEnUso) {
            return res.status(400).json({ msg: "El correo electrónico ya está registrado por otro usuario" })
        }

        const usuarioActualizado = await Usuario.findByIdAndUpdate(
            req.usuarioHeader._id,
            {
                nombre: nombre.trim(),
                apellido: apellido.trim(),
                email: emailLimpio,
                direccion: typeof direccion === "string" ? direccion.trim() : "",
                telefono: typeof telefono === "string" ? telefono.trim() : String(telefono ?? "")
            },
            { new: true, runValidators: true }
        ).select("-password -token -tokenPurpose -tokenExpiresAt")

        if (!usuarioActualizado) {
            return res.status(404).json({ msg: "No se encontró el usuario" })
        }

        res.status(200).json({
            msg: "Perfil actualizado correctamente",
            usuario: {
                _id: usuarioActualizado._id,
                nombre: usuarioActualizado.nombre,
                apellido: usuarioActualizado.apellido,
                email: usuarioActualizado.email,
                direccion: usuarioActualizado.direccion,
                telefono: usuarioActualizado.telefono,
                rol: usuarioActualizado.rol
            }
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({ msg: "Hubo un error al actualizar el perfil" })
    }
}

const actualizarPassword = async (req, res) => {
    try {
        const { passwordActual, password, confirmarPassword } = req.body ?? {}

        if ([passwordActual, password, confirmarPassword].some(vacio)) {
            return res.status(400).json({ msg: "Debes completar todos los campos" })
        }
        if (password.length < 8) {
            return res.status(400).json({ msg: "La nueva contraseña debe tener al menos 8 caracteres" })
        }
        if (password !== confirmarPassword) {
            return res.status(400).json({ msg: "Las contraseñas nuevas no coinciden" })
        }

        const usuarioBDD = await Usuario.findById(req.usuarioHeader._id)
        if (!usuarioBDD) {
            return res.status(404).json({ msg: "No se encontró el usuario" })
        }
        const passwordValido = await usuarioBDD.matchPassword(passwordActual)
        if (!passwordValido) {
            return res.status(400).json({ msg: "La contraseña actual es incorrecta" })
        }
        if (await usuarioBDD.matchPassword(password)) {
            return res.status(400).json({ msg: "La nueva contraseña debe ser diferente a la actual" })
        }

        usuarioBDD.password = await usuarioBDD.encryptPassword(password)
        await usuarioBDD.save()
        return res.status(200).json({ msg: "Contraseña actualizada correctamente" })
    } catch (error) {
        console.error(error)
        return res.status(500).json({ msg: "Hubo un error al actualizar la contraseña" })
    }
}

// Registro administrativo de usuarios para el Sprint 2.
const registrarUsuario = async (req, res) => {
    try {
        const { nombre, apellido, email, password } = req.body ?? {}
        if ([nombre, apellido, email, password].some(vacio)) {
            return res.status(400).json({ msg: "Debes completar todos los campos" })
        }
        if (password.length < 8) {
            return res.status(400).json({ msg: "La contraseña debe tener al menos 8 caracteres" })
        }
        const emailLimpio = email.trim().toLowerCase()
        const existe = await Usuario.findOne({ email: emailLimpio })
        if (existe) {
            return res.status(400).json({ msg: "El correo electrónico ya está registrado" })
        }

        const nuevoUsuario = new Usuario({
            nombre: nombre.trim(),
            apellido: apellido.trim(),
            email: emailLimpio,
            rol: "estudiante",
            confirmEmail: true
        })
        nuevoUsuario.password = await nuevoUsuario.encryptPassword(password)
        await nuevoUsuario.save()

        return res.status(201).json({
            msg: "Usuario registrado correctamente",
            usuario: {
                _id: nuevoUsuario._id,
                nombre: nuevoUsuario.nombre,
                apellido: nuevoUsuario.apellido,
                email: nuevoUsuario.email,
                rol: nuevoUsuario.rol
            }
        })
    } catch (error) {
        console.error(error)
        if (error?.code === 11000) {
            return res.status(400).json({ msg: "El correo electrónico ya está registrado" })
        }
        return res.status(500).json({ msg: "Hubo un error al registrar el usuario" })
    }
}

export {
    registro,
    reenviarConfirmacion,
    confirmarEmail,
    recuperarPassword,
    comprobarTokenPassword,
    crearNuevoPassword,
    login,
    perfil,
    actualizarPerfil,
    actualizarPassword,
    registrarUsuario
}
