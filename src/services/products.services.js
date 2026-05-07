import { productModel } from "../model/productModel.js";

class ProductService {
    async createProduct(req) {
        const product = req.body;
        // ABSTRATER EN STRATEGY
        const thumbnails = req.files?.map(file => file.filename) || [];
        if (product.status == "on") {
            product.status = true;
        } else {
            product.status = false;
        }
        return await productModel.create({ ...product, thumbnails });
    }
}

export default new ProductService();