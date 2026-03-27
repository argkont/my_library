# MyLibrary

Colección de utilidades reutilizables para proyectos React/Next.js. Instala solo lo que necesitas con el CLI.

## Instalación

No necesitas instalar la librería. Usa `npx` directamente:

```bash
# Agregar una utilidad específica
npx my-library add base64

# Agregar todas las de una categoría
npx my-library add converters/*

# Ver todas las disponibles
npx my-library list

# Buscar utilidades
npx my-library search email
```

## Uso

### Agregar utilidades a tu proyecto

```bash
# Agregar conversor base64
npx my-library add base64

# Agregar un hook de React
npx my-library add useDebounce

# Agregar todas las utilidades de una categoría
npx my-library add validators/*

# Agregar todo
npx my-library add all
```

### Listar disponibles

```bash
npx my-library list

# Filtrar por categoría
npx my-library list --category hooks
```

### Buscar

```bash
npx my-library search date
npx my-library search email
```

## Categorías

| Categoría | Descripción |
|-----------|-------------|
| `converters` | Conversiones (base64, slugify, casing) |
| `validators` | Validaciones (email, RUT, URL) |
| `formatters` | Formateo (fechas, moneda, números) |
| `hooks` | React hooks (useDebounce, useLocalStorage) |
| `utils` | Utilidades generales (deepClone, uuid, etc.) |

## Ejemplos

```bash
# Agrega el archivo base64.ts a tu proyecto
npx my-library add base64

# Uso en tu código:
import { base64Encode, base64Decode } from '@/lib/utils/base64';

const encoded = base64Encode('Hello World');
const decoded = base64Decode(encoded);
```

## Características

- ✅ **Tree-shakeable** - Solo importas lo que usas
- ✅ **TypeScript** - Tipado completo
- ✅ **SSR-safe** - Funciona en Next.js (servidor y cliente)
- ✅ **Zero dependencies** - Sin dependencias externas
- ✅ **CLI included** - Agrega solo las funciones que necesitas

## Desarrollo

```bash
# Instalar dependencias
npm install

# Build
npm run build

# Watch mode
npm run dev
```

## Estructura de archivos generados

```
tu-proyecto/
├── src/
│   └── lib/
│       └── utils/
│           ├── base64.ts      # ← generado por CLI
│           ├── useDebounce.ts # ← generado por CLI
│           └── ...
```

## Licencia

MIT
