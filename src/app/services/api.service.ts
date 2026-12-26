import { HttpClient } from '@angular/common/http';
import { inject, Injectable, InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';
import { Product } from '../models/product.module';

// URL base de la API; se puede sustituir en app.config.ts o en los tests.
export const API_URL = new InjectionToken<string>('API_URL', {
  providedIn: 'root',
  factory: () => 'https://fakestoreapi.com/products',
});

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private httpClient = inject(HttpClient);
  private baseURL = inject(API_URL);

  public getAllProducts(): Observable<Product[]> {
    return this.httpClient.get<Product[]>(this.baseURL);
  }

  public getProductById(id: number | string): Observable<Product> {
    return this.httpClient.get<Product>(`${this.baseURL}/${id}`);
  }
}
