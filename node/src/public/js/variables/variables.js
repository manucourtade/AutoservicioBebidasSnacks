// Referencias al DOM y constantes compartidas. urlBase vacío = mismo origen que el server
const urlBase = "";

const createProductForm = document.getElementById("createProductForm");
const formId = document.getElementById('formId');
const contenedorProductos = document.querySelector(".contenedor-p-encontrado");
const contenedorForm = document.querySelector('.contenedor-form-encontrado')

const infoResponse = document.querySelector('.info-response');
export {
    urlBase, infoResponse, createProductForm, formId, contenedorForm, contenedorProductos
}