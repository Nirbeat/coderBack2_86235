import { Router, json, urlencoded } from "express";
import passport from "passport";
import { generateToken } from "../utils.js";
import { sessionsErrorHandler } from "../middlewares/auth.middlewares.js"

const router = Router();

router.get("/logout", (req, res, next) => {
    try {
        res.status(200).clearCookie("jwt").redirect("/login");
    } catch (error) {
        next(error);
    }
});

router.get("/github-login",
    passport.authenticate("github", {
        failureRedirect: "/login-failed",
        session: false
    }),
    async (req, res, next) => {
        try {
            req.user = {
                name: req.user.name,
                email: req.user.email,
                role: req.user.role
            }

            const token = generateToken(req.user);
            res.status(200).cookie("jwt", token, { maxAge: 60000 }).redirect("/profile");
        } catch (error) {
            next(error);
        }
    });

router.get("/google",
    passport.authenticate("google", {
        session: false,
        scope: ["email"]
    }),
    async (req, res, next) => {
        try {
            req.user = {
                name: req.user.name,
                email: req.user.email,
                role: req.user.role
            }

            const token = generateToken(req.user);
            res.status(200).cookie("jwt", token, { maxAge: 60000 }).redirect("/profile");
        } catch (error) {
            next(error);
        }
    });

router.use(json(), urlencoded({ extended: true }));

router.post("/register", passport.authenticate("register",
    {
        session: false,
        failureRedirect: "/session-failed",
        successRedirect: "/profile"
    })
);

router.post("/login",
    passport.authenticate("login",
        {
            failureRedirect: "/login-failed",
            session: false
        }),
    async (req, res, next) => {
        try {
            req.user = {
                name: req.user.name,
                email: req.user.email,
                role: req.user.role
            }

            const token = generateToken(req.user);
            res.status(200).cookie("jwt", token, { maxAge: 60000 }).redirect("/profile");
        } catch (error) {
            next(error);
        }
    }
);

router.use(sessionsErrorHandler);

export default router;