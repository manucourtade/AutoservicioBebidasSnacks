// Controladores de vistas: res.render(vista, datos) arma el HTML con EJS y lo envía (SSR)
import productModels from "../models/product.model.js"

export const vistaPrincipal = async (req, res) => {
    const [rows] = await productModels.selectAllProducts();
    res.render("index", {
        title: "Principal",
        listaProductos: rows
    });
}


export const vistaActualizar = async (req, res) => {
    res.render("put")
}

export const vistaCrear = (req, res) => {
    res.render("post")
}

export const vistaEliminar =  (req, res) => {
    res.render("delete")
}

export const vistaCrearUsuario =  (req, res) => {
    res.render("crearUsuario")
}
