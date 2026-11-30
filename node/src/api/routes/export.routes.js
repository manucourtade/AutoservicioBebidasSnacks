import  {Router}  from "express";
import { excelProducts } from "../controllers/export.controllers.js";

const router = Router();

// GET /export/products
router.get("/products", excelProducts);

export default router;