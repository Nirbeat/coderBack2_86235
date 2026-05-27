import { productModel } from "../../productModel.js";

class ProductManager {

    async getProducts() {
        const products = await productModel.find({}).lean();
        return products;
    }

    async getProductById(pid) {
        const requiredProduct = productModel.findById(pid);
        return requiredProduct;
    }

    async createProduct(product) {
        const newProduct = await productModel.create(product);
        return newProduct;
    }

    async updateProductById(pid, updatedData) {
        const updatedProduct = await productModel.findByIdAndUpdate(pid, updatedData);
        return updatedProduct;
    }

    async deleteProductById(pid) {
        const deletedProduct = await productModel.findByIdAndDelete(pid);
        return deletedProduct;
    }
}

export default new ProductManager();