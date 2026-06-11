# Verificación — Cómo demostrar que el trabajo funciona

> Regla de oro: **el agente no dice "funciona", lo demuestra**.
> Toda feature termina con evidencia ejecutable, no con afirmaciones.

## Niveles de verificación

### Nivel 1 — Tests unitarios (obligatorio)

Toda función/componente público en `src/` tiene al menos un test en `tests/` que:

1. Cubre el camino feliz.
2. Cubre al menos un camino de error si la función puede fallar.

Comando:
```bash
npm test
```

### Nivel 2 — Test de integración (obligatorio para features de UI)

Las features que añaden componentes se verifican con tests de integración
que renderizan el componente y simulan interacciones del usuario:

```javascript
import { render, screen, fireEvent } from '@testing-library/react';
import MiComponente from '../src/components/MiComponente';

test('renderiza correctamente y responde a clics', () => {
  render(<MiComponente />);
  expect(screen.getByText('Texto esperado')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button'));
  expect(screen.getByText('Resultado')).toBeInTheDocument();
});
```

### Nivel 3 — Smoke test manual (opcional pero recomendado)

Antes de cerrar la sesión, ejecuta la aplicación en modo desarrollo:

```bash
npm run dev
```

Verifica que la app carga sin errores en la consola del navegador.

## Anti-patrones (no hacer)

- ❌ "He añadido el componente, debería funcionar." → falta test ejecutable.
- ❌ Test que solo verifica que el componente no lanza excepción. → tiene que
  comprobar el resultado concreto en el DOM.
- ❌ `mock` excesivo de módulos. → usa mocks solo para dependencias externas (APIs, etc.).
- ❌ Marcar la feature como `done` sin pasar `./init.mjs`.

## Verificación final antes de cerrar

```bash
./init.mjs           # debe terminar con [OK] Entorno listo
npm test            # todos los tests deben pasar
npm run build       # debe compilar sin errores
```

Si `./init.mjs` está rojo, **no** marques nada como `done`. Anota el bloqueo
en `progress/current.md` con estado `blocked` en `feature_list.json`.
