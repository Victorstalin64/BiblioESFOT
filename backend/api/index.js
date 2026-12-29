
import app from "../src/server.js";
import connection from "../src/database.js";

await connection();

export default app;
