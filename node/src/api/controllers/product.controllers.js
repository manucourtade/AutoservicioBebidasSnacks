// CRUD de productos. Verbos: GET leer, POST crear, PUT reemplazar, DELETE borrar.
// Status: 200 OK, 201 creado, 400 error del cliente, 404 no existe, 500 error del servidor.
// async/await: espera a la base sin bloquear el servidor. try/catch: si algo falla responde 500

import ProductModels from "../models/product.model.js"

// CLIENTES
export const getActiveProducts = async (req, res) => {
    try {
        const [rows] = await ProductModels.selectActiveProducts();
        
        // Lista vacía no es un error: se responde 200 para que el front muestre "sin productos"
        if (rows.length === 0) {
            return res.status(200).json({
                payload: []
            })
        }
        res.status(200).json({
            payload: rows
        })

    } catch (err) {
        console.log("Error obteniendo productos activos: ", err);
        return res.status(500).json({ message: "Error interno del servidor" });
    }
}

export const getAllProducts = async (req, res) => {
    try {

        const [rows] = await ProductModels.selectAllProducts();
        
        // Lista vacía no es un error: se responde 200 para que el front muestre "sin productos"
        if (rows.length === 0) {
            return res.status(200).json({
                payload: []
            })
        }

        return res.status(200).json({
            payload: rows
        });

    } catch (err) {
        console.log("Error obteniendo productos: ", err);
        return res.status(500).json({ message: "Error interno del servidor" });
    }
};

export const getById = async (req, res) => {
    try {
        // El id va como parámetro (?) y no concatenado: evita SQL injection
        const [rows] = await ProductModels.selectProductId(req.id);
        // Se devuelve como array (payload[0] en el front) por cómo responde mysql2

        if (rows.length === 0) return res.status(404).json({
            message: `No existe el producto con id: ${req.id}`
        })

        res.status(200).json({
            payload: rows
        })
    } catch (err) {
        console.log("Error obteniendo productos por id: ", err);
        res.status(500).json({ message: "Error interno del servidor" });

    }

}

export const deleteById = async (req, res) => {
    try {
        const id = req.id;
        // En DELETE/UPDATE/INSERT mysql2 devuelve un ResultSetHeader (affectedRows, insertId), no filas
        const [result] = await ProductModels.deleteProductId(req.id);
        console.log(result);

        // affectedRows === 0 significa que el DELETE no encontró ese id
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: `No existe el producto con id: ${id}` });
        }

        res.status(200).json({
            message: 'Producto eliminado',
            payload: result
        })

    } catch (err) {
        console.log("Error eliminando productos por id: ", err);
        res.status(500).json({ message: "Error interno del servidor" });    }
}

export const postProduct = async (req, res) => {
    try {
        const { category, image, name, price , active} = req.body;

        const [rows] = await ProductModels.insertProduct(name, image, category, price, active);

        if (rows.affectedRows === 0) {
            return res.status(400).json({
                message: "Datos invalidos"
            })
        }
        // 201 = recurso creado. Se devuelve el id generado (insertId) para que el front lo muestre
        res.status(201).json({
            message: "Producto creado exitosamente",
            productId: rows.insertId
        });

    } catch (err) {
        console.log("Error creando productos: ", err);
        res.status(500).json({ message: "Error interno del servidor" });
    }
};

export const putProduct =  async (req, res) => {
    try {
        const id = req.id;
        const {category, image, name, price, active } = req.body;
        const [result] = await ProductModels.updateProduct(category, image, name, price, active, id) 

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: `No existe el producto con id: ${id}` });
        }

            res.status(200).json({
            message: "Producto modificado con exito",
        })

    } catch (err) {
        console.log("Error actualizando productos: ", err);
        res.status(500).json({ message: "Error interno del servidor" });
    }
};