const verificarAdministrador = (req, res, next) => {
    if (req.usuarioHeader?.rol !== "administrador") {
        return res.status(403).json({ msg: "No tienes permisos para registrar usuarios" })
    }
    next()
}

export default verificarAdministrador
