import { useForm } from "react-hook-form"
import storeAuth from "../context/storeAuth"
import { useFetch } from "../hooks/useFetch"
import PasswordInput from "../components/PasswordInput"
import apiBaseUrl from "../config/api"

const RegisterUser = () => {
    const token = storeAuth((state) => state.token)
    const { fetchDataBackend, loading } = useFetch()
    const { register, handleSubmit, getValues, reset, formState: { errors } } = useForm()

    const registrar = async (dataForm) => {
        const { nombre, apellido, email, password } = dataForm
        const url = `${apiBaseUrl}/usuarios`
        const response = await fetchDataBackend(url, { nombre, apellido, email, password }, "POST", { Authorization: `Bearer ${token}` })
        if (response && !response.error) reset()
    }

    const campo = "block w-full rounded-md border border-gray-300 py-2 px-3 text-gray-600"

    return (
        <div>
            <div className="relative rounded-2xl overflow-hidden mb-6" style={{ background: "linear-gradient(135deg, #1e3a8a 0%, #172554 100%)" }}>
                <div className="p-6">
                    <h1 className="text-2xl font-bold text-white">Registro de usuario</h1>
                    <p className="mt-1 text-blue-200">Registra una cuenta de estudiante desde el panel administrativo</p>
                </div>
            </div>
            <section className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm max-w-2xl">
                <form onSubmit={handleSubmit(registrar)} className="space-y-4">
                    <div>
                        <label className="mb-2 block text-sm font-semibold">Nombre</label>
                        <input className={campo} placeholder="Ingresa el nombre" {...register("nombre", { required: "El nombre es obligatorio" })} />
                        {errors.nombre && <p className="text-red-700 text-sm">{errors.nombre.message}</p>}
                    </div>
                    <div>
                        <label className="mb-2 block text-sm font-semibold">Apellido</label>
                        <input className={campo} placeholder="Ingresa el apellido" {...register("apellido", { required: "El apellido es obligatorio" })} />
                        {errors.apellido && <p className="text-red-700 text-sm">{errors.apellido.message}</p>}
                    </div>
                    <div>
                        <label className="mb-2 block text-sm font-semibold">Correo electrónico</label>
                        <input type="email" className={campo} placeholder="usuario@epn.edu.ec" {...register("email", { required: "El correo es obligatorio" })} />
                        {errors.email && <p className="text-red-700 text-sm">{errors.email.message}</p>}
                    </div>
                    <PasswordInput label="Contraseña" registerProps={register("password", { required: "La contraseña es obligatoria", minLength: { value: 8, message: "Mínimo 8 caracteres" } })} error={errors.password} />
                    <PasswordInput label="Confirmar contraseña" placeholder="Repite la contraseña" registerProps={register("confirmarPassword", { required: "Confirma la contraseña", validate: (value) => value === getValues("password") || "Las contraseñas no coinciden" })} error={errors.confirmarPassword} />
                    <p className="text-xs text-gray-500">La cuenta se crea con el rol estudiante y queda habilitada para iniciar sesión.</p>
                    <button disabled={loading} className="bg-blue-900 px-5 py-2 text-white font-bold rounded-lg hover:bg-blue-700 disabled:opacity-60">{loading ? "Registrando..." : "Registrar usuario"}</button>
                </form>
            </section>
        </div>
    )
}

export default RegisterUser
