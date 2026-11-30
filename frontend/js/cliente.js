// Pantalla principal del cliente: lista productos, busca, ordena y maneja el carrito.
// El front corre en otro puerto que la API, por eso urlBase es absoluta y el server usa CORS
import { imprimirTicket } from "./jspdf/pdf.js";
import {mostrarMensaje,renderCarrito, mostrarCarrito, renderProductos, updateIcon} from "./render/carrito.js";

export const urlBase = "https://autoserviciomc.onrender.com/"
const infoResponse = document.querySelector('.info-response');


// Copia en memoria de los productos: se filtra/ordena acá sin volver a pedirlos al server
let productos = [];

const obtenerProductos = async () => {

    try {
        // GET /cliente: trae solo los productos activos
        const response = await fetch(`${urlBase}/cliente`);

        if (!response.ok) {
            mostrarMensaje("error", "Error obteniendo productos", infoResponse)
            return
            }

        const data = await response.json();

        productos = data.payload;
        
        renderProductos(productos);
        ordenarProductos();

    } catch(err) {
        console.log(err);
        mostrarMensaje("error", "Error interno del servidor", infoResponse)
    }
}

const buscarProducto = () => {
    const formIdName = document.getElementById('formIdName');
    const inputProd = document.getElementById('prod');

    // Evita que Enter recargue la página
    formIdName.addEventListener('submit', e => e.preventDefault());

    // Búsqueda en vivo: 'input' se dispara con cada tecla. filter + includes sobre el array
    inputProd.addEventListener('input', () => {

        document.querySelector('.ordenar-botones').reset();
        const input = inputProd.value.trim().toLowerCase();
        infoResponse.innerHTML = "";
        
        if (input.length > 25) {
            mostrarMensaje("error", `No se encontro el producto!`, infoResponse)
            return;
        }

        // con input vacío, startsWith("") es true y se muestran todos
        const filtrados = productos.filter(p => p.name.toLowerCase().includes(input));

        renderProductos(filtrados);

        if (filtrados.length === 0) {
            mostrarMensaje("error", `No se encontró: ${input}`, infoResponse);
            return;
        }
    });
};


// El carrito vive en localStorage (persiste en el navegador, solo guarda strings: JSON.parse / JSON.stringify)
export const getCarrito = () => JSON.parse(localStorage.getItem('carrito')) || [];
const setCarrito = (c) => localStorage.setItem('carrito', JSON.stringify(c));

const agregarCarrito = () => {
    
    const contenedorCliente =  document.querySelector('.contenedor-cliente')
    
    
    // Delegación de eventos: un solo listener en el contenedor para todos los botones (las cards se crean dinámicamente)
    contenedorCliente.addEventListener('click', e => {
        if (!e.target.matches('.btn-carrito')) return;
        const id = e.target.closest('.card-producto-cliente').dataset.id; // TREPA Y ASCIENDE POR EL ARBOL HASTA ENCONTRAR LA CARD-P-CLIENTE MAS CERCANA
        const producto = productos.find(p => p.id == id);                 //  AGARRANDO SU DATA-ID PARA DESPUES GUARDAR EL PRODUCTO MEDIANTE EL FIND

        const carrito = getCarrito();
        // Si ya está en el carrito suma cantidad, si no lo agrega con cantidad 1
        const existente = carrito.find(p => p.id === producto.id);

        if (existente) {
            existente.cantidad++;
            mostrarMensaje("exito", "Se incrementó la cantidad del producto", infoResponse);
        } else {
            carrito.push({ ...producto, cantidad: 1 });
            mostrarMensaje("exito", `Se agregó: ${producto.name}`, infoResponse);
        }

        setCarrito(carrito);
        calcularTotalCarrito();
        renderCarrito();
    });
};

// Botones + y - del carrito (también por delegación)
const manejarStock = () => {
    document.getElementById('lista-carrito').addEventListener('click', e => {
        const item = e.target.closest('.item-carrito');
        if (!item) return;

        let carrito = getCarrito();
        const prod = carrito.find(p => p.id == item.dataset.id);
        if (!prod) return;

        if (e.target.matches('.sumar-stock')) {
            prod.cantidad++;

        }
        else if (e.target.matches('.restar-stock')){
            prod.cantidad--;
        }
        
        else return;

        setCarrito(carrito.filter(p => p.cantidad > 0)); // FILTRA Y SETEA, SI EL PRODUCTO AL RESTAR STOCK LLEGO A 0, SE ELIMINA
        calcularTotalCarrito();
        renderCarrito();
    });
};



// reduce: acumula precio * cantidad de cada producto
const calcularTotalCarrito = () => {
    const total = getCarrito().reduce((acc, p) => acc + (p.price * p.cantidad),0);
    document.getElementById('total-carrito').innerHTML = `Total: $${total}`;
}



// Ordena una COPIA del array ([...productos]) para no modificar el original. sort con comparador
const ordenarProductos = () => {
    document.querySelector('.ordenar-botones').addEventListener('click', e => {
        const copiaLista = [...productos]
        switch (e.target.id) {
            case 'A-Z':
                copiaLista.sort((a, b) => a.name.localeCompare(b.name));
                break;
                case 'Z-A':
                copiaLista.sort((a, b) => b.name.localeCompare(a.name));
                break;
                case 'expensive':
                copiaLista.sort((a, b) => b.price - a.price);
                break;
                case 'cheaper':
                    copiaLista.sort((a, b) => a.price - b.price);
                    break;
                    case 'btn-reset':
                        break;
        }
        
        renderProductos(copiaLista);
    });
};

// sessionStorage: igual que localStorage pero se borra al cerrar la pestaña
const obtenerNombre = () => {
    const nombre = sessionStorage.getItem('nombre');
    const nombreCliente = document.querySelector('.nombre-cliente');
    
    nombreCliente.innerHTML = `Hola ${nombre}!`;
}

const redirigirLogin = () =>  (sessionStorage.getItem('nombre')) ? '' : window.location.href = 'login.html'
// SI TODAVIA EL USUARIO NO INGRESO EL FORMULARIO DEL NOMBRE, REDIRIJE A LOGIN.HTML PARA QUE LO INGRESE



// Vaciar carrito / imprimir ticket (delegación de eventos)
const carritoBotones = () => {

    const btnAccion = document.querySelector('.botones-accion');
    btnAccion.addEventListener('click', e => {
        if (e.target.matches('.btn-vaciar')) {
            localStorage.removeItem('carrito');
            calcularTotalCarrito();

            renderCarrito();
            mostrarMensaje("exito", "Se vacio el carrito", infoResponse);
        }
        else if(e.target.matches('.btn-imprimir')) {
            // IMPRIMIR TICKET
            imprimirTicket();

        }
    })
}





const init = () => {
    redirigirLogin();
    obtenerNombre();
    obtenerProductos();
    manejarStock();
    carritoBotones();
    agregarCarrito();
    mostrarCarrito();
    calcularTotalCarrito();
    buscarProducto();
    updateIcon();
    
}

init();