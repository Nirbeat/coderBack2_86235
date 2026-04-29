import { Router, json } from "express";
import { userModel } from "../model/usersModel.js";
import { usersErrorHandler } from "../middlewares/users.middlewares.js"
const router = Router();

router.use(json());

// HACER LOS ENDPOINTS PARA QUE EL ADMIN MANEJE LOS USUARIOS
router.post("/", async (req, res, next) => {

    try {
        const newUser = await userModel.create(req.body);
        res.status(201).json({ message: "Usuario creado con éxito", newUser });
    } catch (error) {
        next(error);
    }
});

router.use(usersErrorHandler)
export default router;