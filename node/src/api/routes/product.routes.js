// Rutas REST de productos (montadas en /api/products). Los middlewares corren en orden antes del controlador
import  {Router}  from "express";
import { validateId, validateProduct } from "../middlewares/middlewares.js";
import { deleteById, getAllProducts, getById, postProduct, putProduct } from "../controllers/product.controllers.js";

const router = Router();


// GET ALL
router.get("/", getAllProducts);

// GET BY ID
router.get("/:id",validateId ,getById)


// DELETE by id
router.delete("/:id",validateId , deleteById);


// POST
router.post("/",validateProduct , postProduct);


// PUT BY ID
// Es un reemplazo completo: por eso validateProduct exige todos los campos
router.put("/:id", [validateId, validateProduct], putProduct)


export default  router;
