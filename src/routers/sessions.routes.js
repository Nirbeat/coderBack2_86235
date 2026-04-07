import { Router, json } from "express";
import { userModel } from "../model/usersModel.js";

const router = Router();

router.use(json());

router.post("/register", async (req, res) => {

    try {
        const newUser = await userModel.create(req.body);
        res.status(201).json({ message: "Usuario creado con éxito", newUser });
    } catch (error) {
        res.status(500).json({ error: "no se pudo crear el usuario" });
    }
});

router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await userModel.findOne({ email });
        if (user == null) {
            res.status(401).json({ message: "El usuario no existe" });
        }
        else {
            if (user.password == password) {
                res.status(200)
                    .cookie("user", user, {
                        maxAge: 20000,
                        httpOnly: true,
                        signed: true
                    })
                    .json({ message: "Inicio de sesión exitoso" });
            } else {
                res.status(401).json({ message: "credenciales inválidas" });
            }
        }
    } catch (error) {

    }
});

export default router;