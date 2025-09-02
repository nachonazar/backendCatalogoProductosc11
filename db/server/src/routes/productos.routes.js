import { Router } from "express";
import { crearProducto, leerProductos, leerProductosPorId, test } from "./models/controllers/productos.controllers.js";

const router = Router();
//get, post, put, delete
router.route("/prueba").get(test);
router.route("/").get(leerProductos).post(crearProducto)
router.route("/:id").get(leerProductosPorId)
export default router;
