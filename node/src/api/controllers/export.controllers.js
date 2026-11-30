// Exporta los productos a .xlsx (ExcelJS). Se responde un archivo en vez de JSON
import ExcelJS from "exceljs"
import ProductModels from "../models/product.model.js"


export const excelProducts = async (req, res) => {
    try {

        const [rows] = await ProductModels.selectAllProducts();
    
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet("Productos");

        // header = título de la columna, key = propiedad del objeto
        worksheet.columns = [
            {header: "ID", key: "id", width: 10},
            {header: "Nombre", key: "name", width: 40},
            {header: "Precio", key: "price", width: 15}
        ];

        rows.forEach(row => worksheet.addRow(row));

        // Content-Type: tipo de archivo. Content-Disposition attachment: el navegador lo descarga
        res.setHeader(
            "Content-Type",
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        );
        res.setHeader("Content-Disposition", 'attachment; filename="products.xlsx"')

        // Escribe el Excel directo en la respuesta (sin archivo temporal)
        await workbook.xlsx.write(res);
        
        res.end()

        } catch (err) {
        console.error("Error exportando productos", err)

        res.status(500).json({
            message: "Error interno del servidor"
        })
    }
}