import { Router } from "express";
import { productModel } from "../model/productModel.js";
const router = Router();

router.get("/register", (req, res) => {
    res.render("register", {
        styles: {
            main: "/css/main.css"
        }
    });
});

router.get("/login", (req, res) => {
    res.render("login", {
        styles: {
            main: "/css/main.css"
        }
    });
});

// ESTE MIDDLEWARE DEBERÍA EXTRAERSE A UNA CARPETA DE MIDDLEWARES
router.use((req, res, next) => {
    if (!req.session.user) {
        res.status(200).redirect("/login");
    } else {
        next();
    }
})

router.get("/products", async (req, res) => {
    try {
        const { page = 1 } = req.query;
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
            }
        })
    } catch (error) {
        res.status(500).send("Error al obtener los productos");
    }
});

router.get("/create-product", async (req, res) => {
    try {
        res.status(200).render("product-form", {
            styles: {
                main: "/css/main.css"
            }
        });
    } catch (error) {
        res.status(500).send("Error al obtener el formulario");
    }
});


router.get("/profile", (req, res) => {
    // ACA VAMOS A ENVIAR EL USUARIO LOGUEADO
    const { user } = req.session;
    res.render("profile", {
        styles: {
            main: "/css/main.css"
        },
        user
    });
});
export default router;