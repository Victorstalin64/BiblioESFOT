import { Link } from "react-router-dom"
import { useForm } from "react-hook-form"
import { useFetch } from "../hooks/useFetch"
import AuthLayout from "../layout/AuthLayout"
import apiBaseUrl from "../config/api"

export const Forgot = () => {
    const { register, handleSubmit, formState: { errors } } = useForm()
    const { fetchDataBackend, loading } = useFetch()

    const sendMail = async (dataForm) => {
        const url = `${apiBaseUrl}/recuperarpassword`
        await fetchDataBackend(url, dataForm, "POST")
    }

    return (
        <AuthLayout>
            <h1 className="text-3xl font-semibold mb-2 text-center uppercase text-gray-500">¡Olvidaste tu contraseña!</h1>
            <small className="text-gray-400 block my-4 text-sm">No te preocupes, te enviaremos un enlace a tu correo</small>

            <form onSubmit={handleSubmit(sendMail)}>
                <div className="mb-1">
                    <label className="mb-1 block text-sm font-semibold">Correo electrónico</label>
                    <input
                        type="email"
                        placeholder="Ingresa un correo electrónico válido"
                        className="block w-full rounded-md border border-gray-300 py-2 px-3 text-gray-600"
                        {...register("email", { required: "El correo electrónico es obligatorio" })}
                    />
                    {errors.email && <p className="text-red-800 text-sm">{errors.email.message}</p>}
                </div>

                <button
                    disabled={loading}
                    className="bg-gray-600 text-slate-300 border py-2 w-full rounded-xl mt-5 hover:scale-105 duration-300 hover:bg-gray-900 hover:text-white disabled:opacity-60"
                >
                    {loading ? "Enviando..." : "Enviar correo"}
                </button>
            </form>

            <div className="mt-5 text-xs border-b-2 py-2" />

            <div className="mt-3 text-sm flex justify-between items-center">
                <p>¿Ya posees una cuenta?</p>
                <Link to="/login" className="py-2 px-5 bg-gray-600 text-slate-300 border rounded-xl hover:scale-110 duration-300 hover:bg-gray-900">
                    Iniciar sesión
                </Link>
            </div>
        </AuthLayout>
    )
}
