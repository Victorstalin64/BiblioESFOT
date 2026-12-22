import app from "./server.js"
import connection from "./database.js"

connection()

app.listen(app.get("port"), () => {
    console.log(`Servidor BiblioEsfot ejecutándose en el puerto ${app.get("port")}`)
})