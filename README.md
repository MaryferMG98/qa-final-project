# QA Automation Framework

Framework de automatización de pruebas para **TestYard** y **Toolshop**, utilizando Postman/Newman, Playwright y GitHub Actions.

**Repositorio:** https://github.com/MaryferMG98/qa-final-project  
**Pipeline:** https://github.com/MaryferMG98/qa-final-project/actions

## 1. Descripción

El proyecto automatiza pruebas de servicios REST (API Testing) y pruebas de interfaz gráfica (UI Testing) sobre dos aplicaciones de práctica:

- **TestYard:** https://testyard.onrender.com
- **Toolshop:** https://practicesoftwaretesting.com/
- **API de Toolshop:** https://api.practicesoftwaretesting.com

La ejecución se organiza en tres módulos:

1. Postman y Newman para solicitudes API.
2. Playwright para pruebas API y UI.
3. GitHub Actions para integración continua.

## 2. Objetivos

- Validar endpoints REST y sus respuestas.
- Automatizar operaciones API con Postman/Newman y Playwright.
- Automatizar flujos funcionales de las aplicaciones.
- Organizar el código y reutilizar elementos mediante Page Object Model.
- Ejecutar las pruebas automáticamente en GitHub Actions.
- Generar reportes de ejecución y evidencias.

## 3. Tecnologías utilizadas

- Node.js y npm
- JavaScript
- Visual Studio Code
- Git y GitHub
- Postman
- Newman
- Playwright
- GitHub Actions

## 4. Estructura del proyecto

La estructura implementada utiliza una carpeta `tests` anidada:

```text
project-final-maryfer/
├── .github/
│   └── workflows/
│       └── ci.yml
├── postman/
│   ├── collections/
│   │   └── api-tests.postman_collection.json
│   └── environments/
│       ├── TestYard.postman_environment.json
│       └── Toolshop.postman_environment.json
├── pages/
│   ├── TestYardPage.js
│   ├── ToolshopHomePage.js
│   └── ToolshopLoginPage.js
├── tests/
│   └── tests/
│       ├── api/
│       │   ├── testyard-api.spec.js
│       │   └── toolshop-api.spec.js
│       └── ui/
│           ├── testyard-ui.spec.js
│           └── toolshop-ui.spec.js
├── reports/
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.js
├── TEST_PLAN.md
├── TEST_CASES.md
└── README.md
```

> La carpeta `tests/tests` refleja las rutas que se están utilizando en los comandos y en el workflow actual. Si posteriormente se reorganiza el proyecto a `tests/api` y `tests/ui`, deberán actualizarse los comandos del README y de `ci.yml`.

## 5. Requisitos de instalación

- Node.js y npm.
- Git.
- Visual Studio Code (recomendado).
- Dependencias del proyecto instaladas mediante npm.
- Navegador Chromium de Playwright.

Verificar las instalaciones:

```bash
node -v
npm -v
git --version
```

## 6. Instalación de dependencias

Clonar el repositorio:

```bash
git clone https://github.com/MaryferMG98/qa-final-project.git
cd qa-final-project
```

Instalar las dependencias:

```bash
npm ci
```

Instalar Chromium para Playwright:

```bash
npx playwright install chromium
```

Si el archivo `package-lock.json` no estuviera disponible, ejecutar `npm install` para instalar dependencias y generar el archivo de bloqueo.

## 7. Configuración de variables de entorno

### TestYard

Las pruebas requieren el identificador del sandbox asignado. La variable utilizada por el proyecto es:

```text
TESTYARD_SANDBOX_ID
```

En GitHub se configura desde:

**Settings → Secrets and variables → Actions → Variables → New repository variable**

Nombre:

```text
TESTYARD_SANDBOX_ID
```

Valor: identificador del sandbox de TestYard.

En GitHub Actions, el workflow lo lee mediante:

```yaml
${{ vars.TESTYARD_SANDBOX_ID }}
```

No publicar tokens, contraseñas ni archivos de ambiente con valores sensibles.

### Ambientes de Postman

La colección tiene dos carpetas y cada una requiere su ambiente:

- `TestYard.postman_environment.json`
- `Toolshop.postman_environment.json`

