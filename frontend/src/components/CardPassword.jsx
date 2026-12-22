import { useState } from "react"
import storeAuth from "../context/storeAuth"
import { useFetch } from "../hooks/useFetch"
import PasswordInput from "./PasswordInput"

const CardPassword = () => {
    const token = storeAuth((state) => state.token)
    const { fetchDataBackend, loading } = useFetch()
    const [datos, setDatos] = useState({ passwordActual: "", password: "", confirmarPassword: "" })
    const [mensaje, setMensaje] = useState("")

    const cambiarCampo = (e) => setDatos({ ...datos, [e.target.name]: e.target.value })

    const cambiarPassword = async (e) => {
        e.preventDefault()
        setMensaje("")
        const url = `${import.meta.env.VITE_BACKEND_URL}/actualizarpassword`
        const response = await fetchDataBackend(url, datos, "PUT", { Authorization: `Bearer ${token}` })
        if (response && !response.error) {
            setDatos({ passwordActual: "", password: "", confirmarPassword: "" })
            setMensaje("Tu contraseña se actualizó correctamente.")
        }
    }

    const campo = "block w-full rounded-md border border-gray-300 py-2 px-3 text-gray-600"

    return (
        <section className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm mt-6">
            <h2 className="font-black text-2xl mb-4 text-blue-900">Cambiar contraseña</h2>
            <form onSubmit={cambiarPassword} className="space-y-4">
                <div>
                    <label className="mb-2 block text-sm font-semibold">Contraseña actual</label>
                    <input type="password" name="passwordActual" value={datos.passwordActual} onChange={cambiarCampo} className={campo} autoComplete="current-password" required />
                </div>
                <div>
                    <label className="mb-2 block text-sm font-semibold">Nueva contraseña</label>
                    <input type="password" name="password" value={datos.password} onChange={cambiarCampo} className={campo} minLength={8} autoComplete="new-password" required />
                </div>
                <div>
                    <label className="mb-2 block text-sm font-semibold">Confirmar nueva contraseña</label>
                    <input type="password" name="confirmarPassword" value={datos.confirmarPassword} onChange={cambiarCampo} className={campo} minLength={8} autoComplete="new-password" required />
                </div>
                {mensaje && <p className="text-green-700 text-sm">{mensaje}</p>}
                <button disabled={loading} className="bg-blue-900 px-5 py-2 text-white font-bold rounded-lg hover:bg-blue-700 disabled:opacity-60">
                    {loading ? "Actualizando..." : "Cambiar contraseña"}
                </button>
            </form>
        </section>
    )
}

export default CardPassword
