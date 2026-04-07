import { Router, json } from "express";
import { userModel } from "../model/usersModel.js";

const router = Router();

router.use(json());
// aca irian todos los endpoints
router.post("/", async (req, res) => {

    try {
        const newUser = await userModel.create(req.body);
        res.status(201).json({ message: "Usuario creado con éxito", newUser });
    } catch (error) {
        res.status(500).json({ error: "no se pudo crear el usuario" });
    }
});

export default router;