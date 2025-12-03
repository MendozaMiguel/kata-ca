import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { Product } from 'src/app/data/models/product-model';
import { ProductsService } from './products.service';
import { map } from 'rxjs/internal/operators/map';

@Injectable({
  providedIn: 'root'
})
export class ProductsFilterService {
  products$: Observable<Product[]> | undefined;
  categories$: Observable<string[]> | undefined;
  categorySelectedDefault: string = 'all';

  constructor(private productsService: ProductsService) {
    this.products$ = this.productsService.getProducts();
    this.categories$ = this.products$.pipe(
      map(products => [...new Set(products.map(p => p.category))])
    );
  }

  changeCategory(category: string) {
    if (category === this.categorySelectedDefault) {
      return this.products$;
    }
    const filteredProducts$ = this.products$?.pipe(
      map(items => items.filter(product => product.category === category))
    );
    return filteredProducts$;
  }
}
