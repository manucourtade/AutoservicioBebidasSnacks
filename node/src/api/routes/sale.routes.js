import  {Router}  from "express";
import { createSale } from "../controllers/sale.controllers.js";


const router = Router();

// POST /api/sales
router.post("/", createSale)

export default router;