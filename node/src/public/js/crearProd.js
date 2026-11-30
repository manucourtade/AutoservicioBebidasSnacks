import  {mostrarMensaje, mostrarListaErrores}  from "./handler/handlerMensajes.js";
import { validarForm } from "./handler/Validateforms.js";
import { menuDropdown, updateIcon } from "./iconosLogica/iconos.js";
import { createProductForm, infoResponse, urlBase } from "./variables/variables.js";

/**
 * post.html - Alta de producto.
 * Toma los datos del formulario, los valida en el navegador y los envía a
 * POST /api/products. La API vuelve a validar: esta validación es solo para
 * darle feedback rápido al usuario.
 */

// Este script corre en el navegador. fetch hace el pedido HTTP sin recargar la página
createProductForm.addEventListener("submit", async event => {

    // Evita que el form recargue la página
    event.preventDefault(); 


    // FormData lee los inputs del form por su atributo name
    const formData = new FormData(event.target);
    console.log(formData); 


    // FormData entrega todo como string; la API espera price y active como números
    const formObj = Object.fromEntries(formData.entries());
    formObj.name = formObj.name.trim();
    formObj.price = Number(formObj.price);
    formObj.active = Number(formObj.active);

    const errores = validarForm(formObj);
    
    if (errores.length > 0) {
        mostrarListaErrores(errores);
        return;
    }
    
    try {
        // fetch solo falla por red; un 400/500 se detecta con response.ok
        const response = await fetch(`${urlBase}/api/products`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formObj)
        });
        console.log(response);
        
        
        const data = await response.json();
        
        if (!response.ok) {
            console.log(data.listaErrores);
            mostrarMensaje("error", data.message, infoResponse);
            return;
        }   

        let mensajeExito = `${data.message} con id ${data.productId}`;
        mostrarMensaje("exito", mensajeExito, infoResponse); // Producto creado exitosamente

    } catch (error) {
        console.error("Error al hacer la solicitud: ", error);
        mostrarMensaje("error", "Fallo la conexion en el servidor", infoResponse);
        return;

    }
})

updateIcon();
menuDropdown();
