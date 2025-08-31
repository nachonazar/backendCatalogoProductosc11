import { Router } from "express";
import { test } from "./models/controllers/productos.controllers.js";

const router = Router();
//get, post, put, delete
router.route("/prueba").get(test);

export default router;
