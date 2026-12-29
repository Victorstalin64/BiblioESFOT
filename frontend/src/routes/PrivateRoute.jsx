import { useEffect, useState } from "react"
import axios from "axios"
import { Navigate } from "react-router-dom"
import storeAuth from "../context/storeAuth"
import apiBaseUrl from "../config/api"

const PrivateRoute = ({ children }) => {
    const token = storeAuth((state) => state.token)
    const clearToken = storeAuth((state) => state.clearToken)
    const [verificando, setVerificando] = useState(true)
    const [valido, setValido] = useState(false)

    useEffect(() => {
        if (!token) {
            return
        }

        let activo = true
        const verificarSesion = async () => {
            try {
                await axios.get(
                    `${apiBaseUrl}/perfil`,
                    { headers: { Authorization: `Bearer ${token}` } }
                )
                if (activo) setValido(true)
            } catch {
                clearToken()
                if (activo) setValido(false)
            } finally {
                if (activo) setVerificando(false)
            }
        }

        verificarSesion()
        return () => { activo = false }
    }, [token, clearToken])

    if (!token) return <Navigate to="/login" replace />
    if (verificando) return <div className="min-h-screen flex items-center justify-center">Verificando sesión...</div>
    if (!valido) return <Navigate to="/login" replace />
    return children
}

export default PrivateRoute