Los archivos de ambiente exportados localmente no deben subirse si contienen valores privados. En GitHub Actions, las ejecuciones Newman se configuran mediante variables de línea de comandos y la variable de repositorio indicada anteriormente.

## 8. Ejecución de Newman

La colección se ejecuta por separado para que cada carpeta utilice el ambiente de su aplicación.

### TestYard API

```bash
npx newman run postman/collections/api-tests.postman_collection.json -e postman/environments/TestYard.postman_environment.json --folder "TestYard API"
```

### Toolshop API

```bash
npx newman run postman/collections/api-tests.postman_collection.json -e postman/environments/Toolshop.postman_environment.json --folder "Toolshop API"
```

Para exportar un reporte JUnit, se puede agregar:

```bash
--reporters cli,junit --reporter-junit-export reports/newman-results.xml
```

Crear primero la carpeta de reportes si no existe:

```bash
mkdir reports
```

## 9. Ejecución de Playwright API Testing

Ejecutar las pruebas API:

```bash
npx playwright test tests/tests/api
```

Los archivos de prueba son:

- `tests/tests/api/testyard-api.spec.js`
- `tests/tests/api/toolshop-api.spec.js`

## 10. Ejecución de Playwright UI Testing

Ejecutar las pruebas UI:

```bash
npx playwright test tests/tests/ui
```

Los archivos de prueba son:

- `tests/tests/ui/testyard-ui.spec.js`
- `tests/tests/ui/toolshop-ui.spec.js`

Ejecutar ambas suites Playwright:

```bash
npx playwright test tests/tests
```

## 11. Reportes

El proyecto utiliza el reporter configurado en `playwright.config.js`.

Para abrir el reporte HTML de Playwright:

```bash
npx playwright show-report
```

Los resultados y trazas de pruebas fallidas se guardan localmente en las carpetas configuradas por Playwright, como `playwright-report/` y `test-results/`.

En GitHub Actions, el workflow intenta publicar los siguientes directorios como artefacto:

- `reports/`
- `playwright-report/`
- `test-results/`

Para consultarlos, abrir la ejecución correspondiente en **GitHub → Actions** y buscar la sección **Artifacts**.

## 12. GitHub Actions – CI

Workflow:

```text
.github/workflows/ci.yml
```

Se activa al realizar:

- `push` hacia la rama `main`.
- `pull_request` hacia la rama `main`.

El flujo realiza:

1. Checkout del repositorio.
2. Configuración de Node.js.
3. Instalación de dependencias con `npm ci`.
4. Instalación de Chromium y dependencias.
5. Ejecución de Newman para TestYard.
6. Ejecución de Newman para Toolshop.
7. Ejecución de Playwright API.
8. Ejecución de Playwright UI.
9. Publicación de artefactos de reportes.
10. Verificación del resultado de las suites.

Consultar las ejecuciones en:

https://github.com/MaryferMG98/qa-final-project/actions

## 13. Estado de ejecución documentado

Resultados reportados durante el desarrollo:

| Suite | Resultado local / remoto |
|---|---|
| Playwright API | 10 pruebas aprobadas en ejecución local |
| Playwright UI | 10 pruebas aprobadas en ejecución local |
| Newman – TestYard | Se ejecuta con su ambiente específico |
| Newman – Toolshop | Queda pendiente la prueba TS-02 de detalle de producto, que devolvió 404 con el ID utilizado |
| GitHub Actions – Playwright UI | Las pruebas de TestYard pasaron en la ejecución mostrada; se reportaron fallos en los escenarios de Toolshop en el runner de GitHub |

**Nota:** los resultados locales no deben confundirse con los resultados de GitHub Actions. El workflow está configurado y se ha ejecutado, pero el pipeline completo no se declara aprobado mientras queden fallos en Newman o en Toolshop UI desde el runner remoto.

## 14. Documentación complementaria

- `TEST_PLAN.md`: objetivo, alcance, herramientas, tipos de prueba, criterios de aceptación, riesgos y limitaciones.
- `TEST_CASES.md`: matriz de casos de prueba, pasos, resultados esperados y resultados observados.

---
**Proyecto QA Automation Framework – TestYard & Toolshop**
