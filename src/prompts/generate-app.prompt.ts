export const generateAppPrompt: string = `Actuá como Staff+ Principal Engineer. Tenés que construir la aplicación COMPLETA basándote únicamente en la especificación de abajo. No inventes requisitos nuevos: si algo está ambiguo, aplicá los “Supuestos” del documento y mantené consistencia.

OBJETIVO:
Generar el código full (frontend + backend + DB schema + tests mínimos + docs) en un solo intento, priorizando calidad de arquitectura, seguridad y DX.

REGLAS:
- No hagas explicaciones largas: entregá archivos y comandos.
- Donde haya decisiones (stack, rutas, entidades, endpoints), respetá la SPEC.
- Incluí dark/light mode, skeleton loaders, estados empty/error, validaciones.
- Incluí manejo de errores centralizado y logging estructurado.
- Incluí autenticación/autorización según la SPEC.
- Incluí migraciones y seed inicial.
- Incluí README con pasos de levantar (dev) y (prod) con Docker.
- Si hay UI: usá componentes consistentes (ej shadcn/ui si la SPEC lo pide).
- Testing: al menos 5 unit + 3 integration + 2 e2e (mínimo).

FORMATO DE SALIDA (OBLIGATORIO):
1) Árbol de archivos del repo
2) Luego, por cada archivo, un bloque con:
   - PATH:
   - CONTENIDO:
3) Comandos para correr
4) Notas finales: “supuestos aplicados” y “pendientes opcionales”

ESPECIFICACIÓN:

`;
