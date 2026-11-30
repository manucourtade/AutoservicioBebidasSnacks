import  {Router}  from "express";
import { createAdminUser } from "../controllers/user.controllers.js";

const router = Router();


// POST /api/users (lo envía el form de crearUsuario)
router.post("/", createAdminUser)

export default router;
