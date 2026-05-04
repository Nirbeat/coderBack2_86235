import { Router, json, urlencoded } from "express";

export default class GenericRouter {
    constructor() {
        this.router = Router();
        this.init();
    }

    init() { }

    getRouter() {
        return this.router;
    }

    get(path, ...callbacks) {
        this.router.get(path, this.applyCallbacks(callbacks));
    }

    post(path, ...callbacks) {
        this.router.post(path, this.applyCallbacks(callbacks));
    }

    put(path, ...callbacks) {
        this.router.put(path, json(), urlencoded({ extended: true }), this.applyCallbacks(callbacks));
    }

    delete(path, ...callbacks) {
        this.router.delete(path, this.applyCallbacks(callbacks));
    }

    use(...callbacks) {
        this.router.use(this.applyCallbacks(callbacks));
    }
    applyCallbacks(callbacks) {
        return callbacks.map(callback => async (...params) => {
            await callback.apply(this, params);
        });
    }
}