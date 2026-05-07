import { cartModel } from "../model/cartModel.js";

export async function getCartById(req, res, next) {
    try {
        const { cid } = req.params;
        const cart = await cartModel.findOne({ _id: cid });
        res.status(200).json(cart);
    } catch (error) {
        next(error);
    }
}

export async function createCart(req, res, next) {
    try {
        const { cid } = req.params;
        const cart = await cartModel.findOne({ _id: cid });
        res.status(200).json(cart);
    } catch (error) {
        next(error);
    }
}

export async function addProductToCart(req, res, next) {
    try {
        const { cid, pid } = req.params;
        const { productModel } = (await import("../model/productModel.js"));
        const product = await productModel.findById(pid);
        if (!product) return res.status(404).json({ message: "producto no encontrado" });

        // ESTA QUERY COMPLEJA HACE QUE TODA LA RESPONSABILIDAD DEL UPDATE
        //  RECAIGA SOBRE LA DB
        let cart = await cartModel.findOneAndUpdate(
            { _id: cid },
            [
                {
                    $set: {
                        products: {
                            $cond: {
                                if: { $in: [pid, "$products.product"] },
                                then: {
                                    $map: {
                                        input: "$products",
                                        as: "item",
                                        in: {
                                            $cond: [
                                                { $eq: ["$$item.product", pid] },
                                                { product: "$$item.product", quantity: { $add: ["$$item.quantity", 1] } },
                                                "$$item"
                                            ]
                                        }
                                    }
                                },
                                else: { $concatArrays: ["$products", [{ product: pid, quantity: 1 }]] }
                            }
                        }
                    }
                }
            ],
            { new: true }
        );
        if (!cart) return res.status(404).json({ message: "carrito no encontrado" });
        else res.status(200).json({ message: "producto agregado/actualizado", cart });
    } catch (error) {
        next(error);
    }
}

export async function deleteProductFromCart(req, res, next) {
    try {
        const { cid, pid } = req.params;
        // ÉSTA LÓGICA PERMITE QUE QUEDEN NÚMEROS NEGATIVOS, SOLUCIONAR
        let cart = await cartModel.findOneAndUpdate(
            { _id: cid },
            [
                {
                    $set: {
                        products: {
                            $cond: {
                                if: { $in: [pid, "$products.product"] },
                                then: {
                                    $map: {
                                        input: "$products",
                                        as: "item",
                                        in: {
                                            $cond: [
                                                { $eq: ["$$item.product", pid] },
                                                { product: "$$item.product", quantity: { $add: ["$$item.quantity", -1] } },
                                                "$$item"
                                            ]
                                        }
                                    }
                                },
                                else: { $concatArrays: ["$products", [{ product: pid, quantity: 1 }]] }
                            }
                        }
                    }
                }
            ],
            { new: true }
        );
        res.status(200).json({ message: "producto eliminado del carrito", cart });
    } catch (error) {
        next(error);
    }
}