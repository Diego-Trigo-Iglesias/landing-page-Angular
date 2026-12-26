import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { AppComponent } from './app.component';
import { routes } from './app.routes';

describe('AppComponent', () => {
  it('marca en el menú la sección de la URL, sin necesidad de hacer clic', async () => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()],
    });
    const fixture = TestBed.createComponent(AppComponent);
    const router = TestBed.inject(Router);
    const active = () => [...(fixture.nativeElement as HTMLElement).querySelectorAll('.nav-link.active')].map((a) => a.textContent);

    for (const [url, label] of [['/contact', 'Contacto'], ['/products/3', 'Productos'], ['/no-existe', 'Inicio']]) {
      await router.navigateByUrl(url);
      fixture.detectChanges();
      await Promise.resolve();
      expect(active()).toEqual([label]);
    }
  });
});
