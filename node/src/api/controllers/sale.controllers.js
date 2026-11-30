// Registrar una venta: 1) insert en sales (devuelve el id) 2) insert en product_sales por cada producto
import saleModel from "../models/sale.model.js"


export const createSale = async (req, res) => {
    try {
        const { date, total, username, products} = req.body;
        
        if (!date || !total || !username || !Array.isArray(products) || products.length === 0) {

            return res.status(400).json({
                message: "Datos invalidos. Debes enviar fecha, precio total, username y productos"
            })
        }

        const [saleResult] = await saleModel.insertSale(date, total, username);
        
        console.table(saleResult);

        // insertId: id que la base le asignó a la venta
        const saleId = saleResult.insertId;

        // for...of + await: inserta de a uno y en orden (forEach no espera promesas)
        for (const productId of products) {
            await saleModel.insertIntoProductSales(productId, saleId);
        }

        res.status(201).json({
            message: "Venta ingresada con exito"
        })


    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Error interno del servidor" });
    }
};