// Funciones que generan HTML (template strings) para insertar en el DOM

// Devuelve el HTML del formulario con los valores actuales del producto ya cargados
// (el "selected" deja marcadas la categoría y la disponibilidad que tenía)
const formularioModificar = (producto) => {
    return `

    <form id="modifyProductForm" class="form form-fade">
    
                                        <label for="categoryProd" class="label-form">Categoria</label>
                                        <select name="category" id="categoryProd" class="input-form">
                                            <option value="snack" ${producto.category === 'snack' ? 'selected': ''}>Snack</option>
                                            <option value="drink" ${producto.category === 'drink' ? 'selected': ''}>Bebida</option>
                                        </select>
    
                                        <label for="imageProd" class="label-form">Imagen</label>
                                        <input type="text" name="image" id="imageProd" value="${producto.image}" class="input-form">    
                                        
                                        <label for="nameProd" class="label-form">Nombre</label>
                                        <input type="text" name="name" id="nameProd" value="${producto.name}" class="input-form">
    
                                        <label for="priceProd" class="label-form">Precio</label>
                                        <input type="number" name="price" id="priceProd" min="1" value="${producto.price}" class="input-form">
    
                                        <label for="activeProd" class="label-form">Disponible</label>
                                        <select name="active" id="activeProd" class="input-form">
                                            <option value="1" ${producto.active === 1 ? 'selected': ''}>Si</option>
                                            <option value="0" ${producto.active === 0 ? 'selected': ''}>No</option>
                                        </select>
    
                                        <input type="submit" value="Modificar producto" id= "confirmar-modificacion" class="btn">
    
    </form>
    `

}
// Carrito (todavía sin usar). localStorage guarda en el navegador y solo admite strings: JSON.parse / JSON.stringify
const renderCarrito = () => {
    const listaCarrito = document.getElementById('lista-carrito');
    const carritoGuardado = JSON.parse(localStorage.getItem('carrito')) || [];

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
};

const mostrarCarrito = () => {
    const logoCarrito = document.getElementById('carrito-logo');
    const pantallaCarrito = document.querySelector('.pantalla-carrito');

    logoCarrito.addEventListener('click', () => {
        pantallaCarrito.classList.toggle('pantalla-carrito-active');
        renderCarrito();
    })
}


export {
    formularioModificar, renderCarrito, mostrarCarrito
}