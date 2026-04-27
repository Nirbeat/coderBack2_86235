import { Router, json, urlencoded } from "express";
import passport from "passport";
import { generateToken } from "../utils.js";

const router = Router();

// AHORA QUE NO HAY SESIONES, HAY QUE MODIFICAR ESTO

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
);

router.post("/login",
    passport.authenticate("login",
        {
            // successRedirect: "/profile",
            failureRedirect: "/login-failed",
            session: false
        }),
    async (req, res) => {
        try {
            req.user = {
                name: req.user.name,
                email: req.user.email,
                role: req.user.role
            }

            const token = generateToken(req.user);
            res.status(200).cookie("jwt", token, { maxAge: 60000 }).redirect("/profile");
        } catch (error) {
            console.log(error);
        }
    }
);

router.get("/github-login",
    passport.authenticate("github", {
        successRedirect: "/profile",
        failureRedirect: "/login-failed",
        session: true
    }));

router.get("/google",
    passport.authenticate("google", {
        session: false, scope: ["email"]
    }))

export default router;