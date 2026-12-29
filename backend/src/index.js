import app from "./server.js";
import connection from "./database.js";

await connection();

const port = app.get("port");
app.listen(port, () => {
    console.log(`Servidor ejecutándose en http://localhost:${port}`);
});

export default app; 