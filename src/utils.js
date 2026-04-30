import { fileURLToPath } from "url";
import { dirname } from "path";
import { env } from "process";
import multer from "multer";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const filename = fileURLToPath(import.meta.url);
export const __dirname = dirname(filename);

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, __dirname + "/public/images")
    },
    filename: (req, file, cb) => {
        cb(null, file.originalname)
    }
});

export const uploader = multer({ storage });

export function hashPassword(password) {
    return bcrypt.hashSync(password, bcrypt.genSaltSync(10));
}

export function validatePassword(password, hashedPassword) {
    return bcrypt.compareSync(password, hashedPassword);
}

export function generateToken(user) {
    return jwt.sign(user, env.JWT_SECRET, { expiresIn: 60 });
}

export function verifyToken(token) {
    return jwt.verify(token, env.JWT_SECRET);
}

export function cookieExtractor(req) {
    return req.cookies.jwt;
}