import UserDAO from "../model/dao/UserDAO.js";
import { hashPassword, verifyPassword } from "../utils.js";

export async function verifyUser(user) {
    const userExists = await UserDAO.getUser(user.email);
    return verifyPassword(user.password, userExists.password);
}

export async function registerUser(user) {
    const newUser = user;
    newUser.password = hashPassword(user.password);
    return await UserDAO.createUser(newUser);
}