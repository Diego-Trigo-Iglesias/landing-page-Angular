import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { ProductDetailComponent } from './product-detail.component';

describe('ProductDetailComponent', () => {
  let harness: RouterTestingHarness;
  let http: HttpTestingController;
  const text = () => harness.routeNativeElement?.textContent;
  const request = (id: number) => http.expectOne((r) => r.url.endsWith(`/products/${id}`));

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([{ path: 'products/:id', component: ProductDetailComponent }]),
      ],
    });
    http = TestBed.inject(HttpTestingController);
    harness = await RouterTestingHarness.create('/products/1');
  });

  it('deja de cargar y avisa si la petición falla', () => {
    expect(text()).toContain('Cargando');
    request(1).flush(null, { status: 500, statusText: 'Error' });
    harness.detectChanges();
    expect(text()).toContain('No se pudo cargar el producto');
    expect(text()).not.toContain('Cargando');
  });

  it('avisa si el producto no existe (la API responde 200 sin cuerpo)', () => {
    request(1).flush(null);
    harness.detectChanges();
    expect(text()).toContain('El producto no existe');
  });

  it('cancela la petición anterior al cambiar de producto', async () => {
    const first = request(1);
    await harness.navigateByUrl('/products/2');
    expect(first.cancelled).toBe(true);

    request(2).flush({ id: 2, title: 'Camiseta', price: 22.3, description: '', image: '' });
    harness.detectChanges();
    expect(text()).toContain('Camiseta');
    expect(text()).toContain('$22.30');
  });
});
