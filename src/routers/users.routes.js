import { Router, json } from "express";
import { userModel } from "../model/usersModel.js";
import { usersErrorHandler } from "../middlewares/users.middlewares.js";

const router = Router();

router.get("/", async (req, res, next) => {
    try {
        const users = await userModel.find({});
        res.status(200).json(users);
    } catch (error) {
        next(error);
    }
});

// MODIFICAREMOS ESTA RUTA PARA BUSCAR POR EMAIL, POR QUE?
router.get("/:uid", async (req, res, next) => {
    try {
        const requiredUser = await userModel.findById(req.params.uid).populate(["cart", "product.product"]);
        res.status(200).json(requiredUser);
    } catch (error) {
        console.log(error)
        next(error);
    }
});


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

router.use(usersErrorHandler);

export default router;