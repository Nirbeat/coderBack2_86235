import GenericRouter from "./Router.js";
import { userModel } from "../../model/usersModel.js";

class UsersRouter extends GenericRouter {
    init() {
        this.get("/", async (req, res, next) => {
            try {
                const users = await userModel.find({});
                res.status(200).json(users);
            } catch (error) {
                next(error);
            }
        });

        this.get("/:uid", async (req, res, next) => {
            try {
                const requiredUser = await userModel.findById(req.params.uid).populate(["cart", "product.product"]);
                res.status(200).json(requiredUser);
            } catch (error) {
                console.log(error)
                next(error);
            }
        });

        this.post("/", async (req, res, next) => {

            try {
                const newUser = await userModel.create(req.body);
                res.status(201).json({ message: "Usuario creado con éxito", newUser });
            } catch (error) {
                next(error);
            }
        });
    }
}

export default new UsersRouter();