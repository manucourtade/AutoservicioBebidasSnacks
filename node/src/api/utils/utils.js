//Logica para trabajar con archivos y rutas de projectos, ruta que sirva a un css, imagen
// sintaxis ESM type Module

import {join} from "path";


// En ESM no existe __dirname: se arma a mano (raíz del proyecto)
const __dirname = join(import.meta.dirname , "../../../"); //Salimos de utils, api, src para apuntar a la raiz de nuestro servidor   

export {
    __dirname,
    join
}