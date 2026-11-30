// Config centralizada: dotenv lee el .env y lo vuelca en process.env (las credenciales no van en el código)
import dotenv from "dotenv";

// Carga las variables del archivo .env a process.env (el .env no se sube a git: tiene credenciales)
dotenv.config();

// Centralizamos la config acá para no leer process.env desparramado por todo el proyecto

export default {
    port: process.env.DB_PORT,
    database: {
        host:  process.env.DB_HOST,
        name: process.env.DB_NAME,
        user: process.env.DB_USERNAME,
        password: process.env.DB_PASSWORD,
    },
    session_key: process.env.SESSION_KEY
}