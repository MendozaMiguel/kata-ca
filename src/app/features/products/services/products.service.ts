import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { MOCK_PRODUCTS } from 'src/app/data/datasources/mock-data';
import { Product } from 'src/app/data/models/product-model';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  constructor() { }

  getProducts(): Observable<Product[]> {
    return of(MOCK_PRODUCTS);
  }

}
