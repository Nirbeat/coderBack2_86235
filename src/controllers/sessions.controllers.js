import { generateToken } from "../utils.js";

export async function logout(req, res, next) {
    try {
        res.status(200).clearCookie("jwt").redirect("/login");
    } catch (error) {
        next(error);
    }
}

export async function githubLoginSuccessHandler(req, res, next) {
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

export async function googleLoginSuccessHandler(req, res, next) {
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

export async function loginSuccessHandler(req, res, next) {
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
