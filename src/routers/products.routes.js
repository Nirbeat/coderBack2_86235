import { json, Router, urlencoded } from "express";
import { getProductById, updateProductById, deleteProductById, getAllProducts, createProduct } from "../controllers/products.controllers.js";
import { uploader } from "../utils.js";
import { ensureAdmin } from "../middlewares/auth.middlewares.js";
import { validateParamProductId, productsErrorHandler, contentTypeStrategy } from "../middlewares/products.middlewares.js";
const router = Router();

router.param("pid", validateParamProductId);

// ESTA RUTA DEBE SER SOLO PARA ADMINS
// DEBERIA PASARSE A UN ROUTER DE VISTAS PARA EL ADMIN???
router.get("/stock",
    ensureAdmin,
    async (req, res) => {
        try {
            const stock = await productModel.aggregate(
                [
                    {
                        $match: {
                            stock: { $lt: 10 }
                        }
                    },
                    {
                        $project: {
                            title: "$title",
                            stock: "$stock",
                            category: "$category"
                        }
                    },
                    {
                        $group: {
                            _id: "$category",
                            products: {
                                $push: {
                                    title: "$title",
                                    stock: "$stock"
                                }
                            }
                        }
                    },
                    {
                        $merge: {
                            into: "stock_reports"
                        }
                    }
                ]);
            res.status(200).json({ message: "reporte de stock generado", stock });
        } catch (error) {
            next(error);
        }
    });

router.route("/:pid")
    .get(getProductById)
    .put(json(), urlencoded({ extended: true }), updateProductById)
    .delete(deleteProductById);

router.get("/", getAllProducts);
// ESTE ENDPOINT DEBERIA ESTAR PREPARADO PARA FUNCIONAR Y PASAR RUTAS DE IMAGENES
// TANTO CON JSON COMO CON FORMULARIO
// IMPLEMENTAR STRATEGY
router.post("/", json(), urlencoded({ extended: true }), uploader.array("thumbnails", 10), contentTypeStrategy, createProduct);

router.use(productsErrorHandler);
export default router;