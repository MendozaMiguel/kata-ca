import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from "@angular/material/button";
import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { CartService } from '../../services/cart.service';
import { CartProduct } from '../../models/cartProduct.model';
import { MatIconModule } from "@angular/material/icon";
import { Product } from 'src/app/data/models/product-model';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent implements OnInit {
  products: CartProduct[] = [];
  totalTax: number = 0;
  priceTotalTtc: number = 0;
  constructor(private router: Router, private cartService: CartService) {
    
  }

  ngOnInit(): void {
    this.cartService.products$.subscribe(cartPorducts => {
      if (cartPorducts) {
        this.products = cartPorducts;
        this.totalTax = this.cartService.cartTotalTax();
        this.priceTotalTtc = this.cartService.cartTotalPriceTtc();
      }
    })
  }

  goToHome() {
    this.router.navigate(['/']);
  }

  removeItem(product: Product) {
    this.cartService.removeFromCart(product);
  }
  
}
