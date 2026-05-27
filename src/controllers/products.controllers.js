import ProductDAO from "../model/dao/mongoDB/ProductDAO.js";
import { ProductsDataDTO } from "../model/dto/products.dto.js";
// import ProductDAO from "../model/dao/fileSystem/ProductDAO.js";
// import { env } from "../config/env.js";

// REVISAR POR QUE NO ANDA :'(
// let ProductDAO;
// if (env.persistence == "mongo") {
//     ProductDAO = (await import("../model/dao/fileSystem/ProductDAO.js")).default
// }
// if (env.persistence == "fs") {
//     ProductDAO = (await import("../model/dao/fileSystem/ProductDAO.js")).default
// }

export async function getProductById(req, res, next) {
    try {
        const { pid } = req.params;
        const product = await ProductDAO.getProductById(pid);
        res.status(200).json(product);
    } catch (error) {
        next(error);
    }
}
export async function updateProductById(req, res, next) {
    try {
        const update = req.body;
        const { pid } = req.params;
        const updatedProduct = await ProductDAO.updateProductById(pid, update);
        res.status(200).json({ message: "producto actualizado", updatedProduct });
    } catch (error) {
        next(error);
    }
}

export async function deleteProductById(req, res, next) {
    try {
        const { pid } = req.params;
        const deletedProduct = await ProductDAO.deleteProductById(pid);
        res.status(200).json({ message: "producto borrado", deletedProduct });
    } catch (error) {
        next(error);
    }
}

export async function getAllProducts(req, res, next) {
    try {
        const products = await ProductDAO.getProducts();
        const clearedProducts = new ProductsDataDTO(products);
        res.status(200).json(clearedProducts);
    } catch (error) {
        next(error);
    }
}

/**
 * 
 * @param {import("express").Request} req 
 * @param {*} res 
 * @param {*} next 
 */
export async function createProduct(req, res, next) {

    try {
        const product = req.body;
        const newProduct = await ProductDAO.createProduct(product);
        req.app.get("socketServer").emit("new-product", newProduct);
        res.status(200).json({ message: "producto agregado", newProduct });
    } catch (error) {
        next(error);
    }
}