import { useState } from "react"
import { MdVisibility, MdVisibilityOff } from "react-icons/md"

const PasswordInput = ({ label, placeholder = "************", registerProps, error }) => {
    const [show, setShow] = useState(false)

    return (
        <div className="mb-3">
            <label className="block text-sm font-semibold mb-1">{label}</label>
            <div className="relative">
                <input
                    type={show ? "text" : "password"}
                    placeholder={placeholder}
                    className="w-full rounded-md border border-gray-300 px-3 py-2 pr-10 text-gray-600"
                    {...registerProps}
                />
                <button
                    type="button"
                    onClick={() => setShow(!show)}
                    className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-700"
                    aria-label={show ? "Ocultar contraseña" : "Mostrar contraseña"}
                >
                    {show ? <MdVisibilityOff size={20} /> : <MdVisibility size={20} />}
                </button>
            </div>
            {error && <p className="text-red-800 text-sm">{error.message}</p>}
        </div>
    )
}

export default PasswordInput
