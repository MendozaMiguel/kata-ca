import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs/internal/BehaviorSubject';
import { Product } from 'src/app/data/models/product-model';
import { CartProduct } from '../models/cartProduct.model';
import { TaxeService } from '../../products/services/taxe.service';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  products$ = new BehaviorSubject<CartProduct[]>([]);

  constructor(private taxeService: TaxeService) { }

  addToCart(product: Product, quantity: number) {
    const tax = parseFloat((this.taxeService.calculTaxe(product) * quantity).toFixed(2));
    const priceTtc = parseFloat((product.price + this.taxeService.calculTaxe(product)).toFixed(2));
    const existProduct = this.products$.value.find(item => item.product.id === product.id);
    if (existProduct) {
      existProduct.quantity += quantity;
      existProduct.tax += tax;
      existProduct.priceTotalTtc += priceTtc;
      this.products$.next([...this.products$.value]);
    } else {
      this.products$.next([...this.products$.value, {
        product: product,
        quantity: quantity,
        tax: tax,
        priceTtc: priceTtc,
        totalTax: this.cartTotalTax(),
        priceTotalTtc: this.cartTotalPriceTtc()
      }]);
    }
  }

  removeFromCart(product: Product) {
    const updateCart = this.products$.value.filter(item => item.product.id !== product.id);
    this.products$.next(updateCart);
  }

  cartTotalTax(): number {
    let totalTax = 0;
    for (const item of this.products$.value) {
      totalTax += item.tax;
    } 
    return parseFloat(totalTax.toFixed(2));
  }

  cartTotalPriceTtc(): number {
    let totalPriceTtc = 0;
    for (const item of this.products$.value) {
      totalPriceTtc += item.priceTtc * item.quantity;
    } 
    return parseFloat(totalPriceTtc.toFixed(2));
  }
}
