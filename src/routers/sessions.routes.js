import { Router, json, urlencoded } from "express";
import passport from "passport";
import { sessionsErrorHandler } from "../middlewares/auth.middlewares.js"
import { googleLoginSuccessHandler, logout, loginSuccessHandler, githubLoginSuccessHandler } from "../controllers/sessions.controllers.js";

const router = Router();

const callbackConfig = {
    session: false,
    failureRedirect: "/session-failed"
};

router.get("/logout", logout);

router.get("/github-login",
    passport.authenticate("github", callbackConfig),
    githubLoginSuccessHandler
);

router.get("/google",
    passport.authenticate("google", { ...callbackConfig, scope: ["email"] }),
    googleLoginSuccessHandler
);

router.use(json(), urlencoded({ extended: true }));

router.post("/register",
    passport.authenticate("register", { ...callbackConfig, successRedirect: "/profile" })
);

router.post("/login",
    passport.authenticate("login", callbackConfig),
    loginSuccessHandler
);

router.use(sessionsErrorHandler);

export default router;