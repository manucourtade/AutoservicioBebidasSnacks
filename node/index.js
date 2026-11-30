// index.js: punto de entrada. Crea la app Express, registra los middlewares y monta las rutas.
// Flujo de un request: routes -> middlewares (validan) -> controllers (lógica HTTP) -> models (SQL) -> MySQL.
// Dos partes: API REST (devuelve JSON: /api/...) y vistas HTML renderizadas en el server con EJS (/dashboard, /login).

import express from "express";
import cors from "cors";
import environments from "./src/api/config/environments.js";
import { loggerURL} from "./src/api/middlewares/middlewares.js";
import {authRoutes, clienteRoutes, productRoutes, viewRoutes, userRoutes, saleRoutes, exportRoutes} from "./src/api/routes/index.js";
import { join, __dirname } from "./src/api/utils/utils.js";
import session  from "express-session";

const app = express();
const {port, session_key} = environments;
const puerto = environments.port;
// EJS: motor de plantillas, arma el HTML en el servidor (SSR)
app.set("view engine", "ejs")
app.set("views", join(__dirname, "src/views"))


// Middleware = función (req, res, next). Los app.use corren en este orden para cada request.
// static: sirve css, js del front e imágenes tal cual
app.use(express.static(join(__dirname, "src/public"))) // Para servir archivos estaticos    

// El frontend se sirve desde otro origen (otro puerto), sin CORS el navegador bloquea los fetch
app.use(cors());

// Logger: registra cada request para poder seguir qué pega el frontend
app.use(loggerURL);


// Parsea el body JSON y lo deja disponible en req.body (necesario para POST y PUT)
app.use(express.json());

// PARSEAR INFORMACION DEL FORM HTML
app.use(express.urlencoded({extended: true}));


// Sesión: el server guarda quién está logueado y le manda al navegador una cookie con el id.
// secret = clave para firmar la cookie. Se guarda en memoria (se pierde al reiniciar)
app.use(session({
    secret: session_key,
    resave: false,
    saveUninitialized: true
}));

// Cada router cuelga de un prefijo: /api/products + /:id -> /api/products/:id
app.use("/api/products", productRoutes);

app.use("/api/users", userRoutes);


app.use("/api/sales", saleRoutes);

// Rutas vistas
app.use("/dashboard", viewRoutes);

app.use("/", authRoutes)

app.use("/", clienteRoutes);

app.use("/export", exportRoutes)

app.get("/", (req, res) => {
    res.redirect("/dashboard");
})


// Levanta el servidor en el puerto del .env
app.listen(puerto, () => {
    console.log(`Servidor corriendo en https://autoserviciomc.onrender.com/`)
});
