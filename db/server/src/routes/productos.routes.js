import { Router } from "express";
import { borrarProductoPorId, crearProducto, leerProductos, leerProductosPorId, test } from "./models/controllers/productos.controllers.js";

const router = Router();
//get, post, put, delete solicitud, request
router.route("/prueba").get(test);
router.route("/").get(leerProductos).post(crearProducto)
router.route("/:id").get(leerProductosPorId).delete(borrarProductoPorId)
export default router;
