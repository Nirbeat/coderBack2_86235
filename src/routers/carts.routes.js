import { Router } from "express";
import { getCartById, createCart, addProductToCart, deleteProductFromCart } from "../controllers/carts.controllers.js";

const router = Router();

router.get("/:cid", getCartById);
router.post("/", createCart);
router.post("/:cid/product/:pid", addProductToCart);
router.delete("/:cid/product/:pid", deleteProductFromCart);

export default router;