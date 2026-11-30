// Capa de datos: todo el SQL de products. Los ? son consultas parametrizadas: evitan SQL injection
import connection from "../database/db.js";

const selectActiveProducts = () => 
    connection.query(`SELECT id, name, price, image FROM products WHERE active = ?`, [1])


const selectAllProducts = () => {
    const sql = "SELECT * FROM products";
    return connection.query(sql);
}

const selectProductId = (id) => connection.query(`SELECT * FROM products WHERE id = ?`, [id]);


const deleteProductId = (id) => connection.query(`DELETE FROM products where id = ?` , [id]);

const insertProduct = (name, image, category, price, active) => 
    connection.query("INSERT INTO products (name, image, category, price, active) VALUES (?, ?, ?, ?, ?)",
        [name, image, category, price, active]);

const updateProduct = (category, image, name, price, active, id) => 
    connection.query(`UPDATE products SET category = ?, image = ?, name = ?, price = ?, active = ? WHERE id = ?`,
        [category, image, name, price, active, id]
)

export default {
    selectAllProducts, selectProductId, deleteProductId, insertProduct, updateProduct, selectActiveProducts
}