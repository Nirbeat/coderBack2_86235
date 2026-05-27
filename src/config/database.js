import { connect } from "mongoose";
import { env } from "./env.js";

export class MongoSingleton {
    static #instance;

    constructor() {
        connect(env.MONGO_URL)
            .then(() => console.log("conectado a DB"));
    }
    static getInstance() {
        if (this.#instance) {
            console.log("ya esta conectado");
            return this.#instance;
        } else {
            this.#instance = new MongoSingleton();
            return this.#instance;
        }
    }
}