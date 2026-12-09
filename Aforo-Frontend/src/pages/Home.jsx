import { Link } from "react-router-dom"
import { MdEventSeat, MdDashboard, MdFingerprint, MdHistory } from "react-icons/md"

const servicios = [
    { icono: MdEventSeat, titulo: "Mapa de puestos", texto: "Visualiza desde arriba qué puestos están libres, reservados u ocupados en cada espacio de la EPN." },
    { icono: MdDashboard, titulo: "Aforo en tiempo real", texto: "Conoce cuántas personas hay dentro de un espacio frente a su capacidad máxima." },
    { icono: MdFingerprint, titulo: "Identificación biométrica", texto: "Cada puesto podrá asociarse a quien lo usa mediante huella dactilar (fase de prototipo)." },
    { icono: MdHistory, titulo: "Trazabilidad", texto: "Bitácora de uso para saber quién ocupó un puesto y en qué momento." },
]

export const Home = () => (
    <>
        <header className="container mx-auto text-center py-4 md:flex justify-between items-center px-4">
            <h1 className="font-bold text-2xl my-2 text-blue-900">Cupo<span className="text-amber-600">EPN</span></h1>
            <ul className="flex gap-5 justify-center my-4 flex-wrap">
                <li><a href="#inicio" className="font-bold hover:text-amber-600 hover:underline">Inicio</a></li>
                <li><a href="#servicios" className="font-bold hover:text-amber-600 hover:underline">Servicios</a></li>
                <li><a href="#contacto" className="font-bold hover:text-amber-600 hover:underline">Contacto</a></li>
            </ul>
            <Link to="/login" className="inline-block bg-blue-900 text-white px-5 py-2 rounded-2xl hover:bg-blue-800">Ingresar</Link>
        </header>

        <main id="inicio" className="text-center py-12 px-8 bg-blue-50 md:text-left md:flex justify-between items-center gap-10">
            <div className="md:w-3/5">
                <h1 className="font-extrabold text-blue-900 uppercase text-4xl my-4 md:text-6xl">Aforo inteligente</h1>
                <p className="text-2xl my-6">
                    Gestión de aforo y trazabilidad de puestos en los espacios de la Escuela Politécnica Nacional.
                </p>
                <Link to="/register" className="block bg-amber-600 w-44 py-2 mx-auto text-white rounded-2xl text-center md:mx-0 hover:bg-amber-500">
                    Crear cuenta
                </Link>
            </div>
            <div className="hidden md:grid grid-cols-4 gap-3 md:w-2/5">
                {Array.from({ length: 16 }).map((_, i) => (
                    <span key={i} className={`h-12 rounded-full border-2 ${[2, 5, 9, 12, 13].includes(i) ? "bg-red-300 border-red-500" : [3, 7].includes(i) ? "bg-amber-200 border-amber-500" : "bg-green-200 border-green-500"}`}></span>
                ))}
            </div>
        </main>

        <section id="servicios" className="container mx-auto px-4 py-10">
            <h2 className="font-semibold text-3xl text-center mb-8">SERVICIOS</h2>
            <div className="flex flex-wrap gap-5">
                {servicios.map(({ icono: Icono, titulo, texto }) => (
                    <div key={titulo} className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300 p-4 sm:flex-1 min-w-52 rounded-lg">
                        <Icono className="inline text-5xl text-blue-900" />
                        <h4 className="text-xl font-bold py-3 text-amber-700">{titulo}</h4>
                        <p>{texto}</p>
                    </div>
                ))}
            </div>
        </section>

        <footer id="contacto" className="text-center bg-blue-50 p-6 mt-10 rounded-tr-3xl rounded-tl-3xl">
            <p className="font-bold">Escuela Politécnica Nacional · Escuela de Formación de Tecnólogos</p>
            <p className="mt-2 text-sm">Proyecto académico: Desarrollo de Aplicaciones Web</p>
        </footer>
    </>
)
