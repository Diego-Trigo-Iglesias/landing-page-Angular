import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ProductsComponent } from './products.component';

describe('ProductsComponent', () => {
  const setup = () => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    const fixture = TestBed.createComponent(ProductsComponent);
    fixture.detectChanges();
    const request = TestBed.inject(HttpTestingController).expectOne((r) => r.url.endsWith('/products'));
    return { fixture, request, text: () => (fixture.nativeElement as HTMLElement).textContent };
  };

  it('muestra los productos recibidos con el precio en dólares', () => {
    const { fixture, request, text } = setup();
    request.flush([{ id: 1, title: 'Mochila', price: 109.95 }]);
    fixture.detectChanges();
    expect(text()).toContain('Mochila');
    expect(text()).toContain('$109.95');
  });

  it('avisa si la API falla', () => {
    const { fixture, request, text } = setup();
    request.flush(null, { status: 500, statusText: 'Error' });
    fixture.detectChanges();
    expect(text()).toContain('No se pudieron cargar los productos');
  });
});
