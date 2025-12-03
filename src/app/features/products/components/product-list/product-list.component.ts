import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { map, Observable } from 'rxjs';
import { Product } from 'src/app/data/models/product-model';
import { ProductsService } from '../../services/products.service';
import { ProductCardComponent } from 'src/app/shared/components/product-card/product-card.component';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatChipListboxChange, MatChipsModule } from '@angular/material/chips';
import { ProductsFilterService } from '../../services/products-filter.service';


@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [
    CommonModule,
    ProductCardComponent,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatInputModule,
    MatChipsModule
  ],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss'],
})
export class ProductListComponent implements OnInit {
  products$: Observable<Product[]> | undefined;
  categories$: Observable<string[]> | undefined;
  categorieActive: string | 'all' = ''; // Variable d'état

  constructor(private productsFilterService: ProductsFilterService){}
  
  ngOnInit(): void {
    this.changeCategory(this.productsFilterService.categorySelectedDefault);
    this.categories$ = this.productsFilterService.categories$;
  }

  changeCategory(categorie: string) {
    const previousCategory = this.categorieActive;
    
    if (this.categorieActive === categorie) {
      this.categorieActive = this.productsFilterService.categorySelectedDefault;
    } else {
      this.categorieActive = categorie;
    }

    if (this.categorieActive === this.productsFilterService.categorySelectedDefault && previousCategory === categorie) {
      this.categorieActive = this.productsFilterService.categorySelectedDefault;
      this.products$ = this.productsFilterService.changeCategory(this.categorieActive);
      
    } else if (this.categorieActive === categorie && previousCategory !== categorie) {
      this.products$ = this.productsFilterService.changeCategory(categorie);
    }
  }
}
