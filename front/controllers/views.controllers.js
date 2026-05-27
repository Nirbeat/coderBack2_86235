import { root } from "../utils.js";

export async function renderProducts(req, res, next) {
    try {
        res.sendFile(root + "/views/index.html");
    } catch (error) {
        next(error);
    }
}

export async function renderNotFound(error, req, res, next) {
    res.status(404).sendFile(root + "/views/not-found.html");
}