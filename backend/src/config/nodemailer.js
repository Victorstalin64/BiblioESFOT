import nodemailer from "nodemailer"
import dotenv from "dotenv"
dotenv.config()

const port = Number(process.env.PORT_MAILTRAP) || 587

const transportador = nodemailer.createTransport({
    host: process.env.HOST_MAILTRAP,
    port,
    secure: port === 465,
    auth: {
        user: process.env.USER_MAILTRAP,
        pass: process.env.PASSWORD_MAILTRAP,
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 10000,
})

// Si falla el envío lanza el error para que el controlador pueda avisar al usuario
const sendMail = async (to, subject, html) => {
    const info = await transportador.sendMail({
        from: `"BiblioEsfot" <${process.env.MAIL_FROM || process.env.USER_MAILTRAP}>`,
        to,
        subject,
        html,
    })
    console.log("Correo electrónico enviado:", info.messageId)
}

export default sendMail
