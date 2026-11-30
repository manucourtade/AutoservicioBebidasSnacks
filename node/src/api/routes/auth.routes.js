// Router = grupo de rutas (verbo + path + middlewares + controlador)
import { Router } from "express"
import { loginAdmin, vistaLogin, logoutAdmin } from "../controllers/auth.controllers.js"

;
const router = Router();

router.get("/login", vistaLogin)

router.post("/login", loginAdmin)

router.post("/logout", logoutAdmin)

export default router;