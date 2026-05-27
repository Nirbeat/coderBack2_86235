import { Router } from "express";
import { renderNotFound, renderProducts } from "../controllers/views.controllers.js";
const router = Router();

router.get("/products", renderProducts);

router.use(renderNotFound);

export default router;