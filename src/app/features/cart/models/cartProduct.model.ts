import { Product } from 'src/app/data/models/product-model';

export interface CartProduct{
    product: Product,
    quantity: number,
    tax: number,
    priceTtc: number,
    totalTax: number,
    priceTotalTtc: number
}