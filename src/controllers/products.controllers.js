import { productModel } from "../model/productModel.js";
import productsServices from "../services/products.services.js";
export async function getProductById(req, res, next) {
    try {
        const { pid } = req.params;
        const product = await productModel.findById(pid)
        res.status(200).json(product);
    } catch (error) {
        next(error);
    }
}

export async function updateProductById(req, res, next) {
    try {
        const update = req.body;
        const { pid } = req.params;
        const updatedProduct = await productModel.findByIdAndUpdate(pid, update);
        res.status(200).json({ message: "producto actualizado", updatedProduct });
    } catch (error) {
        next(error);
    }
}

export async function deleteProductById(req, res, next) {
    try {
        const { pid } = req.params;
        const deletedProduct = await productModel.findByIdAndDelete(pid);
        res.status(200).json({ message: "producto borrado", deletedProduct });
    } catch (error) {
        next(error);
    }
}

export async function getAllProducts(req, res, next) {
    try {
        const { category } = req.query;
        const products = await productModel.find(category ? { category } : {});
        res.status(200).json(products);
    } catch (error) {
        next(error);
    }
}

export async function createProduct(req, res, next) {
    try {
        console.log(req.headers)
        const newProduct = await productsServices.createProduct(req);
        req.app.get("socketServer").emit("new-product", newProduct);
        res.status(200).json({ message: "producto agregado", newProduct });
    } catch (error) {
        next(error);
    }
}