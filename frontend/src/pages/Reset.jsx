import { useEffect, useRef, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import { useForm } from "react-hook-form"
import { useFetch } from "../hooks/useFetch"
import PasswordInput from "../components/PasswordInput"
import apiBaseUrl from "../config/api"

const Reset = () => {
    const [tokenValido, setTokenValido] = useState(false)
    const [verificando, setVerificando] = useState(true)
    const { token } = useParams()
    const navigate = useNavigate()
    const { fetchDataBackend, loading } = useFetch()
    const { register, handleSubmit, getValues, formState: { errors } } = useForm()
    const yaEjecutado = useRef(false)

    // Se comprueba que el token del correo sea válido antes de mostrar el formulario
    useEffect(() => {
        if (yaEjecutado.current) return
        yaEjecutado.current = true
        const verifyToken = async () => {
            const url = `${apiBaseUrl}/recuperarpassword/${token}`
            const response = await fetchDataBackend(url)
            if (response && !response.error) setTokenValido(true)
            setVerificando(false)
        }
        verifyToken()
    }, [])  // eslint-disable-line react-hooks/exhaustive-deps

    const cambiarPassword = async (dataForm) => {
        const url = `${apiBaseUrl}/nuevopassword/${token}`
        const response = await fetchDataBackend(url, dataForm, "POST")
        if (response && !response.error) setTimeout(() => navigate("/login"), 2000)
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen px-4">
            <h1 className="text-3xl font-semibold mb-2 text-center text-gray-500">Restablecer contraseña</h1>
            <small className="text-gray-400 block my-4 text-sm">Por favor, ingresa los siguientes datos</small>

            {verificando && <p className="text-gray-500">Verificando enlace...</p>}

            {!verificando && !tokenValido && (
                <div className="text-center">
                    <p className="text-gray-700 mb-4">El enlace no es válido o ya fue utilizado.</p>
                    <Link to="/forgot" className="py-2 px-5 bg-gray-600 text-slate-300 rounded-xl hover:bg-gray-900">Solicitar uno nuevo</Link>
                </div>
            )}

            {tokenValido && (
                <form className="w-80" onSubmit={handleSubmit(cambiarPassword)}>
                    <PasswordInput
                        label="Nueva contraseña"
                        placeholder="Ingresa tu nueva contraseña"
                        registerProps={register("password", {
                            required: "La contraseña es obligatoria",
                            minLength: { value: 8, message: "Mínimo 8 caracteres" },
                        })}
                        error={errors.password}
                    />
                    <PasswordInput
                        label="Confirmar contraseña"
                        placeholder="Repite tu contraseña"
                        registerProps={register("confirmarPassword", {
                            required: "Debes confirmar la contraseña",
                            validate: (valor) => valor === getValues("password") || "Las contraseñas no coinciden",
                        })}
                        error={errors.confirmarPassword}
                    />
                    <button
                        disabled={loading}
                        className="bg-gray-600 text-slate-300 border py-2 w-full rounded-xl mt-5 hover:scale-105 duration-300 hover:bg-gray-900 hover:text-white disabled:opacity-60"
                    >
                        {loading ? "Guardando..." : "Enviar"}
                    </button>
                </form>
            )}
        </div>
    )
}

export default Reset
