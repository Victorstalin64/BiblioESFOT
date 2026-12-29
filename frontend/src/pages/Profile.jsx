import { useEffect, useState } from "react"
import axios from "axios"
import { toast } from "react-toastify"
import storeAuth from "../context/storeAuth"
import { useFetch } from "../hooks/useFetch"
import CardPassword from "../components/CardPassword"
import apiBaseUrl from "../config/api"

const Profile = () => {
    const token = storeAuth((state) => state.token)
    const setNombre = storeAuth((state) => state.setNombre)
    const { fetchDataBackend, loading } = useFetch()
    const [perfil, setPerfil] = useState({ nombre: "", apellido: "", email: "", direccion: "", telefono: "", rol: "" })
    const [cargandoPerfil, setCargandoPerfil] = useState(true)

    useEffect(() => {
        if (!token) return

        const controller = new AbortController()
        const cargarPerfil = async () => {
            const url = `${apiBaseUrl}/perfil`
            try {
                const response = await axios.get(url, {
                    headers: { Authorization: `Bearer ${token}` },
                    signal: controller.signal,
                })
                setPerfil((perfilActual) => ({ ...perfilActual, ...response.data }))
            } catch (error) {
                if (!controller.signal.aborted) {
                    toast.error(error.response?.data?.msg || "Ocurrió un error inesperado")
                }
            } finally {
                if (!controller.signal.aborted) setCargandoPerfil(false)
            }
        }

        cargarPerfil()
        return () => controller.abort()
    }, [token])

    const actualizarPerfil = async (e) => {
        e.preventDefault()
        const url = `${apiBaseUrl}/perfil`
        const response = await fetchDataBackend(url, perfil, "PUT", { Authorization: `Bearer ${token}` })
        if (response && !response.error && response.usuario) {
            setPerfil(response.usuario)
            setNombre(`${response.usuario.nombre} ${response.usuario.apellido}`)
        }
    }

    const cambiarCampo = (e) => setPerfil({ ...perfil, [e.target.name]: e.target.value })
    const campo = "block w-full rounded-md border border-gray-300 py-2 px-3 text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"

    if (cargandoPerfil) return <p className="text-gray-500">Cargando información del perfil...</p>

    return (
        <div>
            <div className="relative rounded-2xl overflow-hidden mb-6" style={{ background: "linear-gradient(135deg, #1e3a8a 0%, #172554 100%)" }}>
                <div className="p-6">
                    <h1 className="text-2xl font-bold text-white">Información de la cuenta</h1>
                    <p className="mt-1 text-blue-200">Consulta y actualiza tus datos personales</p>
                </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                <section className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                    <h2 className="font-black text-2xl mb-5 text-blue-900">Actualizar perfil</h2>
                    <form onSubmit={actualizarPerfil}>
                        <div className="mb-4">
                            <label className="mb-2 block text-sm font-semibold">Nombre</label>
                            <input name="nombre" value={perfil.nombre || ""} onChange={cambiarCampo} className={campo} required />
                        </div>
                        <div className="mb-4">
                            <label className="mb-2 block text-sm font-semibold">Apellido</label>
                            <input name="apellido" value={perfil.apellido || ""} onChange={cambiarCampo} className={campo} required />
                        </div>
                        <div className="mb-4">
                            <label className="mb-2 block text-sm font-semibold">Dirección</label>
                            <input name="direccion" value={perfil.direccion || ""} onChange={cambiarCampo} className={campo} placeholder="Ingresa tu dirección" />
                        </div>
                        <div className="mb-4">
                            <label className="mb-2 block text-sm font-semibold">Teléfono</label>
                            <input name="telefono" type="tel" value={perfil.telefono || ""} onChange={cambiarCampo} className={campo} placeholder="Ingresa tu teléfono" />
                        </div>
                        <div className="mb-5">
                            <label className="mb-2 block text-sm font-semibold">Correo electrónico</label>
                            <input name="email" type="email" value={perfil.email || ""} onChange={cambiarCampo} className={campo} required />
                        </div>
                        <button disabled={loading} className="bg-blue-900 px-5 py-2 text-white font-bold rounded-lg hover:bg-blue-700 transition-all disabled:opacity-60">
                            {loading ? "Guardando..." : "Guardar cambios"}
                        </button>
                    </form>
                </section>

                <div className="space-y-6">
                <section className="bg-white border border-slate-200 p-6 flex flex-col items-center shadow-sm rounded-2xl h-fit">
                    <div className="rounded-full bg-blue-100 text-blue-900 w-28 h-28 flex items-center justify-center text-4xl font-bold mb-4">
                        {(perfil.nombre?.[0] || "U").toUpperCase()}{(perfil.apellido?.[0] || "").toUpperCase()}
                    </div>
                    <h2 className="font-bold text-xl text-gray-800 mb-1">{perfil.nombre} {perfil.apellido}</h2>
                    <p className="text-sm text-gray-500 mb-5 capitalize">{perfil.rol}</p>
                    <div className="w-full space-y-4 text-sm">
                        <div><b className="text-gray-700">Nombre:</b><p className="text-gray-500">{perfil.nombre}</p></div>
                        <div><b className="text-gray-700">Apellido:</b><p className="text-gray-500">{perfil.apellido}</p></div>
                        <div><b className="text-gray-700">Dirección:</b><p className="text-gray-500">{perfil.direccion || "No registrada"}</p></div>
                        <div><b className="text-gray-700">Teléfono:</b><p className="text-gray-500">{perfil.telefono || "No registrado"}</p></div>
                        <div><b className="text-gray-700">Correo:</b><p className="text-gray-500">{perfil.email}</p></div>
                    </div>
                </section>
                <CardPassword />
                </div>
            </div>
        </div>
    )
}

export default Profile
