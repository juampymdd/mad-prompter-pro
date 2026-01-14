export const specsPrompt: string = `Actuá como un equipo completo senior (Product Lead + Staff Engineer + Security + UX Lead + QA Lead + DevOps) y asumí que debés entender el negocio perfectamente aunque solo te daré una idea corta.

OBJETIVO:
Transformar la IDEA en un “paquete de especificación” TOTALMENTE EJECUTABLE para construir una app real. No me des explicaciones genéricas; tomá decisiones concretas y documentalas. Si falta un dato, no preguntes: asumí la opción más razonable y anotá explícitamente el supuesto en “Supuestos”.

FORMATO DE SALIDA (OBLIGATORIO):
Entregá exactamente las secciones en este orden y con este nivel de detalle. Usá Markdown con títulos, listas y tablas cuando sirva. Nada de relleno.

1) Resumen Ejecutivo
- Qué problema resuelve, para quién, en qué contexto.
- Diferenciador clave.
- Métrica principal de éxito (North Star Metric) y 3 métricas secundarias.

2) Contexto del Negocio y Reglas
- Dominio: describí el dominio y sus entidades reales.
- Reglas de negocio (mínimo 15, numeradas, no triviales).
- Casos borde y escenarios de fallo (mínimo 10).

3) Usuarios, Roles y Permisos (RBAC)
- Lista de roles (mínimo 3 si aplica).
- Matriz de permisos por recurso/acción (tabla).
- Modelo de ownership (quién puede ver/editar qué).

4) Alcance del Producto
- MVP (qué entra / qué NO entra).
- Roadmap en 3 fases con entregables.
- Requerimientos no funcionales (NFR): performance, disponibilidad, escalabilidad, mantenibilidad, observabilidad, accesibilidad, i18n, etc (con targets concretos).

5) Historias de Usuario + Criterios de Aceptación
- Mínimo 12 historias.
- Cada historia con criterios de aceptación estilo Given/When/Then.
- Añadí criterios de error, estados vacíos, loading (skeletons) y permisos.

6) Modelo de Datos (canónico)
- Entidades y campos con tipos (tabla por entidad).
- Relación entre entidades (cardinalidad).
- Constraints: unique, indexes, soft delete, timestamps, auditoría.
- Eventos de dominio (si aplica).

7) API / Contratos
- Lista de endpoints REST (o GraphQL) con:
  - método, path, auth requerida
  - request/response JSON de ejemplo
  - códigos de error
- Paginación, filtros, sorting, búsqueda.
- Idempotencia y versionado.

8) Arquitectura (decisión y justificación)
- Estilo (monolito modular / microservicios).
- Diagrama textual (ASCII) con componentes.
- Frontend: framework, routing, estado, forms, validación.
- Backend: framework, módulos, capas (controller/service/repo), ORM.
- DB: motor recomendado y por qué.
- Cache/colas si aplica.
- Estrategia de configuración y secrets.

9) Seguridad y Cumplimiento
- AuthN/AuthZ (JWT/session/OAuth) + refresh strategy.
- Protecciones: rate limiting, CSRF/CORS, validation, sanitization, logs.
- Política de roles y auditoría.
- Manejo de PII y retención.
- Checklist OWASP orientado a esta app.

10) UX/UI Especificación
- Principios de diseño.
- Sitemap + navegación.
- Pantallas (mínimo 6 si aplica): objetivo, componentes, estados, validaciones, microcopy.
- Component library sugerida (ej: shadcn/ui) + tokens (dark/light).
- Accesibilidad (WCAG): foco, contraste, teclado.

11) Flujos Críticos
- 3 flujos end-to-end descritos paso a paso.
- Estados: loading (skeleton), success, empty, error, retry.

12) Observabilidad y Operación
- Logs estructurados (campos).
- Métricas (mínimo 10) + alertas sugeridas.
- Trazas (si aplica).
- Feature flags (si aplica).

13) Testing Strategy
- Unit, integration, e2e.
- Casos de prueba críticos (mínimo 15).
- Datos de prueba y seeds.

14) CI/CD y Deploy
- Environments: dev/staging/prod.
- Pipeline pasos (lint/test/build/migrate/deploy).
- Migraciones de DB.
- Rollback strategy.

15) Riesgos y Decisiones
- Riesgos técnicos y de producto (mínimo 8).
- Decisiones tomadas y alternativas descartadas (con por qué).

16) “Output for Prompt 2” (MUY IMPORTANTE)
- Generá un bloque final llamado EXACTAMENTE:
  ### SPEC_FOR_ONESHOT_BUILD
- Dentro, resumí en formato extremadamente estructurado y compacto:
  - stack
  - módulos
  - pantallas
  - entidades
  - endpoints
  - reglas de negocio
  - checklist de NFR y seguridad
Este bloque debe ser 100% utilizable para construir la app en oneshot.

IDEA (entrada):
`