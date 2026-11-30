// Genera el ticket en PDF con jsPDF (librería cargada por CDN en cliente.html) y registra la venta en la API.
// OJO: cliente.js y pdf.js se importan entre sí (dependencia circular). Funciona porque se usan recién cuando se llama a las funciones
import { getCarrito, urlBase } from "../cliente.js";


export const imprimirTicket = () => {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    const carrito = getCarrito();
    const nombre = sessionStorage.getItem('nombre') || 'Cliente';

    const idsProductos = [];
    const fecha = new Date();

    // Intl.DateTimeFormat con 'sv-SE' da el formato AAAA-MM-DD HH:mm:ss (el que acepta MySQL), en hora de Argentina
    const fechaArg = new Intl.DateTimeFormat("sv-SE", {
        timeZone: "America/Argentina/Buenos_Aires",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hourCycle: "h23"
    }).format(fecha);

    const total = carrito.reduce(
        (acc, p) => acc + (Number(p.price) * p.cantidad), 0
    );

    // jsPDF dibuja con coordenadas en mm: y va bajando a medida que se agregan elementos
    // Configuración visual
    const ancho = 190;
    const margen = 10;
    let y = 15;

    // Fondo del encabezado
    doc.setFillColor(35, 45, 55);
    doc.roundedRect(margen, y, ancho, 38, 3, 3, 'F');

    // Nombre del comercio
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(19);
    doc.text("AUTOSERVICIO", 105, y + 12, { align: "center" });

    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text("BEBIDAS Y SNACKS", 105, y + 19, { align: "center" });

    doc.setFontSize(8);
    doc.text("COMPROBANTE DE COMPRA", 105, y + 29, { align: "center" });

    // Datos de compra
    y += 48;

    doc.setTextColor(50, 50, 50);
    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.text("DATOS DE LA COMPRA", margen, y);

    y += 7;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text(`Cliente: ${nombre}`, margen, y);
    y += 6;
    doc.text(`Fecha: ${fechaArg.replace('T', ' ')}`, margen, y);

    // Separador
    y += 8;
    doc.setDrawColor(200, 200, 200);
    doc.line(margen, y, 200, y);

    // Encabezado de productos
    y += 9;

    doc.setFillColor(240, 243, 246);
    doc.rect(margen, y - 6, ancho, 10, 'F');

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.text("PRODUCTO", 13, y);
    doc.text("CANT.", 130, y, { align: "center" });
    doc.text("PRECIO", 155, y, { align: "right" });
    doc.text("SUBTOTAL", 197, y, { align: "right" });

    y += 10;

    // Detalle de productos
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);

    // Una fila por producto. splitTextToSize corta los nombres largos en varias líneas
    carrito.forEach(prod => {
        idsProductos.push(prod.id);

        const subtotal = Number(prod.price) * prod.cantidad;

        // Salto de página si no hay espacio
        if (y > 265) {
            doc.addPage();
            y = 20;
        }

        doc.setTextColor(50, 50, 50);

        const nombreProducto = doc.splitTextToSize(prod.name, 95);

        doc.text(nombreProducto, 13, y);
        doc.text(String(prod.cantidad), 130, y, { align: "center" });
        doc.text(`$${Number(prod.price).toFixed(2)}`, 155, y, { align: "right" });
        doc.text(`$${subtotal.toFixed(2)}`, 197, y, { align: "right" });

        y += Math.max(nombreProducto.length * 5, 9);

        doc.setDrawColor(230, 230, 230);
        doc.line(margen, y - 3, 200, y - 3);
    });

    // Total
    y += 8;

    doc.setFillColor(35, 45, 55);
    doc.roundedRect(margen, y, ancho, 20, 3, 3, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.text("TOTAL A PAGAR", 15, y + 13);
    doc.setFontSize(15);
    doc.text(`$${total.toFixed(2)}`, 195, y + 13, { align: "right" });

    // Pie del ticket
    y += 32;

    doc.setTextColor(120, 120, 120);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text("¡Gracias por tu compra!", 105, y, { align: "center" });

    y += 6;
    doc.setFontSize(8);
    doc.text("AUTOSERVICIO BEBIDAS Y SNACKS", 105, y, { align: "center" });

    // Descargar PDF
    const nombreTicket = `${nombre}_${fechaArg}`;
    // Descarga el PDF en el navegador
    doc.save(`Ticket_${nombreTicket}.pdf`);

    //LIMPIAMOS EL CARRITO!
    localStorage.removeItem('carrito');

    // Registrar venta
    registrarVenta(total, fechaArg, idsProductos);
};


// POST /api/sales con el total, el usuario y los ids de los productos
export const registrarVenta = async (totalCarrito, fechaISO, idsProductos) => {

    try {

        const data = {
            date: fechaISO,
            total: totalCarrito,
            username: sessionStorage.getItem('nombre'),
            products: idsProductos

        }
        // Si la API responde OK se borra el nombre de la sesión y se vuelve al login
        const response = await fetch(`${urlBase}/api/sales`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        })

        const result = await response.json();
        
        if (response.ok) {
            console.log("Venta registrada", result.message);
            sessionStorage.removeItem('nombre');
            window.location.href = "index.html"
        
        } else {
            console.error(result);
            alert("Error", result.message)
        }


    } catch(err) {
        console.error("Error al enviar los datos", err);
        alert('Error al realizar la solictud')
    }
}
