import { ChangeDetectionStrategy, Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from 'src/app/data/models/product-model';
import { MatCardModule } from "@angular/material/card";
import { TaxeService } from 'src/app/features/products/services/taxe.service';
import { MatFormFieldModule } from "@angular/material/form-field";
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { CartService } from 'src/app/features/cart/services/cart.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, MatCardModule, FormsModule, MatButtonModule, MatInputModule],
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductCardComponent implements OnInit {
  @Input() product!: Product;
  isMobile: boolean = false;
  priceTtc: number = 0;
  quantity: number = 0;

  constructor(private taxeService: TaxeService, private cartService: CartService) { }

  ngOnInit(): void {
    let taxe = this.taxeService.calculTaxe(this.product);
    this.priceTtc = this.taxeService.getPriceTTc(this.product.price, taxe);
  }

  addToCart(product: Product, quantity: number) {
    if (quantity > 0) {
      this.cartService.addToCart(product, quantity);
    }
  }

}
