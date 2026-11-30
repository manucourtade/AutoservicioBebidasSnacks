// Autenticación (quién sos) con bcrypt + sesión. La autorización la hace requireLogin
import userModel from "../models/user.model.js"
import bcrypt from "bcrypt";

export const vistaLogin = (req, res)=> {
    res.render("login")
    // (esto es una label de JS: no tiene efecto)
    title: "Iniciar Sesion - Administrador"
}

export const loginAdmin = async (req, res)=> {
    try {
        const {email, password} = req.body;

        if (!email || !password) return res.status(400).render("login", {
            title: "login",
            error: "Todos los campos son obligatorios"
        })

        const [rows] = await userModel.selectAdminUsers(email);
        
        const user = rows[0];
        
        // bcrypt.compare hashea la clave ingresada con el salt del hash guardado y compara
        const match = user && await bcrypt.compare(password, user.password)
        
        // 401 con mensaje genérico: no revela si falló el email o la clave
        if (! match) {
            return res.status(401).render("login", {
                title: "login",
                error: "Email o contraseñas incorrectas"
            })
        }
            
        
        // Login OK: se guarda en la sesión (sin la contraseña)
        req.session.user = {
            id: user.id,
            name: user.name,
            email: user.email
        }

        // Post-redirect: después del POST se redirige a un GET
        return res.redirect("/dashboard/");
        
    } catch (err) {
        console.log("Error en la autenticacion: ", err);
        return res.status(500).json({ message: "Error interno del servidor" });
    }
}

export const logoutAdmin = async (req, res) => {
    // Borra la sesión del servidor
    req.session.destroy((err) => {
        if (err) {
            console.log("Error al destruir la sesion", err)
            return res.status(500).json({message: "Error interno al cerrar sesion"})
        }
        
        res.redirect('/login')
    })
}