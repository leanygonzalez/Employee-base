# Copilot Instructions for EmployeeBase

## Arquitectura y Estructura General
- Proyecto Angular generado con Angular CLI (`v20.0.4`).
- Estructura principal en `src/app/`:
  - `component/`: Componentes UI (ej. `employee-detail`, `employee-form`, `home`).
  - `models/`: Definición de modelos de datos (ej. `employee.ts`).
  - `services/`: Servicios para lógica de negocio y acceso a datos (ej. `employee.service.ts`).
  - `app.module.ts`, `app.routes.ts`, `app.config.ts`: Configuración de módulos, rutas y providers.
- El punto de entrada es `src/main.ts` que arranca la app con `bootstrapApplication`.
- El template principal es `app.component.html` (referenciado como `app.html`).

## Flujos de Desarrollo
- **Servidor de desarrollo:**
  ```bash
  ng serve
  ```
  Accede a `http://localhost:4200/` para ver la app.
- **Construcción:**
  ```bash
  ng build
  ```
  El resultado se almacena en `dist/`.
- **Pruebas unitarias:**
  ```bash
  ng test
  ```
- **Generación de componentes:**
  ```bash
  ng generate component nombre-componente
  ```
- **Pruebas e2e:**
  ```bash
  ng e2e
  ```

## Patrones y Convenciones Específicas
- Componentes y servicios siguen la convención Angular CLI (nombres en kebab-case, archivos `.component.ts`, `.service.ts`).
- Los estilos globales están en `src/styles.css` y los específicos en cada componente.
- Las rutas se definen en `app.routes.ts` y se proveen en `app.config.ts`.
- El servicio `Employee` está preparado para lógica de negocio relacionada con empleados, pero puede requerir implementación adicional.
- Los tests unitarios usan Jasmine/Karma y están en archivos `.spec.ts` junto a los componentes/servicios.

## Integraciones y Dependencias
- Angular y dependencias gestionadas vía `package.json`.
- No hay integración externa personalizada documentada (API, auth, etc.) en el código base actual.

## Ejemplos de Archivos Clave
- `src/app/component/employee-detail/employee-detail.component.ts`: Ejemplo de componente Angular.
- `src/app/services/employee.service.ts`: Ejemplo de servicio Angular.
- `src/app/models/employee.ts`: Modelo de datos.
- `src/app/app.config.ts`: Configuración avanzada de providers y rutas.

## Notas para Agentes AI
- Sigue los patrones de Angular CLI para nuevos archivos.
- Usa los comandos CLI para scaffolding y pruebas.
- Mantén la separación entre lógica de presentación (componentes) y lógica de negocio (servicios).
- Consulta el README para flujos de trabajo y comandos adicionales.
