import sendMail from "../config/nodemailer.js"

// Quita la "/" final para que el enlace quede bien aunque la variable la lleve o no
const urlFrontend = () => (process.env.URL_FRONTEND || "").replace(/\/+$/, "")

const sendMailToRegister = (userMail, token) => {
    return sendMail(
        userMail,
        "Bienvenido a BiblioEsfot",
        `
            <h1>Confirma tu cuenta</h1>
            <p>Hola, haz clic en el siguiente enlace para confirmar tu cuenta:</p>
            <a href="${urlFrontend()}/confirm/${token}">Confirmar cuenta</a>
            <hr>
            <footer>El equipo de BiblioEsfot te da la más cordial bienvenida.</footer>
        `
    )
}

const sendMailToRecoveryPassword = (userMail, token) => {
    return sendMail(
        userMail,
        "Recupera tu contraseña",
        `
            <h1>BiblioEsfot</h1>
            <p>Has solicitado restablecer tu contraseña.</p>
            <a href="${urlFrontend()}/reset/${token}">Haz clic para restablecer tu contraseña</a>
            <hr>
            <footer>Si no fuiste tú, ignora este mensaje.</footer>
        `
    )
}

export { sendMailToRegister, sendMailToRecoveryPassword }
