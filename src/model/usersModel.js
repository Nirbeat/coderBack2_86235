import { Schema, model } from "mongoose";

const userSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        unique: true,
        required: true
        // BUSCAR COMO VALIDAR EL FORMATO DEL MAIL
    },
    password: {
        type: String,
        required: true
    }
});

export const userModel = model("user", userSchema);