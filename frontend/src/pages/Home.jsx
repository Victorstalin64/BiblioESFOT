import { Link } from "react-router-dom"
import { MdMenuBook, MdPeople, MdSwapHoriz, MdHistory } from "react-icons/md"

const servicios = [
    { icono: MdMenuBook, titulo: "Catálogo bibliográfico", texto: "Consulta y organiza la información de los libros y recursos de la biblioteca." },
    { icono: MdPeople, titulo: "Gestión de usuarios", texto: "Administra las cuentas de las personas que utilizan los servicios de la biblioteca." },
    { icono: MdSwapHoriz, titulo: "Préstamos y devoluciones", texto: "Facilita el seguimiento de los préstamos y la devolución de material bibliográfico." },
    { icono: MdHistory, titulo: "Historial", texto: "Mantén un registro de los movimientos y actividades de la biblioteca." },
]

export const Home = () => (
    <>
        <header className="container mx-auto text-center py-4 md:flex justify-between items-center px-4">
            <h1 className="font-bold text-2xl my-2 text-blue-900">Biblio<span className="text-amber-600">Esfot</span></h1>
            <ul className="flex gap-5 justify-center my-4 flex-wrap">
                <li><a href="#inicio" className="font-bold hover:text-amber-600 hover:underline">Inicio</a></li>
                <li><a href="#servicios" className="font-bold hover:text-amber-600 hover:underline">Servicios</a></li>
                <li><a href="#contacto" className="font-bold hover:text-amber-600 hover:underline">Contacto</a></li>
            </ul>
            <Link to="/login" className="inline-block bg-blue-900 text-white px-5 py-2 rounded-2xl hover:bg-blue-800">Ingresar</Link>
        </header>

        <main id="inicio" className="text-center py-12 px-8 bg-blue-50 md:text-left md:flex justify-between items-center gap-10">
            <div className="md:w-3/5">
                <h1 className="font-extrabold text-blue-900 uppercase text-4xl my-4 md:text-6xl">Biblioteca inteligente</h1>
                <p className="text-2xl my-6">
                    Sistema de gestión de los servicios de la biblioteca de la Escuela de Formación de Tecnólogos de la EPN.
                </p>
                <Link to="/register" className="block bg-amber-600 w-44 py-2 mx-auto text-white rounded-2xl text-center md:mx-0 hover:bg-amber-500">
                    Crear cuenta
                </Link>
            </div>
            <div className="hidden md:flex md:w-2/5 justify-center items-center">
                <div className="text-amber-600 text-9xl">📚</div>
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
