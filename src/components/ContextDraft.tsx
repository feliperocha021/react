import { useContext } from "react"
import { Theme } from "../context/ThemeContext";

const ContextDraft = () => {
  const theme = useContext(Theme);
  return (
    <div>
      <p>O valor do contexto é: {theme}</p>
    </div>
  )
}

export default ContextDraft