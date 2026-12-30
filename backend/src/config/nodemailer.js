import dotenv from "dotenv"
dotenv.config()

const sendMail = async (to, subject, html) => {
    const respuesta = await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: {
            accept: "application/json",
            "content-type": "application/json",
            "api-key": process.env.BREVO_API_KEY,
        },
        body: JSON.stringify({
            sender: {
                name: process.env.MAIL_FROM_NAME || "BiblioESFOT",
                email: process.env.MAIL_FROM,
            },
            to: [{ email: to }],
            subject,
            htmlContent: html,
        }),
    })

    if (!respuesta.ok) {
        const detalle = await respuesta.text()
        throw new Error(`Brevo respondió ${respuesta.status}: ${detalle}`)
    }

    const data = await respuesta.json()
    console.log("Correo enviado con Brevo:", data.messageId)
}

export default sendMail