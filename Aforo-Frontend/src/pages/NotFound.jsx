import { Link } from "react-router-dom"

export const NotFound = () => (
    <div className="flex flex-col items-center justify-center min-h-screen text-center px-4">
        <div className="w-40 h-40 rounded-full border-4 border-slate-600 flex items-center justify-center text-6xl bg-slate-100">🪑</div>
        <p className="text-3xl md:text-5xl text-gray-800 mt-10">Página no encontrada</p>
        <p className="md:text-lg text-gray-600 mt-4">Lo sentimos mucho</p>
        <Link to="/" className="p-3 m-5 w-60 text-center bg-gray-600 text-slate-300 border rounded-xl hover:scale-110 duration-300 hover:bg-gray-900 hover:text-white">
            Regresar
        </Link>
    </div>
)
