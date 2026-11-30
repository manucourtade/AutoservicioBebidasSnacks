import  {mostrarMensaje, mostrarListaErrores}  from "./handler/handlerMensajes.js";
import { validarForm } from "./handler/Validateforms.js";
import { menuDropdown, updateIcon } from "./iconosLogica/iconos.js";
import { formularioModificar } from "./render/renderProds.js";
import { infoResponse, urlBase } from "./variables/variables.js";

/**
 * put.html - Modificación de producto.
 * Flujo: buscar por id -> mostrar el producto -> "Modificar" abre un formulario
 * precargado -> validar -> PUT /api/products/:id
 */



const contenedorProductos = document.querySelector(".contenedor-p-encontrado");
const contenedorForm = document.querySelector('.contenedor-form-encontrado')




const formId = document.getElementById('formId');

formId.addEventListener('submit', async e => {
                
    e.preventDefault();
    const idProd = e.target.idProd.value.trim();
    
    try {
        const response = await fetch(`${urlBase}/api/products/${idProd}`);
        console.log(response);
        
        const data = await response.json();
        if (!response.ok) {
            mostrarMensaje("error", data.message, infoResponse);
            contenedorProductos.hidden = true;
            return;


            
        }
        contenedorProductos.innerHTML = "";
        contenedorForm.innerHTML = "";

        renderizarProducto(data.payload[0]);

    } catch (error) {
        console.error("Error al hacer la solicitud: ", error);
        mostrarMensaje("error", "Fallo la conexion en el servidor", infoResponse);


        return;
    }
});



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
            <button id="btn-modificar" class="btn btn-editar">Modificar</button>
        </div>
    </div>
    `;
    
    contenedorProductos.innerHTML = htmlProducto;

    modificarProducto(producto);
    
}



// Paso 3: al apretar Modificar aparece el form precargado y se envía con PUT
const modificarProducto = (producto) => {
    const btnModificar = document.getElementById('btn-modificar');

    btnModificar.addEventListener("click", e => {
        e.preventDefault();
        contenedorForm.innerHTML = formularioModificar(producto);
        const formModificar = document.getElementById('modifyProductForm');
        
        formModificar.addEventListener('submit', async e => {
            e.preventDefault();

            const formData = new FormData(formModificar).entries();

            // FormData entrega todo como string; la API espera price y active como números
            const formObj = Object.fromEntries(formData);
            formObj.price = Number(formObj.price)
            formObj.active = Number(formObj.active)

            const errores = validarForm(formObj); 
            
            if (errores.length > 0) {
                return mostrarListaErrores(errores);
            }

            try {
                const response = await fetch(`${urlBase}/api/products/${producto.id}`, {
                    // PUT reemplaza el producto completo
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(formObj)
                });

                const data = await response.json();
                console.log(data)

                if (!response.ok) {
                mostrarMensaje("error", data.message, infoResponse);
                return;
                }
                
                contenedorProductos.hidden = true;
                contenedorForm.innerHTML = "";

                return mostrarMensaje("exito", data.message, infoResponse)

            } catch (error) {
                console.error("Error al hacer la solicitud: ", error);
                mostrarMensaje("error", `Error al hacer la solicitud: ${error}`, infoResponse)

                return;
            }
        });
    });
};


// MENU HAMBURGUESA
menuDropdown();

//ICONO DARK-MODE
updateIcon();
