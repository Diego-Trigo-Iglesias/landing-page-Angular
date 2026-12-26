# Landing Page Angular

Demo de una tienda hecha con Angular 22 y Bootstrap 5: portada, listado y detalle de productos y
formulario de contacto. Publicada en <https://landing-angular-page.netlify.app/>.

- Los productos se leen de [Fake Store API](https://fakestoreapi.com/). La URL está en el token
  `API_URL` de `src/app/services/api.service.ts`.
- El formulario valida los datos, pero no envía el mensaje: no hay backend.

## Puesta en marcha

Requiere Node 24.15 o superior (`.nvmrc`); con la rama 22, a partir de la 22.22.3.

```bash
npm ci
npm start        # http://localhost:4200
npm test         # Vitest, no necesita navegador
npm run build    # genera dist/landing-page-angular/browser
```

## Despliegue

Netlify sirve `dist/landing-page-angular/browser`. `public/_redirects` envía todas las rutas a
`index.html` para que funcionen al abrirlas o recargarlas directamente.
