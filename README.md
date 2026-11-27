# backend-testing-lab (ejemplos resueltos)

API REST de usuarios con Express, con unas páginas web mínimas (vistas EJS), probada en los tres niveles de
la pirámide: **Jest** (unitarios), **Jest + SuperTest** (integración) y **Playwright** (end-to-end).

## Puesta en marcha

```bash
npm install                      # dependencias del proyecto (una vez)
npx playwright install chromium  # navegador para el test e2e (una vez por máquina, ~125 MB)
```

Y para comprobar que todo funciona:

```bash
npm test             # 16 tests de Jest (unitarios + integración)
npm run test:e2e     # 2 tests de Playwright (abre Chromium)
```

Todo debe salir en verde. Si falla `npm run test:e2e` con un error de navegador, falta el `npx playwright
install chromium` de arriba.

## Los 6 ejemplos

Cuatro unitarios, uno de integración y uno end-to-end:

| # | Tipo | Fichero | Qué enseña | Cómo ejecutarlo |
|---|---|---|---|---|
| 1 | Unitario | `tests/unit/email.validator.test.js` | `describe`, `test` y `expect().toBe()` sobre una función pura. 3 tests | `npm test -- tests/unit/email.validator.test.js` |
| 2 | Unitario | `tests/unit/users.repository.test.js` | `beforeEach` con `reset()`: el estado compartido entre tests. 2 tests | `npm test -- tests/unit/users.repository.test.js` |
| 3 | Unitario | `tests/unit/users.service.test.js` | `jest.mock()`, `mockReturnValue()`, `toHaveBeenCalledWith()` y `.rejects.toThrow()`. 4 tests | `npm test -- tests/unit/users.service.test.js` |
| 4 | Unitario | `tests/unit/auth.middleware.test.js` | Un middleware probado con `req`, `res` y `next` falsos (`jest.fn()`). 2 tests | `npm test -- tests/unit/auth.middleware.test.js` |
| 5 | Integración | `tests/integration/users.routes.test.js` | `request(app)` con `.set()` y `.send()`; códigos 200, 401, 201, 400 y 404. 5 tests | `npm test -- tests/integration/users.routes.test.js` |
| 6 | End-to-end | `tests/e2e/registro.spec.js` | Un navegador real rellenando el formulario. 2 tests | `npm run test:e2e` |

También por grupos: `npm run test:unit` (los cuatro primeros) y `npm run test:integration` (el quinto).

Dentro de cada fichero, los tests van numerados en comentarios (`// C1`, `// C2`…) con el mismo número que
los casos de prueba de las diapositivas, para poder ir de una a otro:

```javascript
  // C2 · email con formato válido → true
  test("valid email returns true", () => {
```

## Todos los comandos

```bash
npm start                  # servidor: http://localhost:3000 (web) y /users (API)

npm test                   # todos los tests de Jest
npm run test:unit          # solo tests/unit
npm run test:integration   # solo tests/integration
npm run test:watch         # repite los tests al guardar un archivo
npm run test:coverage      # tests + informe de cobertura

npm run test:e2e           # Playwright (arranca el servidor él solo)
npm run test:e2e:report    # informe HTML del último run de Playwright
```

Para ver el navegador durante el test e2e, en vez de `npm run test:e2e`:

```bash
npx playwright test --headed   # con el navegador a la vista
npx playwright test --ui       # paso a paso, parando donde quieras
```

`npm test` (Jest) ignora `tests/e2e/` gracias a `testPathIgnorePatterns` en `package.json`: sin eso, Jest
también recogería los `*.spec.js` y fallaría al encontrar código de Playwright.

## Estructura

```
src/
  server.js                       punto de entrada (app.listen)
  app.js                          aplicación Express (se exporta; no abre ningún puerto)
  routes/users.routes.js          API: GET /users y POST /users (este, con autenticación)
  routes/web.routes.js            web: GET /, GET y POST /usuarios/nuevo
  middleware/auth.middleware.js   401 si falta la cabecera Authorization
  controllers/                    users.controller (JSON) y web.controller (vistas)
  services/users.service.js       validaciones: «Name is required», «Invalid email»
  repositories/users.repository.js   datos en memoria: findAll, save, reset
  utils/email.validator.js
  views/                          index.ejs, new-user.ejs y partials/
tests/
  unit/          email.validator · users.repository · users.service · auth.middleware
  integration/   users.routes
  e2e/           registro.spec.js
playwright.config.js              testDir, baseURL, webServer y trace
```

La API es la original. Las páginas EJS y la parte de Playwright se añadieron solo para poder enseñar los
tests end-to-end: la API y sus tests de Jest y SuperTest no cambian por ello.

## End-to-end con Playwright

`tests/e2e/registro.spec.js` tiene dos tests: crear un usuario desde el formulario (entrar en `/`, pulsar
«Nuevo usuario», rellenar Nombre y Email, «Crear usuario» y ver «Usuario creado») y el mismo flujo con un
email no válido, que muestra el error del servicio en la página.

- El formulario se envía con un `POST` normal a `/usuarios/nuevo`, así que no pasa por `authMiddleware`, que
  es solo de la API. Al crear el usuario redirige a `/?creado=1` (Post/Redirect/Get).
- Lleva `novalidate` para que valide el servidor y el error se vea en la página.
- `trace: 'retain-on-failure'` guarda una traza de los tests que fallan; se abre desde el informe.
- Con `reuseExistingServer: true`, si ya tienes `npm start` en marcha, Playwright usa ese servidor y sus datos.

## Para la demostración

- **Los tests protegen:** en `src/utils/email.validator.js` cambia `return regex.test(email);` por
  `return true;` y ejecuta `npm test`. Falla el caso C3 del validador (y el de integración del 400), pero no
  el C1, porque un email vacío ni siquiera llega a la expresión regular.
- **El estado compartido:** comenta el `beforeEach` de `tests/unit/users.repository.test.js` y ejecútalo.
  Falla el caso C2: encuentra 3 usuarios en vez de 2, porque el C1 dejó a Alice dentro.
- **Unitario frente a integración:** el ejemplo 3 sustituye el repositorio por un mock, así que no puede
  descubrir si el repositorio real funciona; eso lo comprueban el ejemplo 2 y el 5.
- **`--runInBand`:** el script `test` lo usa como pide el material de clase. Jest ya aísla los módulos entre
  archivos; lo que obliga a usar `reset()` es el estado compartido entre tests de un mismo archivo.
