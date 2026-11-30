// Una venta = una fila en sales + una fila por producto en product_sales (tabla intermedia, relación N:M)
import connection from "../database/db.js";

const insertSale = (date, total, username) => 
    connection.query(
        'INSERT INTO sales (date, total_price, user_name) VALUES (?, ?, ?)',
        [date, total, username]
    );

const insertIntoProductSales = (productId, saleId) => 
    connection.query('INSERT INTO product_sales (product_id, sale_id) VALUES (?, ?)',[productId, saleId])

export default {
    insertSale,
    insertIntoProductSales
}