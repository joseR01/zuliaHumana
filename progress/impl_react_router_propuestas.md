# Implementación: react_router_propuestas

## Resumen

Instalación de React Router y creación de rutas dinámicas para propuestas.

## Archivos creados/modificados

### Creados
- `src/data/propuestas.ts` — Datos de propuestas con interfaz Propuesta
- `src/components/PropuestaDetalle.tsx` — Vista detallada de propuesta

### Modificados
- `src/main.tsx` — BrowserRouter envolviendo la app
- `src/App.tsx` — Routes con "/" (layout) y "/propuesta/:id" (detalle)
- `src/components/Propuestas.tsx` — Link en vez de anchor, import desde data/
- `package.json` — react-router-dom agregado como dependencia

## Verificación

- ✅ `npm run build` — Sin errores de TypeScript
- ✅ `npm run lint` — Sin errores ESLint
- ✅ `node init.mjs` — Entorno listo

## Criterios de acceptance cumplidos

1. ✅ react-router-dom instalado
2. ✅ BrowserRouter configurado en main.tsx
3. ✅ Ruta dinámica /propuesta/:id creada
4. ✅ Componente PropuestaDetalle con imagen, título, descripción detallada, fecha
5. ✅ Propuestas modificado con Links a /propuesta/:id
6. ✅ Diseño existente y colores del proyecto mantenidos (azul, blanco, amarillo)

## Notas

- Se extrajeron los datos de propuestas a `src/data/propuestas.ts` para cumplir con la regla ESLint `react-refresh/only-export-components`.
- El componente PropuestaDetalle incluye descripción detallada simulada y enlace para volver al inicio.
