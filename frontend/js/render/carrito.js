// Funciones que dibujan HTML en el DOM (carrito, cards de productos) + modo oscuro y mensajes.
// export = otros módulos lo importan (type="module")
export const renderCarrito = () => {
    const listaCarrito = document.getElementById('lista-carrito');
    const carritoGuardado = JSON.parse(localStorage.getItem('carrito')) || [];

    // usamos map para transformar cada producto del carrito en este bloque html xq solamente
    // obtenemos el carrito del localstorage y no lo seteamos/modificamos!

    listaCarrito.innerHTML = carritoGuardado.map(prod => `
        <li class="item-carrito" data-id="${prod.id}">

            <h5 class="carrito-h5">${prod.name}</h5>
            <p class="carrito-p">$ ${prod.price * prod.cantidad}</p>
            <div class="carrito-btns">
                <button class="restar-stock">-</button>
                <span class="carrito-span">${prod.cantidad}</span>
                <button class="sumar-stock">+</button>
            </div>
        
        </li>
    `).join('');
        // join para que se separen por un string vacio y no por una coma ,
};

// Abre/cierra el panel del carrito (toggle de una clase CSS) y lo vuelve a dibujar
export const mostrarCarrito = () => {
    const logoCarrito = document.getElementById('carrito-logo');
    const pantallaCarrito = document.querySelector('.pantalla-carrito');

    logoCarrito.addEventListener('click', () => {
        pantallaCarrito.classList.toggle('pantalla-carrito-active');
        renderCarrito();
    })
}

// Devuelve el HTML de una card. data-* guarda datos en el elemento para leerlos después con dataset
export const cardProducto = prod => `
    <div class="card-producto-cliente"
        data-id="${prod.id}"
        data-name="${prod.name.toLowerCase()}"
        data-prod="${JSON.stringify({ ...prod, cantidad: 1 })}">

        <div class="card-img">
            <img src="${prod.image}" alt="${prod.name}">
        </div>

        <div class="card-texto">
            <h4 class="card-name">${prod.name}</h4>
            <p class="card-price">$ ${prod.price}</p>
            <button class="btn-crear btn-carrito">Agregar al carrito</button>
        </div>
    </div>
`;
// Arma todas las cards juntas y las inserta de una sola vez (innerHTML)
export const renderProductos = (productos) => {
    const contenedorCliente = document.querySelector('.contenedor-cliente');
    let htmlProducto = ""
    productos.forEach(prod => {
        htmlProducto += cardProducto(prod);
    })
    contenedorCliente.innerHTML = htmlProducto;
}


const sunIcon = `<svg xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 0 24 24" width="24"><rect fill="none" height="24" width="24"/><path fill="black" d="M12,3c-4.97,0-9,4.03-9,9s4.03,9,9,9s9-4.03,9-9c0-0.46-0.04-0.92-0.1-1.36c-0.98,1.37-2.58,2.26-4.4,2.26 c-2.98,0-5.4-2.42-5.4-5.4c0-1.81,0.89-3.42,2.26-4.4C12.92,3.04,12.46,3,12,3L12,3z"/></svg>`;
const moonIcon = `<svg xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 0 24 24" width="24"><rect fill="none" height="24" width="24"/><path d="M12,7c-2.76,0-5,2.24-5,5s2.24,5,5,5s5-2.24,5-5S14.76,7,12,7L12,7z M2,13l2,0c0.55,0,1-0.45,1-1s-0.45-1-1-1l-2,0 c-0.55,0-1,0.45-1,1S1.45,13,2,13z M20,13l2,0c0.55,0,1-0.45,1-1s-0.45-1-1-1l-2,0c-0.55,0-1,0.45-1,1S19.45,13,20,13z M11,2v2 c0,0.55,0.45,1,1,1s1-0.45,1-1V2c0-0.55-0.45-1-1-1S11,1.45,11,2z M11,20v2c0,0.55,0.45,1,1,1s1-0.45,1-1v-2c0-0.55-0.45-1-1-1 C11.45,19,11,19.45,11,20z M5.99,4.58c-0.39-0.39-1.03-0.39-1.41,0c-0.39,0.39-0.39,1.03,0,1.41l1.06,1.06 c0.39,0.39,1.03,0.39,1.41,0s0.39-1.03,0-1.41L5.99,4.58z M18.36,16.95c-0.39-0.39-1.03-0.39-1.41,0c-0.39,0.39-0.39,1.03,0,1.41 l1.06,1.06c0.39,0.39,1.03,0.39,1.41,0c0.39-0.39,0.39-1.03,0-1.41L18.36,16.95z M19.42,5.99c0.39-0.39,0.39-1.03,0-1.41 c-0.39-0.39-1.03-0.39-1.41,0l-1.06,1.06c-0.39,0.39-0.39,1.03,0,1.41s1.03,0.39,1.41,0L19.42,5.99z M7.05,18.36 c0.39-0.39,0.39-1.03,0-1.41c-0.39-0.39-1.03-0.39-1.41,0l-1.06,1.06c-0.39,0.39-0.39,1.03,0,1.41s1.03,0.39,1.41,0L7.05,18.36z"/></svg>`;

// Muestra el ícono del modo al que se puede cambiar (luna en claro, sol en oscuro)
export function updateIcon() {
    const isDark = document.body.classList.contains('dark-mode');
    buttonDark.innerHTML = isDark ? sunIcon : moonIcon;
}

// Corre al importar el módulo: registra el click del botón de modo oscuro (clase dark-mode en el body)
const buttonDark = document.getElementById('icon-mode');
buttonDark.addEventListener('click', () => {
    document.querySelector('footer').classList.toggle('footer-dark');
    document.body.classList.toggle('dark-mode');
    updateIcon();
});

// Ícono SVG que acompaña a los mensajes de éxito/error
const iconoInfo = `
<svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="100" height="100" viewBox="0 0 128 128">
<path fill="white" d="M 64 6 C 32 6 6 32 6 64 C 6 96 32 122 64 122 C 96 122 122 96 122 64 C 122 32 96 6 64 6 z M 64 12 C 92.7 12 116 35.3 116 64 C 116 92.7 92.7 116 64 116 C 35.3 116 12 92.7 12 64 C 12 35.3 35.3 12 64 12 z M 64 38 C 62.3 38 61 39.3 61 41 L 61 46 C 61 47.7 62.3 49 64 49 C 65.7 49 67 47.7 67 46 L 67 41 C 67 39.3 65.7 38 64 38 z M 64 58 C 62.3 58 61 59.3 61 61 L 61 87 C 61 88.7 62.3 90 64 90 C 65.7 90 67 88.7 67 87 L 67 61 C 67 59.3 65.7 58 64 58 z"></path>
</svg>`


// tipo = "exito" | "error": coincide con la clase CSS que le da el color al mensaje
export const mostrarMensaje = (tipo, message, contenedor) => {
    contenedor.innerHTML = `<p class="mensaje ${tipo}">${iconoInfo} ${message}</p>`
}