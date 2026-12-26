import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catchError, map, Observable, of, startWith, switchMap } from 'rxjs';
import { ApiService } from '../../services/api.service';
import { Product } from '../../models/product.module';

type DetailState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'not-found' }
  | { status: 'loaded'; product: Product };

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.css'
})
export class ProductDetailComponent {

  private route = inject(ActivatedRoute);
  private apiService = inject(ApiService);

  // switchMap cancela la petición anterior si cambia el id de la ruta.
  readonly state = toSignal(
    this.route.paramMap.pipe(switchMap((params) => this.loadProduct(params.get('id')!))),
    { requireSync: true }
  );

  private loadProduct(id: string): Observable<DetailState> {
    return this.apiService.getProductById(id).pipe(
      // Fake Store API responde 200 con el cuerpo vacío si el producto no existe.
      map((product: Product | null): DetailState =>
        product ? { status: 'loaded', product } : { status: 'not-found' }
      ),
      catchError((): Observable<DetailState> => of({ status: 'error' })),
      startWith<DetailState>({ status: 'loading' })
    );
  }

}
