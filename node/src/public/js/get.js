import { mostrarMensaje } from "./handler/handlerMensajes.js";
import { menuDropdown, updateIcon } from "./iconosLogica/iconos.js";
import { infoResponse } from "./variables/variables.js";

/**
 * index.ejs - Listado de productos.
 * Las cards las renderiza EJS en el servidor.
 * Acá solo se muestran/ocultan según lo que se escribe en el buscador.
 */

const buscarProducto = () => {
    const formIdName = document.getElementById('formIdName');
    const inputProd = document.getElementById('prod');
    const cards = document.querySelectorAll('.card-producto');

    // Evita que Enter recargue la página
    formIdName.addEventListener('submit', e => e.preventDefault());

    // 'input' se dispara en cada tecla. El filtro es del lado del cliente (sin requests)
    inputProd.addEventListener('input', () => {
        const input = inputProd.value.trim().toLowerCase();

        if (input.length > 25) return;

        infoResponse.innerHTML = "";
        let visibles = 0;

        cards.forEach(card => {
            const coincide = input === ""
                || card.dataset.id.startsWith(input)
                || card.dataset.name.includes(input);

            card.style.display = coincide ? "" : "none";
            if (coincide) visibles++;
        });

        if (visibles === 0) {
            mostrarMensaje("error", `No se encontró un producto con id/nombre ${input}`, infoResponse);
        }
    });
};

menuDropdown();
updateIcon();
buscarProducto();

