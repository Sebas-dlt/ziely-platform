'use client'

import { AuthenticationTestComponent } from '../../components/Test/AuthenticationTestComponent'

export default function TestPage() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>🧪 Página de Tests - Ziely Platform</h1>
      <p>Aquí puedes verificar que todos los componentes funcionan correctamente</p>
      
      <AuthenticationTestComponent />
    </div>
  )
}