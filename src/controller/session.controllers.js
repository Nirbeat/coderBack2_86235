import { registerUser, verifyUser } from "../services/session.services.js";

export async function login(req, res, next) {
    try {
        if (verifyUser(req.body)) res.json({ message: "logueado exitosamene" })
        else res.json({ message: "credenciales invalidas" });
    } catch (error) {
        next(error);
    }
}

export async function register(req, res, next) {

    try {
        const newUser = await registerUser(req.body);
        res.json(newUser);
    } catch (error) {
        next(error);
    }
}