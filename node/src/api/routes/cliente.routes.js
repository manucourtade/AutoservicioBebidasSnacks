import  {Router}  from "express";
import { getActiveProducts } from "../controllers/product.controllers.js";

const router = Router();


// GET ALL
// Ruta pública: GET /cliente
router.get("/cliente", getActiveProducts);

export default router