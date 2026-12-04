# Portfolio de Larry Vargas

MVP bilingüe de Software Development y Quality Assurance. Implementado con Next.js App Router, TypeScript, Tailwind CSS, CSS Grid y Embla Carousel.

## Ejecutar en local

Requiere Node.js 20.9 o posterior y npm. Desde la carpeta que contiene este archivo:

```sh
npm install
npm run dev
```

Abrí [el portfolio local](http://localhost:3000). La raíz lleva a español y el selector cambia a la misma página en inglés. Las rutas principales son `/[locale]/development`, `/[locale]/quality-assurance`, `/[locale]/projects`, `/[locale]/about` y `/[locale]/contact`. Los casos de desarrollo viven en `/[locale]/projects/[slug]` y las metodologías de QA en `/[locale]/qa/[slug]`.

## Completar los datos pendientes

Editá `lib/content.ts`. La foto, el correo, LinkedIn y los dos PDF se configuran en `assets`. Guardá archivos locales en `public/` y usá rutas que empiecen por `/`, por ejemplo `/cv/desarrollo.pdf`. Usá la dirección de correo sin el prefijo `mailto:`.

Cada proyecto admite `demo`, `source` y `screenshot`. RetailFlow AI y FacturaFacilAI tienen enlaces a sus demos. RetailFlow AI incluye el release v1.0.0 y una captura real. Notes App tiene un recorrido de uso y una captura de una ejecución local con datos de prueba. La evidencia pública de QA queda pendiente.

### Grabar Notes App en 60 segundos

1. Abrí la aplicación local con datos de prueba. Mostrá la lista y creá «Preparar portfolio».
2. Editá la nota y aplicá un filtro. Recargá la página y mostrá que la edición persiste.
3. Si querés evidenciar el backend, mostrale a cámara una respuesta de la API sin credenciales ni datos personales.
4. Guardá el MP4 y un archivo WebVTT en `public/projects/`. En el proyecto Notes App de `lib/content.ts`, configurá `recording: { src: "/projects/notes-app.mp4", captions: "/projects/notes-app.es.vtt" }`.

## Verificar

```sh
npm run build
npm run typecheck
npx playwright install chromium
npm test
```

Playwright sirve la compilación local y prueba navegación, cambio de idioma, carrusel por teclado, diseño móvil y reglas de accesibilidad con axe. Si ya tenés Google Chrome, podés configurar la variable `PORTFOLIO_BROWSER_CHANNEL=chrome` y omitir la descarga de Chromium. Para servir la compilación fuera de las pruebas, ejecutá `npm start`.

El portfolio se entrega para ejecución local.

