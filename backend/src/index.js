import app from "./server.js";
import connection from "./database.js";

app.get("/", async (req, res) => {
    res.status(200).send("Hola, bienvenido a BiblioESFOT");
});

export default app;