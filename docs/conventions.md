# Convenciones de código (React + TypeScript)

> Homogeneidad extrema. La IA predice mejor cuando el repositorio se parece a sí mismo en todas partes.

## Estilo React & TypeScript

- **Versión:** React 18+, TypeScript 5+ (Tipado estricto habilitado).
- **Formato:** Prettier + ESLint (configuración estándar de Vite). Líneas máximo 100 caracteres.
- **Imports:** React y librerías externas primero, luego componentes locales, helpers y estilos. Una línea por módulo.
- **Strings:** Comillas simples `'...'` para código TS/JS (estándar de la comunidad JS). Comillas dobles `"..."` solo dentro de atributos JSX (`className="flex"`).
- **Template Literals:** Usa `` `text ${variable}` `` para interpolación.

## Nombres

| Tipo | Convención | Ejemplo |
| :--- | :--- | :--- |
| **Componentes (`.tsx`)** | `PascalCase` | `NoteCard.tsx` |
| **Hooks personalizados** | `camelCase` con prefijo `use` | `useNotes.ts` |
| **Funciones / Variables / Archivos TS** | `camelCase` | `loadNotes.ts` |
| **Constantes** | `UPPER_SNAKE` | `DEFAULT_NOTES_PATH` |
| **Interfaces / Typos** | `PascalCase` (Sin prefijo `I` ni `T`) | `Note` |

## Estructura de archivo (`.tsx`)

Cada componente funcional en `src/` debe seguir este orden estricto:

```tsx
/** Una línea describiendo el propósito del componente. */
import React, { useState, useEffect } from 'react';

// Interfaces / Types
interface NoteCardProps {
  noteId: string;
  title: string;
  onDelete: (id: string) => void;
}

// Componente principal esto solo es una funcion de ejemplo de como deberia ser la estructura
export default function NoteCard({ noteId, title, onDelete }: NoteCardProps) {
  // 1. Hooks (States, Effects, Custom Hooks)
  const [isEditing, setIsEditing] = useState<boolean>(false);

  // 2. Funciones manejadoras (Handlers)
  const handleDelete = (): void => {
    onDelete(noteId);
  };

  // 3. Render / JSX
  return (
    <div className="p-4 border border-zinc-800 rounded bg-zinc-900">
      <h3 className="text-lg font-bold text-zinc-100">{title}</h3>
      <button onClick={handleDelete} className="text-red-500 hover:underline">
        Eliminar
      </button>
    </div>
  );
}

// src/errors/NoteError.ts
export class NoteError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'NoteError';
  }
}

export class NoteNotFound extends NoteError {
  constructor(noteId: string) {
    super(`La nota con ID ${noteId} no fue encontrada.`);
    this.name = 'NoteNotFound';
  }
}

