// Conexión a MySQL. Los modelos usan connection.query(sql, [valores]), que devuelve [filas, campos]
import mysql2 from "mysql2/promise";

import environments from "../config/environments.js";

const {database} = environments;

// Pool de conexiones: reutiliza conexiones abiertas en vez de abrir una por request.
// Se usa la versión /promise para poder hacer `await connection.query(...)`.
const connection = mysql2.createPool({
    host: database.host,
    database: database.name,
    user: database.user,
    password: database.password
})

export default connection;