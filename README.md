# Autoservicio 2026

Aplicación web para administrar el catálogo de productos de un autoservicio, orientado a bebidas y snacks. Permite consultar productos y realizar operaciones de alta, modificación y eliminación mediante una API REST.

**Autores:** Manuel Courtade y Franco Vilas.

## Funcionalidades

- Listado de productos almacenados en MySQL.
- Búsqueda en el listado por prefijo del ID o del nombre.
- Alta de productos con nombre, imagen, categoría, precio y disponibilidad.
- Consulta y modificación de productos existentes por ID.
- Eliminación de productos con confirmación previa.
- Validaciones tanto en el frontend como en el backend.
- Mensajes de respuesta para operaciones correctas y errores.
- Interfaz adaptable a distintos tamaños de pantalla y modo oscuro.

## Tecnologías

| Área | Tecnologías |
|---|---|
| Backend | Node.js, Express 5 |
| Base de datos | MySQL, `mysql2` con API de promesas |
| Vistas | EJS, HTML |
| Frontend | JavaScript vanilla con módulos ES, CSS |
| Configuración | `dotenv` |

## Estructura del proyecto

```text
.
├── node/
   ├── index.js                   # Inicialización de Express y rutas de páginas
   ├── package.json
   └── src/
       ├── api/
       │   ├── config/             # Variables de entorno
       │   ├── controllers/        # Lógica de los endpoints
       │   ├── database/           # Pool de conexiones MySQL
       │   ├── middlewares/        # Logger y validaciones
       │   ├── models/             # Consultas SQL
       │   ├── routes/             # Rutas de la API
       │   └── utils/
       ├── public/
       │   ├── assets/
       │   ├── css/
       │   └── js/
       └── views/                  # Vistas EJS del dashboard

```

> **Nota:** al ejecutar el servidor, Express utiliza las vistas de `node/src/views` y los recursos de `node/src/public`. La carpeta `vistas/` contiene otra copia del frontend y no está conectada a las rutas actuales del servidor. Para evitar mantener dos versiones distintas, conviene definir cuál se conserva y retirar la copia que ya no se utilice.

## Requisitos

- Node.js **20.11 o superior**.
- npm.
- MySQL en ejecución y una base de datos accesible.

La versión mínima de Node.js se debe a que el proyecto utiliza `import.meta.dirname`.

## Configuración de la base de datos

El backend espera una tabla llamada `products`. El repositorio no incluye un script de creación de la base ni una migración. El siguiente esquema es una propuesta compatible con los campos y validaciones que utiliza el código; adaptalo si ya tenés una tabla creada.

```sql
CREATE DATABASE IF NOT EXISTS autoservicio;
USE autoservicio;

CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    image VARCHAR(2048) NOT NULL,
    category ENUM('drink', 'snack') NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    active TINYINT(1) NOT NULL DEFAULT 1
);
```

### Variables de entorno

Crear el archivo `node/.env`:

```env
PORT=3000
HOST=127.0.0.1
DB_NAME=autoservicio
DB_USER=root
DB_PASSWORD=tu_password
```

**Importante sobre la configuración actual:** `node/src/api/config/environments.js` lee `HOST` para el host de MySQL. No lee `DB_HOST` ni `DB_PORT`, aunque esos nombres aparezcan en el archivo `.env` incluido en el ZIP. Si tu configuración usa `DB_HOST`, tenés que adaptar `environments.js` para leer esa variable; si necesitás un puerto de MySQL distinto del predeterminado, también tenés que agregar `DB_PORT` a la configuración del pool en `node/src/api/database/db.js`.

No publiques `node/.env` ni subas credenciales al repositorio. Usá un archivo `.env.example` con valores ficticios para documentar las variables necesarias.

## Instalación y ejecución

Desde la raíz del repositorio:

```bash
cd node
npm install
npm run dev
```

El script `dev` inicia el servidor con `node --watch index.js`.

Con `PORT=3000`, abrir el dashboard en:

```text
http://localhost:3000/dashboard
```

## Pantallas del sistema

| Ruta | Descripción |
|---|---|
| `/dashboard` | Lista los productos y permite buscarlos por ID o nombre. |
| `/dashboard/crear` | Formulario para dar de alta un producto. |
| `/dashboard/actualizar` | Busca un producto por ID y permite modificar sus campos. |
| `/dashboard/eliminar` | Busca un producto por ID y permite eliminarlo luego de confirmar. |

La vista `login.ejs` existe como maqueta, pero actualmente no hay una ruta que la exponga ni lógica de autenticación conectada al backend. No debe considerarse un inicio de sesión funcional.

## API REST

Todas las rutas de productos utilizan la base:

```text
http://localhost:3000/api/products
```

| Método | Endpoint | Descripción | Respuestas principales |
|---|---|---|---|
| `GET` | `/api/products` | Obtiene todos los productos. | `200` con `payload` (puede ser un array vacío), `500`. |
| `GET` | `/api/products/:id` | Obtiene un producto por ID. | `200` con `payload`, `400` si el ID no es válido, `404` si no existe, `500`. |
| `POST` | `/api/products` | Crea un producto. | `201` con el ID creado, `400` si los datos no validan, `500`. |
| `PUT` | `/api/products/:id` | Reemplaza los campos del producto indicado. | `200`, `400`, `404`, `500`. Requiere enviar todos los campos. |
| `DELETE` | `/api/products/:id` | Elimina un producto por ID. | `200`, `400`, `404`, `500`. |

### Ejemplo de cuerpo para crear o modificar un producto

```json
{
  "name": "Papas clásicas 85 g",
  "image": "https://ejemplo.com/papas.png",
  "category": "snack",
  "price": 1500,
  "active": 1
}
```

Reglas principales de validación:

- `name`: texto de al menos dos caracteres.
- `image`: cadena de texto.
- `category`: `drink` o `snack`.
- `price`: número mayor que cero.
- `active`: `true`, `false`, `1` o `0`.

Las consultas SQL del modelo utilizan parámetros (`?`) para los valores recibidos, en lugar de concatenarlos directamente en las sentencias.

### Pruebas rápidas con curl

Obtener todos los productos:

```bash
curl http://localhost:3000/api/products
```

Obtener un producto:

```bash
curl http://localhost:3000/api/products/1
```

Crear un producto:

```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Papas clásicas 85 g","image":"https://ejemplo.com/papas.png","category":"snack","price":1500,"active":1}'
```

Modificar un producto (se deben enviar todos los campos):

```bash
curl -X PUT http://localhost:3000/api/products/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Papas clásicas 85 g","image":"https://ejemplo.com/papas.png","category":"snack","price":1600,"active":1}'
```

Eliminar un producto:

```bash
curl -X DELETE http://localhost:3000/api/products/1
```

## Consideraciones y mejoras pendientes

- El frontend utiliza actualmente `http://localhost:3000` como URL base en sus solicitudes. Para desplegar la aplicación o servirla desde otro host/puerto, conviene usar rutas relativas como `/api/products`.
- El login es solamente una maqueta: no hay autenticación ni autorización para proteger las operaciones de administración.
- CORS está habilitado sin restringir orígenes. En un entorno publicado debería limitarse a los dominios autorizados.
- Parte del HTML se construye con `innerHTML` usando datos de productos. Para evitar inyección de HTML, es preferible renderizar los valores de texto con `textContent` y validar los atributos/URLs.
- El proyecto todavía no tiene pruebas automatizadas ni un script de inicialización de base de datos.
