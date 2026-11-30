/**
 * login.ejs
 * El form se envía directo al server (POST /login); no usa fetch.
 * Importar iconos.js alcanza para activar el modo oscuro.
 */
import { mostrarMensaje } from "./handler/handlerMensajes.js";
import { menuDropdown, updateIcon } from "./iconosLogica/iconos.js";
import { infoResponse } from "./variables/variables.js";

