import { useEffect, useRef, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { useFetch } from "../hooks/useFetch"
import apiBaseUrl from "../config/api"

export const Confirm = () => {
    const { fetchDataBackend } = useFetch()
    const { token } = useParams()
    const [estado, setEstado] = useState("verificando")
    // En desarrollo React ejecuta los efectos dos veces: este control evita confirmar dos veces
    const yaEjecutado = useRef(false)

    useEffect(() => {
        if (yaEjecutado.current) return
        yaEjecutado.current = true
        const verifyToken = async () => {
            const url = `${apiBaseUrl}/confirmar/${token}`
            const response = await fetchDataBackend(url)
            setEstado(response && !response.error ? "confirmado" : "error")
        }
        verifyToken()
    }, [])  // eslint-disable-line react-hooks/exhaustive-deps

    return (
        <div className="flex flex-col items-center justify-center min-h-screen text-center px-4">
            <div className="w-40 h-40 rounded-full border-4 border-slate-600 flex items-center justify-center text-6xl bg-slate-100">
                {estado === "confirmado" ? "✅" : estado === "error" ? "⚠️" : "⏳"}
            </div>
            <p className="text-3xl md:text-4xl text-gray-800 mt-10">
                {estado === "confirmado"
                    ? "Muchas gracias"
                    : estado === "error"
                        ? "No se pudo confirmar"
                        : "Confirmando tu cuenta..."}
            </p>
            {estado === "confirmado" && <p className="md:text-lg text-gray-600 mt-4">Ya puedes iniciar sesión</p>}
            {estado === "error" && <p className="md:text-lg text-gray-600 mt-4">El enlace no es válido, venció o ya fue utilizado.</p>}
            <Link to="/login" className="p-3 m-5 w-60 text-center bg-gray-600 text-slate-300 border rounded-xl hover:scale-110 duration-300 hover:bg-gray-900 hover:text-white">
                Ir al login
            </Link>
        </div>
    )
}
