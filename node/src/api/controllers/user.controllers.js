import userModel from "../models/user.model.js"
import bcrypt from "bcrypt";

export const createAdminUser = async (req, res) => {
    // TODO, manejar la info del formulario de creacion del admin y llamar al modelo para crear users admin
    // Posteriormente, hashear sus contraseñas
    try {
        
        const {name, email, password} = req.body
        
        if (!name || !email || !password) {
            return res.render("crearUsuario", {
                error: 'Datos invalidos, verificar los campos'
            })
        }
        // saltRounds = costo del hash (2^10 rondas). bcrypt agrega un salt aleatorio y lo guarda dentro del hash
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);
        
        
        const [rows] = await userModel.crearUserAdmin(name, email, hashedPassword);
        
        return res.render("login", {
            exito: 'Usuario creado exitosamente'
        })

    } catch (err) {
        console.log('Error al crear usuario admin:' , err);
        return res.render("crearUsuario", {
            error: 'Error interno del servidor'
        })
    }
}