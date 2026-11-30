// Validación del lado del cliente (feedback rápido). La que protege de verdad es validateProduct en el server.
// Devuelve un array de errores ([] = todo bien)
const validarForm = (data) => {
    const errores = []
    const categorias = ['drink', 'snack']
    if (!data.name  || !data.category || !data.price || !data.image) errores.push('Faltan campos');

    if (!categorias.includes(data.category)) errores.push('Categoria invalida')
    
    // OJO: el código valida entre 5 y 40, pero el mensaje dice 25
    if (typeof data.name !== 'string' || data.name.trim().length < 5 || data.name.trim().length > 40) errores.push('Entre 5 y 25 caracteres ingrese');

    if (typeof data.price !== 'number' || data.price <= 0) errores.push('El precio debe ser mayor a 0');

    if (typeof data.active !== 'boolean' && data.active !== 0 && data.active !== 1) {
        errores.push('Active invalido');
    }
    
    if (!data.category) {
        errores.push('Debe seleccionar una categoria');
    }
    return errores;
}

export {
    validarForm
}

