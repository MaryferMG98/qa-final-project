# TEST PLAN – QA Automation Framework

**Proyecto:** QA Automation Framework  
**Repositorio:** [qa-final-project](https://github.com/MaryferMG98/qa-final-project)  
**Fecha de documentación:** 14 de diciembre de 2026  
**Aplicaciones bajo prueba:** TestYard y Toolshop

---

## 1. Descripción del proyecto

El proyecto consiste en desarrollar un framework de automatización de pruebas para validar dos aplicaciones web mediante pruebas de servicios REST (API Testing) y pruebas de interfaz gráfica (UI Testing). La ejecución de las pruebas se integra mediante un flujo de Continuous Integration (CI) con GitHub Actions.

El framework está dividido en tres módulos:

1. **Postman y Newman:** diseño y ejecución automatizada de solicitudes API mediante una colección organizada en las carpetas `TestYard API` y `Toolshop API`.
2. **Playwright:** automatización de pruebas API y UI mediante JavaScript.
3. **GitHub Actions:** ejecución automatizada de las suites al realizar `push` o `pull_request` hacia la rama `main`.

## 2. Aplicaciones bajo prueba

| Aplicación | URL web | URL base API |
|---|---|---|
| TestYard | https://testyard.onrender.com | https://testyard.onrender.com |
| Toolshop | https://practicesoftwaretesting.com/ | https://api.practicesoftwaretesting.com |

TestYard se utiliza para practicar formularios, elementos web, dropdowns, contenido dinámico y servicios API. Toolshop se utiliza para validar el catálogo, búsquedas, filtros, autenticación y servicios relacionados con productos.

## 3. Objetivo de las pruebas

### Objetivo general

Implementar una solución de QA Automation utilizando herramientas open source para automatizar pruebas de APIs y aplicaciones web, integrando su ejecución en un proceso de Continuous Integration.

### Objetivos específicos

- Validar servicios REST mediante solicitudes HTTP y aserciones.
- Diseñar y ejecutar colecciones de pruebas con Postman y Newman.
- Automatizar pruebas API con Playwright.
- Automatizar flujos funcionales de las aplicaciones web.
- Organizar las pruebas y separar selectores y acciones mediante Page Object Model (POM).
- Configurar un workflow de GitHub Actions para ejecutar las suites.
- Generar reportes y evidencias que permitan identificar resultados y fallos.

## 4. Alcance

El alcance contempla las cantidades mínimas establecidas en la guía del proyecto:

| Módulo | Alcance requerido |
|---|---:|
| Newman | 15 solicitudes/pruebas de endpoints |
| Playwright API | 10 pruebas: 5 por aplicación |
| Playwright UI | 10 pruebas: 5 por aplicación |
| GitHub Actions | 1 workflow de CI |
| Documentación | Test Plan, README y casos de prueba |

### 4.1 Newman

La colección de Postman contiene dos carpetas y se ejecuta por separado para utilizar el ambiente correspondiente a cada aplicación.

- **TestYard API:** consulta de usuarios, creación, consulta por identificador, actualización, eliminación de un usuario de prueba, respuesta de error, envío de información incompleta y consulta de perfil sin autenticación.
- **Toolshop API:** consulta de productos, consulta de detalle, consulta de categorías, consulta de marcas, búsqueda de productos y autenticación con credenciales válidas e incorrectas.

### 4.2 Playwright API

**TestYard**
1. Consultar usuarios.
2. Crear un usuario.
3. Consultar un usuario específico.
4. Actualizar un usuario.
5. Validar una respuesta de error.

**Toolshop**
1. Consultar productos.
2. Consultar categorías.
3. Consultar marcas.
4. Consultar un producto específico.
5. Validar autenticación con credenciales incorrectas.

### 4.3 Playwright UI

**TestYard**
1. Abrir la página principal.
2. Completar formulario.
3. Validar formulario vacío.
4. Interactuar con un dropdown.
5. Validar contenido dinámico.

**Toolshop**
1. Abrir la página principal y comprobar el catálogo.
2. Buscar un producto.
3. Filtrar productos por categoría.
4. Iniciar sesión correctamente.
5. Intentar iniciar sesión con credenciales incorrectas y validar el mensaje de error.

## 5. Funcionalidades que serán probadas

- Disponibilidad y carga de las páginas principales.
- Visualización y consulta del catálogo de productos.
- Búsqueda de productos.
- Filtrado de productos por categoría.
- Ingreso de datos en formularios y validación de campos obligatorios.
- Selección de opciones en dropdowns.
- Visualización de elementos que aparecen dinámicamente.
- Autenticación exitosa y rechazo de credenciales incorrectas.
- Consulta, creación, actualización y eliminación controlada de datos de prueba en el sandbox de TestYard.
- Códigos de estado HTTP y estructura de las respuestas API.

## 6. Herramientas utilizadas

| Herramienta | Uso |
|---|---|
| Node.js y npm | Entorno de ejecución y administración de dependencias |
| Visual Studio Code | Edición del código y archivos del proyecto |
| Git y GitHub | Control de versiones y repositorio |
| Postman | Diseño y organización de solicitudes API |
| Newman | Ejecución de colecciones de Postman desde la terminal y CI |
| Playwright | Automatización de pruebas API y UI |
| GitHub Actions | Ejecución automatizada del pipeline CI |

## 7. Tipos de pruebas

- **API Testing:** validación de endpoints REST, métodos HTTP, códigos de respuesta y contenido JSON.
- **UI Testing:** validación de elementos visuales, formularios, búsquedas, filtros y flujos de autenticación.
- **Pruebas positivas:** verifican el comportamiento esperado cuando se utilizan datos válidos.
- **Pruebas negativas:** verifican el manejo de datos incompletos, identificadores inexistentes o credenciales incorrectas.
- **Pruebas de integración continua:** verifican que las suites puedan ejecutarse automáticamente desde GitHub Actions.

## 8. Criterios de aceptación

Se considera que una prueba individual es satisfactoria cuando el resultado real cumple el resultado esperado definido en su caso de prueba.

Criterios de aceptación del proyecto:

1. La colección Newman debe ejecutar las 15 solicitudes previstas y mostrar las aserciones aprobadas o fallidas.
2. Las 10 pruebas Playwright API deben ejecutarse y validar los escenarios definidos.
3. Las 10 pruebas Playwright UI deben ejecutarse y validar los escenarios definidos.
4. El workflow debe activarse mediante `push` o `pull_request` hacia `main`.
5. El workflow debe ejecutar Newman, Playwright API y Playwright UI.
6. Los reportes de ejecución deben poder consultarse como artefactos del workflow.
7. Los resultados y fallos deben quedar identificados, sin ocultar suites fallidas.

## 9. Ambiente y ejecución

Las pruebas se desarrollan localmente en Windows utilizando Node.js, npm, Postman, Newman y Playwright. El workflow de GitHub Actions utiliza un runner `ubuntu-latest` y configura Node.js para instalar las dependencias y navegadores requeridos.

La estructura actual del proyecto utiliza las rutas:

- `tests/tests/api`
- `tests/tests/ui`
- `pages`
- `postman/collections`
- `postman/environments`
- `.github/workflows/ci.yml`

Newman se ejecuta por separado para cada carpeta de la colección, utilizando el ambiente específico de TestYard o Toolshop.

## 10. Criterios de entrada y salida

### Criterios de entrada

- Aplicaciones de prueba disponibles.
- Dependencias de Node.js instaladas.
- Colección de Postman y ambientes configurados.
- Identificador de sandbox de TestYard disponible para las pruebas que lo requieren.
- Navegadores de Playwright instalados.
- Variables requeridas configuradas en GitHub Actions.

### Criterios de salida

- Ejecución de las suites completada.
- Resultados registrados en terminal o en GitHub Actions.
- Reportes generados y disponibles cuando corresponda.
- Fallos identificados y documentados.
- Casos de prueba actualizados con el resultado real.

## 11. Riesgos y limitaciones

| Riesgo o limitación | Impacto | Consideración |
|---|---|---|
| Disponibilidad de TestYard o Toolshop | Puede impedir la ejecución de pruebas | Reintentar cuando el servicio esté disponible y documentar la incidencia |
| Diferencias entre ejecución local y GitHub Actions | Las pruebas UI pueden pasar localmente y fallar en el runner remoto | Revisar logs, tiempos de carga, conectividad y selectores |
| Datos compartidos en Toolshop | Los datos pueden cambiar o no estar disponibles | Utilizar datos de demostración y evitar operaciones destructivas |
| Datos de TestYard | Las pruebas pueden modificar registros del sandbox | Utilizar exclusivamente el sandbox asignado |
| Variables de entorno | Una URL o variable incorrecta puede provocar errores de conexión o respuestas 404 | Ejecutar Newman con el ambiente correcto para cada carpeta |
| Identificadores dinámicos de productos | Un ID fijo puede dejar de existir | Utilizar identificadores vigentes obtenidos de la API |

### Limitaciones conocidas al documentar este plan

- La prueba Newman `TS-02 – Consultar detalle de producto` presenta una respuesta `404 Not Found` con el identificador utilizado en la última revisión local; queda pendiente de corrección.
- Las pruebas Playwright UI de Toolshop pasan en la ejecución local reportada, pero se observaron fallos de los escenarios Toolshop en GitHub Actions. La causa está pendiente de diagnóstico.
- Por lo anterior, no se declara que el pipeline completo esté aprobado.

## 12. Seguridad y uso del ambiente de pruebas

- Utilizar el sandbox de TestYard para las operaciones de creación, modificación y eliminación de datos de prueba.
- Utilizar las cuentas de demostración de Toolshop.
- No incluir contraseñas personales, tokens ni archivos de ambiente con información sensible en el repositorio.
- No ejecutar pruebas masivas ni operaciones destructivas sobre datos compartidos.
- No realizar pagos reales.

---
**Fin del documento.**
