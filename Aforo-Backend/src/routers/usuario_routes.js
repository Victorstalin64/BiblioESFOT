import { Router } from "express"
import {
    registro,
    reenviarConfirmacion,
    confirmarEmail,
    recuperarPassword,
    comprobarTokenPassword,
    crearNuevoPassword,
    login,
    perfil,
    actualizarPerfil
} from "../controllers/usuario_controller.js"
import verificarTokenJWT from "../middlewares/JWT.js"

const router = Router()

// Rutas públicas
router.post("/registro", registro)
router.post("/reenviarconfirmacion", reenviarConfirmacion)
router.get("/confirmar/:token", confirmarEmail)
router.post("/recuperarpassword", recuperarPassword)
router.get("/recuperarpassword/:token", comprobarTokenPassword)
router.post("/nuevopassword/:token", crearNuevoPassword)
router.post("/login", login)

// Rutas privadas
router.get("/perfil", verificarTokenJWT, perfil)
router.put("/perfil", verificarTokenJWT, actualizarPerfil)

export default router
