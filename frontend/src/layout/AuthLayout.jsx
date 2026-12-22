// Diseño de dos columnas: formulario y panel decorativo (reutilizado en login, registro y recuperación)
const AuthLayout = ({ children, panelRight = true }) => {
    const panel = (
        <div className="hidden sm:flex sm:w-1/2 flex-col justify-center items-center text-center px-10 text-white"
            style={{ background: "linear-gradient(135deg, #1e3a8a 0%, #172554 100%)" }}>
            <h2 className="text-5xl font-black mb-4">Biblio<span className="text-amber-400">Esfot</span></h2>
            <p className="text-lg text-slate-200">Sistema de gestión de la biblioteca de la Escuela de Formación de Tecnólogos</p>
            <div className="grid grid-cols-3 gap-3 mt-10">
                {Array.from({ length: 9 }).map((_, i) => (
                    <span key={i} className={`w-8 h-8 rounded-full border-2 ${i % 3 === 0 ? "bg-red-400/70 border-red-300" : i % 3 === 1 ? "bg-green-400/70 border-green-300" : "bg-amber-300/70 border-amber-200"}`}></span>
                ))}
            </div>
        </div>
    )

    return (
        <div className="flex flex-col sm:flex-row min-h-screen">
            {!panelRight && panel}
            <div className="w-full sm:w-1/2 flex justify-center items-center bg-white py-8">
                <div className="w-4/5 max-w-md">{children}</div>
            </div>
            {panelRight && panel}
        </div>
    )
}

export default AuthLayout
