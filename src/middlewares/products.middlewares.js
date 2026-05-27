import { Types } from "mongoose";

export async function validateParamProductId(req, res, next, value) {
    if (!Types.ObjectId.isValid(value)) {
        next(new Error("el parametro no corresponde a un ObjectId"))
    }
    else next();
}

export function productsErrorHandler(error, req, res, next) {
    console.log(error)
    res.status(500).json({ message: error.message });
}

export function contentTypeStrategy(req, res, next) {
    if (req.headers["content-type"] == "multipart/form-data; boundary=----WebKitFormBoundaryddDE67lp4gvR7fzQ") {
        if (req.body.status == "on") {
            req.body.status = true;
        } else {
            req.body.status = false;
        }
        req.body.thumbnails = req.files.map(file => file.path);
    }
    next();
}