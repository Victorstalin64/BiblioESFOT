import { Link, Outlet, useLocation, useNavigate } from "react-router-dom"
import storeAuth from "../context/storeAuth"

const fondo = { background: "linear-gradient(135deg, #1e3a8a 0%, #172554 100%)" }

const Dashboard = () => {
    const location = useLocation()
    const navigate = useNavigate()
    const nombre = storeAuth((state) => state.nombre)
    const rol = storeAuth((state) => state.rol)
    const clearToken = storeAuth((state) => state.clearToken)

    const salir = () => {
        clearToken()
        navigate("/login")
    }

    const enlace = (ruta) =>
        `${location.pathname === ruta ? "text-slate-200 bg-blue-950 px-3 py-2 rounded-md" : "text-slate-400"} text-xl block mt-2 hover:text-slate-200`

    return (
        <div className="md:flex md:min-h-screen">
            {/* Menú lateral */}
            <div className="md:w-1/5 px-5 py-4" style={fondo}>
                <h2 className="text-4xl font-black text-center text-slate-200">BiblioEsfot</h2>
                <p className="text-slate-300 text-center my-4 text-sm">
                    <span className="bg-green-600 w-3 h-3 inline-block rounded-full mr-1"></span>
                    Bienvenido - {nombre}
                </p>
                <p className="text-slate-400 text-center my-4 text-sm capitalize">Rol - {rol}</p>
                <hr className="mt-5 border-slate-500" />
                <ul className="mt-5">
                    <li className="text-center">
                        <Link to="/dashboard" className={enlace("/dashboard")}>Dashboard</Link>
                    </li>
                    <li className="text-center">
                        <Link to="/dashboard/profile" className={enlace("/dashboard/profile")}>Mi perfil</Link>
                    </li>
                    {rol === "administrador" && (
                        <li className="text-center">
                            <Link to="/dashboard/usuarios/registro" className={enlace("/dashboard/usuarios/registro")}>Registrar usuario</Link>
                        </li>
                    )}
                </ul>
            </div>

            <div className="flex-1 flex flex-col justify-between min-h-screen bg-gray-100">
                {/* Menú superior */}
                <div className="flex md:justify-end items-center gap-5 justify-center py-2" style={fondo}>
                    <div className="text-md font-semibold text-slate-100">{nombre}</div>
                    <button onClick={salir} className="text-white mr-3 text-md hover:bg-red-900 bg-red-800 px-4 py-1 rounded-lg">
                        Salir
                    </button>
                </div>

                <div className="overflow-y-auto p-8 flex-1">
                    <Outlet />
                </div>

                <div className="h-12" style={fondo}>
                    <p className="text-center text-slate-100 leading-[3rem] underline">Todos los derechos reservados</p>
                </div>
            </div>
        </div>
    )
}

export default Dashboard
