import passport from "passport";
import { verifyToken } from "../utils.js";

export function ensureAdmin(req, res, next) {
    if (req.user.role != "admin") {
        res.status(404).send("la pagina buscada no existe");
    } else {
        next();
    }
}

export function ensureSession(req, res, next) {
    console.log(req.user)
    if (!req.user) {
        res.status(200).redirect("/login");
    } else {
        next();
    }
}

export function ensureToken(req, res, next) {
    const { jwt } = req.cookies;
    if (!jwt) {
        res.status(401).redirect("/login");
    }
    else {
        req.user = verifyToken(jwt);
        next();
    };
}

export function passportCall(strategy) {
    return async (req, res, next) => {
        passport.authenticate(strategy, (error, user, info) => {
            // console.log(err);
            // console.log(user);
            // console.log(info);
            if (info) {
                res.status(401).json({ message: info.message })
            } if (user) {
                req.user = user;
            }
            // if (error != null) {
            //     res.status(500).json({ message: error.message });
            // }
            next();
        })
            (req, res, next)
    }
}