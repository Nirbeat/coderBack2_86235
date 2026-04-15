import { Router, json, urlencoded } from "express";
import { userModel } from "../model/usersModel.js";
import { validatePassword } from "../utils.js";

const router = Router();

router.get("/logout", (req, res) => {
    try {
        req.session.destroy();
        res.status(200).redirect("/login");
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.use(json(), urlencoded({ extended: true }));

router.post("/register", async (req, res) => {

    try {
        const newUser = await userModel.create(req.body);
        if (newUser) res.status(201).redirect("/login");
    } catch (error) {
        console.log(error.message);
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
            if (validatePassword(password, user.password)) {
                // LIMPIAR DATOS SENSIBLES
                const userData = {
                    name: user.name,
                    email: user.email,
                    role: user.role
                }
                req.session.user = userData;
                res.status(200).redirect("/profile");
            } else {
                res.status(401).json({ message: "credenciales inválidas" });
            }
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


export default router;