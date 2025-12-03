import { Injectable } from '@angular/core';
import { Product } from 'src/app/data/models/product-model';
import { ProductCategory } from 'src/app/shared/models/product-category.model';

@Injectable({
  providedIn: 'root'
})
export class TaxeService {

    constructor() { }
    
    calculTaxe(product: Product): number {
        let tax = 0;
        let totalTax = 0;

        if (product.category === ProductCategory.Food || product.category === ProductCategory.Medecine) {
            tax = 0;
        } else if (product.category === ProductCategory.Books) {
            tax += 0.10;
        } else {
            tax += 0.20;
        }
        
        if (product.isImported) {
            tax += 0.05;
        }

        totalTax = this.roundTax(product.price * tax);
        return totalTax;
    }

    roundTax(priceTax: number): number {
        let roundTax = 0.05;
        let roundedTax = Math.ceil(priceTax / roundTax) * roundTax
        return parseFloat(roundedTax.toFixed(2));
    }

    getPriceTTc(productPrice: number, totalTax: number) {
        return productPrice + totalTax;
    }

}
