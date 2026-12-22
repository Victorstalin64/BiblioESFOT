import storeAuth from "../context/storeAuth"

const Panel = () => {
    const nombre = storeAuth((state) => state.nombre)

    return (
        <div>
            <h1 className="font-black text-4xl text-gray-500">Dashboard</h1>
            <hr className="my-4 border-t-2 border-gray-300" />
            <p className="mb-8">Hola {nombre}, bienvenido a BiblioEsfot. Desde aquí podrás acceder a los servicios de la biblioteca.</p>
            <div className="grid sm:grid-cols-3 gap-4">
                {["Catálogo bibliográfico", "Préstamos y devoluciones", "Gestión de usuarios"].map((modulo) => (
                    <div key={modulo} className="bg-white rounded-lg shadow p-5">
                        <h3 className="font-bold text-blue-900">{modulo}</h3>
                        <p className="text-sm text-gray-500 mt-2">Próximamente (siguientes sprints)</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Panel
