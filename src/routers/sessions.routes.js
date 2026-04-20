import { Router, json, urlencoded } from "express";
import { userModel } from "../model/usersModel.js";
import { validatePassword } from "../utils.js";
import passport from "passport";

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

router.post("/register", passport.authenticate("register",
    {
        session: true,
        failureRedirect: "/session-failed",
        successRedirect: "/profile"
    })
    //     async (req, res) => {

    //     try {
    //         const userExist = await userModel.findOne({ email: req.body.email })
    //         if (userExist = null) {
    //             const newUser = await userModel.create(req.body);
    //             if (newUser) res.status(201).redirect("/login");
    //         } else {
    //             res.status(400).send("ya existe un usuario con esa cuenta")
    //         }
    //     } catch (error) {
    //         console.log(error.message);
    //         res.status(500).json({ error: "no se pudo crear el usuario" });
    //     }
    // }
);

router.post("/login",
    passport.authenticate("login",
        {
            successRedirect: "/profile",
            failureRedirect: "/login-failed",
            session: true
        })
    //     async (req, res) => {
    //     try {
    //         const { email, password } = req.body;
    //         const user = await userModel.findOne({ email });
    //         if (user == null) {
    //             res.status(401).json({ message: "El usuario no existe" });
    //         }
    //         else {
    //             if (validatePassword(password, user.password)) {
    //                 // LIMPIAR DATOS SENSIBLES
    //                 const userData = {
    //                     name: user.name,
    //                     email: user.email,
    //                     role: user.role
    //                 }
    //                 req.user = userData;
    //                 res.status(200).redirect("/profile");
    //             } else {
    //                 res.status(401).json({ message: "credenciales inválidas" });
    //             }
    //         }
    //     } catch (error) {
    //         res.status(500).json({ error: error.message });
    //     }
    // }
);


export default router;