import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { catchError, map, Observable, of, startWith } from 'rxjs';
import { ApiService } from '../../services/api.service';
import { Product } from '../../models/product.module';

type ProductsState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'loaded'; products: Product[] };

const HIGH_PRICE = 140;

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent {

  private apiService = inject(ApiService);
  private router = inject(Router);

  readonly highPrice = HIGH_PRICE;

  readonly state = toSignal(
    this.apiService.getAllProducts().pipe(
      map((products): ProductsState => ({ status: 'loaded', products })),
      catchError((): Observable<ProductsState> => of({ status: 'error' })),
      startWith<ProductsState>({ status: 'loading' })
    ),
    { requireSync: true }
  );

  goToDetail(productId: number) {
    this.router.navigate(['/products', productId]);
  }

}
