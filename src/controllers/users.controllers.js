import { userModel } from "../model/usersModel.js";

export async function getAllUsers(req, res, next) {
    try {
        const users = await userModel.find({}).populate("cart");
        res.status(200).json(users);
    } catch (error) {
        next(error);
    }
}

export async function getUserById(req, res, next) {
    try {
        const requiredUser = await userModel.findById(req.params.uid).populate(["cart", "product.product"]);
        res.status(200).json(requiredUser);
    } catch (error) {
        console.log(error)
        next(error);
    }
}

export async function createUser(req, res, next) {
    try {
        const newUser = await userModel.create(req.body);
        res.status(201).json({ message: "Usuario creado con éxito", newUser });
    } catch (error) {
        next(error);
    }
}