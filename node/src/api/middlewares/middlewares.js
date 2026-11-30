// Middleware = función (req, res, next): o responde y corta la cadena, o llama a next() para seguir




// Logger: registra cada request para poder seguir qué pega el frontend
const loggerURL = (req, res, next) => {
    const fecha = new Date();
    console.log(`[${fecha.toLocaleDateString()} ${fecha.toLocaleTimeString()}] ${req.method} ${req.url}`);
    next(); // Pasa al siguiente middleware (si lo hay) o a la respuesta
}


// Valida que :id sea un entero positivo. Si es válido lo guarda en req.id (ya como número)
// para que los handlers no vuelvan a convertirlo. Devuelve 400 porque el error es del cliente.
const validateId = (req, res, next) => {
    // req.params llega siempre como string, por eso se convierte
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "El id debe ser un numero positivo"
        });
    }
    req.id = id;
    next();
};

// Valida el body de POST y PUT. Junta TODOS los errores antes de responder
// (en vez de cortar en el primero) para que el frontend pueda mostrarlos juntos.
// El frontend también valida, pero acá es donde de verdad se protege la base de datos.
const validateProduct = (req, res, next) => {

    const categorias = ['drink', 'snack'];
    const errores = [];
    
    const { category, image, name, price, active } = req.body;

    // price y active se comparan con undefined (no con !) porque 0 es un valor válido para active
    if (!name || !category || price === undefined || !image || active === undefined) {
        errores.push('Faltan campos');
    }

    if (!categorias.includes(category)) errores.push('Categoria invalida');

    if (typeof name !== 'string' || name.trim().length < 2) {
        errores.push('Nombre al menos de dos caracteres');
    }

    if (typeof price !== 'number' || price <= 0) {
        errores.push('El precio debe ser mayor a 0');
    }

    if (typeof image !== 'string') errores.push('Imagen invalida');

    if (typeof active !== 'boolean' && active !== 0 && active !== 1) {
        errores.push('Active invalido');
    }

    if (errores.length > 0) {
        return res.status(400).json({
            message: 'Datos invalidos',
            listaErrores: errores
        });
    }

    next();
};

// Autorización: si no hay usuario en la sesión, redirige al login
const requireLogin = (req, res, next) => {
    if (!req.session.user) {
        return res.redirect("/login")
    }
    next();
}
export {
    loggerURL, validateId, validateProduct, requireLogin
}