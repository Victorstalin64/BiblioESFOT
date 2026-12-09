import { useState } from "react"
import { Link } from "react-router-dom"
import { useForm } from "react-hook-form"
import { useFetch } from "../hooks/useFetch"
import AuthLayout from "../layout/AuthLayout"
import PasswordInput from "../components/PasswordInput"

export const Register = () => {
    const { register, handleSubmit, getValues, reset, formState: { errors } } = useForm()
    const { fetchDataBackend, loading } = useFetch()
    const [correoPendiente, setCorreoPendiente] = useState("")

    const registerUser = async (dataForm) => {
        // eslint-disable-next-line no-unused-vars
        const { confirmarPassword, ...datos } = dataForm
        const url = `${import.meta.env.VITE_BACKEND_URL}/registro`
        const response = await fetchDataBackend(url, datos, "POST")
        if (response?.pendienteConfirmacion) {
            setCorreoPendiente(datos.email)
        } else if (response && !response.error) {
            setCorreoPendiente("")
            reset()
        }
    }

    const reenviarConfirmacion = async () => {
        if (!correoPendiente) return
        const url = `${import.meta.env.VITE_BACKEND_URL}/reenviarconfirmacion`
        await fetchDataBackend(url, { email: correoPendiente }, "POST")
    }

    const campo = "block w-full rounded-md border border-gray-300 py-2 px-3 text-gray-600"

    return (
        <AuthLayout panelRight={false}>
            <h1 className="text-3xl font-semibold mb-2 text-center uppercase text-gray-500">Crear cuenta</h1>
            <small className="text-gray-400 block my-4 text-sm">Por favor ingresa tus datos</small>

            <form onSubmit={handleSubmit(registerUser)}>
                <div className="mb-3">
                    <label className="mb-1 block text-sm font-semibold">Nombre</label>
                    <input type="text" placeholder="Ingresa tu nombre" className={campo}
                        {...register("nombre", { required: "El nombre es obligatorio" })} />
                    {errors.nombre && <p className="text-red-800 text-sm">{errors.nombre.message}</p>}
                </div>

                <div className="mb-3">
                    <label className="mb-1 block text-sm font-semibold">Apellido</label>
                    <input type="text" placeholder="Ingresa tu apellido" className={campo}
                        {...register("apellido", { required: "El apellido es obligatorio" })} />
                    {errors.apellido && <p className="text-red-800 text-sm">{errors.apellido.message}</p>}
                </div>

                <div className="mb-3">
                    <label className="mb-1 block text-sm font-semibold">Correo electrónico</label>
                    <input type="email" placeholder="Ingresa tu correo electrónico" className={campo}
                        {...register("email", { required: "El correo electrónico es obligatorio" })} />
                    {errors.email && <p className="text-red-800 text-sm">{errors.email.message}</p>}
                </div>

                <PasswordInput
                    label="Contraseña"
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
                    {loading ? "Registrando..." : "Registrarse"}
                </button>

                {correoPendiente && (
                    <button
                        type="button"
                        disabled={loading}
                        onClick={reenviarConfirmacion}
                        className="w-full py-2 mt-3 rounded-xl border border-amber-600 text-amber-700 hover:bg-amber-50 disabled:opacity-60"
                    >
                        Reenviar correo de confirmación
                    </button>
                )}
            </form>

            <div className="mt-5 text-sm flex justify-between items-center">
                <p>¿Ya posees una cuenta?</p>
                <Link to="/login" className="py-2 px-5 bg-gray-600 text-slate-300 border rounded-xl hover:scale-110 duration-300 hover:bg-gray-900">
                    Iniciar sesión
                </Link>
            </div>
        </AuthLayout>
    )
}
