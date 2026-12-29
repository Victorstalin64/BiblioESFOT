import { Link, useNavigate } from "react-router-dom"
import { useForm } from "react-hook-form"
import { useFetch } from "../hooks/useFetch"
import storeAuth from "../context/storeAuth"
import AuthLayout from "../layout/AuthLayout"
import PasswordInput from "../components/PasswordInput"
import apiBaseUrl from "../config/api"

const Login = () => {
    const navigate = useNavigate()
    const { register, handleSubmit, getValues, formState: { errors } } = useForm()
    const { fetchDataBackend, loading } = useFetch()
    const setToken = storeAuth((state) => state.setToken)
    const setRol = storeAuth((state) => state.setRol)
    const setNombre = storeAuth((state) => state.setNombre)

    const loginUser = async (dataForm) => {
        const url = `${apiBaseUrl}/login`
        const response = await fetchDataBackend(url, dataForm, "POST")
        if (response && !response.error) {
            setToken(response.token)
            setRol(response.rol)
            setNombre(`${response.nombre} ${response.apellido}`)
            navigate("/dashboard")
        }
    }

    const reenviarConfirmacion = async () => {
        const email = getValues("email")
        if (!email) return
        const url = `${apiBaseUrl}/reenviarconfirmacion`
        await fetchDataBackend(url, { email }, "POST")
    }

    return (
        <AuthLayout>
            <h1 className="text-3xl font-semibold text-center text-gray-500">Bienvenido(a)</h1>
            <p className="text-gray-400 text-center my-4">Por favor ingresa tus datos</p>

            <form onSubmit={handleSubmit(loginUser)}>
                <div className="mb-3">
                    <label className="block text-sm font-semibold mb-1">Correo electrónico</label>
                    <input
                        type="email"
                        placeholder="Ingresa tu correo"
                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-gray-600"
                        {...register("email", { required: "El correo es obligatorio" })}
                    />
                    {errors.email && <p className="text-red-800 text-sm">{errors.email.message}</p>}
                </div>

                <PasswordInput
                    label="Contraseña"
                    registerProps={register("password", { required: "La contraseña es obligatoria" })}
                    error={errors.password}
                />

                <button
                    disabled={loading}
                    className="block w-full py-2 mt-5 text-center bg-gray-600 text-white rounded-xl hover:bg-gray-900 duration-300 disabled:opacity-60"
                >
                    {loading ? "Ingresando..." : "Iniciar sesión"}
                </button>
            </form>

            <div className="mt-5 text-xs border-b-2 py-4 text-left">
                <Link to="/forgot" className="underline text-gray-400 hover:text-gray-900">
                    ¿Olvidaste tu contraseña?
                </Link>
                <button
                    type="button"
                    disabled={loading}
                    onClick={reenviarConfirmacion}
                    className="block mt-3 underline text-gray-400 hover:text-gray-900 disabled:opacity-60"
                >
                    Reenviar correo de confirmación
                </button>
            </div>

            <div className="mt-3 flex justify-between items-center text-sm">
                <Link to="/" className="underline text-gray-400 hover:text-gray-900">Regresar</Link>
                <Link to="/register" className="py-2 px-5 bg-gray-600 text-white rounded-xl hover:bg-gray-900">Registrarse</Link>
            </div>
        </AuthLayout>
    )
}

export default Login
