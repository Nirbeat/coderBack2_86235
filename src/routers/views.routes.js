import { Router } from "express";
import { ensureAdmin } from "../middlewares/auth.middlewares.js";
import passport from "passport";
import { renderRegister, renderLogin, renderProducts, renderProductForm, renderProfile, renderSessionFailed, renderNotFound } from "../controllers/views.controllers.js";
const router = Router();

router.get("/register", renderRegister);

router.get("/login", renderLogin);

router.use(passport.authenticate("jwt", {
    session: false,
    failureRedirect: "/login"
}));
router.get("/products", renderProducts);

// QUIZAS SE PODRIAN AISLAR LAS RUTAS DE VISTA DE ADMIN
router.get("/admin/create-product", ensureAdmin, renderProductForm);
router.get("/profile", renderProfile);
router.get("/session-failed", renderSessionFailed);

router.use(renderNotFound);

export default router;