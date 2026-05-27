export class ProductsDataDTO {
    constructor(products) {
        return products.map(({ _id, __v, ...product }) => product);
    }
}