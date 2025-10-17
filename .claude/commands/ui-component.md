---
description: Create a UI Component in /src/components/ui
argument-hint: Component name | Component summary
---

## Contexto
Parsea $ARGUMENTS para obtener:
- [name]: Nombre del componente (convertir a PascalCase)
- [summary]: Resumen breve del componente

## Tarea
Crear un componente UI/UX siguiendo estas reglas y convenciones del repo:

- Ubicación: `src/components/ui/[Name]/[Name].tsx`
- Nombre del componente: PascalCase (ej. `PrimaryButton`)
- Archivo de estilos: `src/components/ui/[Name]/[Name].module.css` o `.scss`
- Exportar componente por defecto y un `index.ts` que re-exporte
- Implementar con TypeScript (TSX) y evitar `any` — definir una interfaz `Props`
- Añadir test: `src/components/ui/[Name]/[Name].test.tsx`
- Añadir preview: incluir una instancia en `src/app/preview/page.tsx` (solo para dev)
- Añadir entrada en `src/components/ui/index.ts` si existe barrel file

## Variantes (obligatorias)
Soporta estas variantes por prop `variant`:
1. primary
2. secondary
3. success
4. danger
5. warning

Soporta tamaños por prop `size`: `sm`, `md` (default), `lg`.
Soporta `disabled`, `loading` y `className`.

## Props sugeridas (TypeScript)
```ts
interface Props {
  children?: React.ReactNode
  className?: string
  variant?: 'primary'|'secondary'|'success'|'danger'|'warning'
  size?: 'sm'|'md'|'lg'
  disabled?: boolean
  loading?: boolean
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void
  'aria-label'?: string
}
```

## Testing
- Crear test básico en `src/components/ui/[Name]/[Name].test.tsx` usando Vitest + Testing Library.
- Test mínimos a incluir:
  - Renderiza sin errores.
  - Rinde las cinco variantes (`primary`, `secondary`, `success`, `danger`, `warning`).
  - Aplica tamaños (`sm`, `md`, `lg`) y clase adicional `className`.
  - `onClick` se ejecuta cuando no está `disabled`.
  - Cuando `disabled` o `loading` está true, el botón no dispara `onClick` y tiene atributos ARIA adecuados.
  - A11y básica: verificar `role`, `aria-*` y foco visible si aplica.
- Ejemplo de test (esqueleto):
```ts
import { render, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Name from './Name'

describe('Name component', () => {
  it('renders', () => {
    const { getByRole } = render(<Name>Hola</Name>)
    expect(getByRole('button')).toBeDefined()
  })

  it('calls onClick when clicked', async () => {
    const handle = vi.fn()
    const { getByRole } = render(<Name onClick={handle}>Click</Name>)
    fireEvent.click(getByRole('button'))
    expect(handle).toHaveBeenCalled()
  })

  // Añadir tests para variantes, tamaños, disabled, loading y ARIA
})
```
- Comando para correr tests:
```bash
pnpm test
# o
pnpm vitest
```
- Añadir mocks/stubs si el componente usa hooks externos. Mantener tests rápidos y deterministas.

## Preview
- Añadir entry de preview solo para desarrollo en `src/app/preview/page.tsx`.
- Importar y mostrar varias variantes y tamaños para revisión visual.
- Encapsular preview con chequeo de entorno (opcional) para evitar exposición en producción.

Ejemplo de snippet para `src/app/preview/page.tsx`:
```tsx
import React from 'react'
import PrimaryButton from '@/components/ui/PrimaryButton/PrimaryButton'

export default function PreviewPage() {
  if (process.env.NODE_ENV !== 'development') return null

  return (
    <div style={{ padding: 20 }}>
      <h2>PrimaryButton - Variants</h2>
      <div style={{ display: 'flex', gap: 12 }}>
        <PrimaryButton variant="primary">Primary</PrimaryButton>
        <PrimaryButton variant="secondary">Secondary</PrimaryButton>
        <PrimaryButton variant="success">Success</PrimaryButton>
        <PrimaryButton variant="danger">Danger</PrimaryButton>
        <PrimaryButton variant="warning">Warning</PrimaryButton>
      </div>

      <h3>Sizes</h3>
      <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
        <PrimaryButton size="sm">Small</PrimaryButton>
        <PrimaryButton size="md">Medium</PrimaryButton>
        <PrimaryButton size="lg">Large</PrimaryButton>
      </div>
    </div>
  )
}
```
- No agregar previews a páginas públicas; mantener en ruta `/preview` protegida por dev check.
- Actualizar `src/components/ui/index.ts` para exportar el nuevo componente y facilitar import en previews.
- NO añadir componentes en otra página.

## Notas finales
- Mantener tests y previews sencillos; la lógica compleja debe probarse con unit/integration tests por separado.
- Documentar en el README del componente cómo usar props, variantes y ejemplos de preview.

## Review the work

- **Invoke the ui-ux-reviewer subagent** para revisar tu trabajo e implementar sugerencias donde sea necesario
- Iterar en el review process cuando se necesite
