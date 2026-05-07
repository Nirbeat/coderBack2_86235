import { Router, json } from "express";
import { usersErrorHandler } from "../middlewares/users.middlewares.js";
import { getAllUsers, getUserById, createUser } from "../controllers/users.controllers.js";

const router = Router();

router.get("/", getAllUsers);

// MODIFICAREMOS ESTA RUTA PARA BUSCAR POR EMAIL, POR QUE?
router.get("/:uid", getUserById);
router.use(json());
router.post("/", createUser);
router.use(usersErrorHandler);

export default router;