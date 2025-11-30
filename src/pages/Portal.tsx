import { useState } from "react"
import PortalDraft from "../components/PortalDraft"

const Portal = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false)
  return (
    <div>
      <h1>Exemplo de Modal com Portal</h1>
      <button onClick={() => setIsOpen(true)}>Abrir Modal</button>

      {isOpen && (
        <PortalDraft onClose={() => setIsOpen(false)}>
          <h2>Olá</h2>
          <p>Este modal está sendo renderizado via Portal.</p>
        </PortalDraft>
      )}
    </div>
  )
}

export default Portal