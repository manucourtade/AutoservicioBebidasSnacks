import  {mostrarMensaje}  from "./handler/handlerMensajes.js";
import { menuDropdown, updateIcon } from "./iconosLogica/iconos.js";
import { infoResponse, urlBase } from "./variables/variables.js";

/**
 * delete.html - Baja de producto.
 * Flujo: buscar por id -> mostrar el producto -> pedir confirmación -> DELETE /api/products/:id
 */


const contenedorProductos = document.querySelector(".contenedor-p-encontrado");


const formId = document.getElementById('formId');

// Paso 1: buscar el producto por id (GET)
formId.addEventListener('submit', async e => {

    e.preventDefault();
    const idProd = e.target.idProd.value.trim();

    try {
        const response = await fetch(`${urlBase}/api/products/${idProd}`);
        console.log(response);
        
        const data = await response.json();
        if (!response.ok) {
            contenedorProductos.hidden = true;
            mostrarMensaje("error",data.message, infoResponse);
            return;
        }        
        
        contenedorProductos.hidden = true;
        renderizarProducto(data.payload[0]);
        
    } catch (error) {
        console.error("Error al hacer la solicitud: ", error);
        mostrarMensaje("error","Fallo la conexion en el servidor", infoResponse);
        return;
    }
});

// Paso 2: dibujar la tarjeta (template string + innerHTML)
const renderizarProducto = (producto) => {
    console.table(producto);

    infoResponse.innerHTML = "";
    contenedorProductos.hidden = false;

    let htmlProducto = `
    <div class="contenedor-p contenedor-p-fade">
        <div class ="contenedor-img">
            <img src="${producto.image}" alt="${producto.name}" class="img-p-encontrado">
        </div>
        
        <div class="contenedor-texto-p">
            <h4 class="card-name"><span>${producto.name}</span></h4>
            <p class="card-price">precio: <span>$${producto.price}</span></p>
            <p class="card-id">ID: <span>${producto.id}</span></p>
        </div>

        <div class="contenedor-boton-p">
            <button id="btn-eliminar" class="btn btn-eliminar">Eliminar</button>
        </div>
    </div>
    `;
    
    contenedorProductos.innerHTML = htmlProducto;

    const btnEliminar = document.getElementById('btn-eliminar');
    const productoEncontrado = document.querySelector('.contenedor-p');
    btnEliminar.addEventListener("click", e => {
        e.preventDefault();
        productoEncontrado.classList.remove('contenedor-p-fade');
        
        let pantallaConfirmar = `
                        <div class="pantalla-confirmar">
                            <p>Estas seguro de eliminar: ${producto.name}</p>
                            <div class ="btn-conf">
                            <button class="btn btn-confirmar btn-conf-si">SI</button>
                            <button class="btn btn-confirmar btn-conf-no">NO</button>
                            </div>
                        </div>
        `
        // Pantalla de confirmación para evitar borrados por error (el DELETE no se puede deshacer)
        contenedorProductos.innerHTML += pantallaConfirmar;
        confirmarOpcion(producto.id)
    })
}

// Un solo listener sobre el contenedor (delegación de eventos): solo "SI" dispara el DELETE,
// y con cualquier click se oculta el producto, así "NO" cancela sin hacer nada.
const confirmarOpcion = (id) => {
    const pantallaConfirmar = document.querySelector('.pantalla-confirmar')
        pantallaConfirmar.addEventListener("click", e => {

            if(e.target.matches('.btn-conf-si')) {
                eliminarProducto(id)
            }
            contenedorProductos.hidden = true;
            })  
    
}

// Paso 4: DELETE a la API
const eliminarProducto = async (id) => {
    try {
        const response = await fetch(`${urlBase}/api/products/${id}`, {
            method: "DELETE"
        });

        const data = await response.json();
        
        if (!response.ok) {
            contenedorProductos.hidden = true;
            mostrarMensaje("error",data.message, infoResponse)
            return;
        }

        contenedorProductos.hidden = true;
        mostrarMensaje("exito", data.message, infoResponse);
        return;
        
    } catch (err) {
        console.error("Error al hacer la solicitud: ", err);
        mostrarMensaje("error","Error al enviar la informacion", infoResponse);
        return;
    }

}




menuDropdown();
updateIcon();