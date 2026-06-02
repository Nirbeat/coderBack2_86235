import { userModel } from "../user.model.js";

class UserDAO {

    async createUser(user) {
        await userModel.create(user);
    }

    async getUser(email) {
        await userModel.findOne({ email });
    }
}

export default new UserDAO();