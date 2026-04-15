import { fileURLToPath } from "url";
import { dirname } from "path";
import multer from "multer";
import bcrypt from "bcrypt";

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

// CREAR FUNCION DE HASHEO
export function hashPassword(password) {
    return bcrypt.hashSync(password, bcrypt.genSaltSync(10));
}
// CREAR FUNCION DE COMPARACION DE HASH
export function validatePassword(password, hashedPassword) {
    return bcrypt.compareSync(password, hashedPassword);
}