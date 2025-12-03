import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductListComponent } from '../../../products/components/product-list/product-list.component';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatBadgeModule } from '@angular/material/badge';
import { Route, Router } from '@angular/router';
import { CartService } from 'src/app/features/cart/services/cart.service';
import { Subscription } from 'rxjs/internal/Subscription';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatBadgeModule,
    ProductListComponent
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit, OnDestroy {

  counterProduct = 0;
  private subscriptions = new Subscription();

  constructor(private router: Router, private cartService: CartService) { }
  
  ngOnInit(): void {
    this.subscriptions.add(this.cartService.products$.subscribe(cart => {
      let totalQuantity = 0;
      if (cart) { 
        for (const product of cart) {
          totalQuantity += product.quantity
        }
      }
      this.counterProduct = totalQuantity;
    }));
  }

  goToCart() {
    this.router.navigate(['/cart']);
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }
}