import bcrypt from "bcrypt";

export function verifyPassword(password, hash) {
    return bcrypt.compareSync(password, hash);
}

export function hashPassword(password) {
    return bcrypt.hashSync(password, bcrypt.genSaltSync(10));
}