// Pantalla de ingreso: pide el nombre del cliente y lo guarda para la pantalla principal
import {updateIcon, mostrarMensaje} from "./render/carrito.js";

const infoResponse = document.querySelector('.info-response');

const validarNombre = () => {
    const formCliente = document.querySelector('.formCliente');
    
    // preventDefault evita que el form recargue la página
    formCliente.addEventListener('submit', e => {
        e.preventDefault();
        const input = document.getElementById('nombreCliente').value.trim();


        // Validación simple del lado del cliente
        if (input.length <= 2) {
            mostrarMensaje("error", "Debe ingresar un nombre", infoResponse);
            return;
        }
        
        sessionStorage.setItem('nombre', input); // GUARDA SU NOMBRE PARA EL PROX HTML
        window.location.href = "cliente.html"; // REDIRIJE HACIA EL OTRO HTML PRINCIPAL
    })
    
}

// init agrupa lo que se ejecuta al cargar la página
const init = () => {
    validarNombre();
    updateIcon();
}

init();