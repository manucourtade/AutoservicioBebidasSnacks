// SQL de usuarios. La contraseña llega ya hasheada
import connection from "../database/db.js";

const selectAdminUsers = (email) => 
     connection.query("SELECT * FROM users WHERE email = ?", [email])

const crearUserAdmin = (name, email, password) => 
     connection.query('INSERT INTO users (name, email, password) VALUES (?, ?, ?)', [name, email, password]) 

export default {
     selectAdminUsers, crearUserAdmin}