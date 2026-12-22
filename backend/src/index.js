import app from "./server.js";
import connection from "./database.js";

connection();

app.get("/", (req, res) => {
    res.send("Hola, bienvenido a BiblioESFOT");
});

app.listen(app.get("port"), () => {
    console.log(`Servidor BiblioESFOT ejecutándose en el puerto ${app.get("port")}`);
});