import app from "./server.js";
import connection from "./database.js";

connection();

app.get("/", (req, res) => {
    res.status(200).json({
        msg: "Hola, bienvenido a BiblioESFOT"
    });
});

export default app; 