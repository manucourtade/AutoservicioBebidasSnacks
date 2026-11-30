// Páginas del panel (/dashboard). Todas pasan primero por requireLogin
import { Router } from "express"
import { vistaActualizar, vistaCrear, vistaCrearUsuario, vistaEliminar, vistaPrincipal } from "../controllers/view.controllers.js";
import { requireLogin } from "../middlewares/middlewares.js";

const router = Router();

router.get("/", requireLogin ,vistaPrincipal)

router.get("/crear", requireLogin ,vistaCrear)

router.get("/actualizar", requireLogin ,vistaActualizar)

router.get("/eliminar", requireLogin ,vistaEliminar)

// Sin requireLogin: es el registro
router.get("/crearUsuario", vistaCrearUsuario)

export default router;
