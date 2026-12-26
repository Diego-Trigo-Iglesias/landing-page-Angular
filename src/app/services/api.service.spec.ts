import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { API_URL, ApiService } from './api.service';

describe('ApiService', () => {
  it('pide el listado y el detalle a la URL configurada', () => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: API_URL, useValue: 'https://api.test/products' },
      ],
    });
    const api = TestBed.inject(ApiService);
    const http = TestBed.inject(HttpTestingController);

    api.getAllProducts().subscribe();
    api.getProductById(7).subscribe();

    http.expectOne('https://api.test/products');
    http.expectOne('https://api.test/products/7');
    http.verify();
  });
});
