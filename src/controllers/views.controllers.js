export async function renderRegister(req, res, next) {
    try {

        res.render("register", {
            styles: {
                // PENSAR COMO OPTIMIZAR EL ENVIO DE LOS ESTILOS
                main: "/css/main.css"
            }
        });
    } catch (error) {
        next(error);
    }
}

export async function renderLogin(req, res, next) {
    try {
        res.render("login", {
            styles: {
                main: "/css/main.css"
            }
        });
    } catch (error) {
        next(error);
    }
}

export async function renderProducts(req, res, next) {
    try {
        const { page = 1 } = req.query;
        const { productModel } = await import("../model/productModel.js");
        const pagination = await productModel.paginate({}, {
            limit: 10,
            page: page,
            lean: true
        });

        res.status(200).render("products", {
            pagination,
            styles: {
                main: "/css/main.css",
                products: "/css/products.css"
            },
            userData: req.user
        })
    } catch (error) {
        next(error);
    }
}

export async function renderProductForm(req, res, next) {
    try {

        res.status(200).render("product-form", {
            styles: {
                main: "/css/main.css"
            },
            userData: req.user

        });

    } catch (error) {
        next(error);
    }
}

export async function renderProfile(req, res, next) {
    try {
        res.render("profile", {
            styles: {
                main: "/css/main.css"
            },
            userData: req.user
        });
    } catch (error) {
        next(error);
    }
}

export async function renderSessionFailed(req, res, next) {
    try {
        res.render("session-failed", {
            styles: {
                main: "/css/main.css"
            }
        });
    } catch (error) {
        next(error);
    }
}

export async function renderNotFound(req, res, next) {
    try {
        res.status(404).render("not-found");
    } catch (error) {
        next(error);
    }
}