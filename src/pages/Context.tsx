import { Theme } from "../context/ThemeContext";
import ContextDraft from "../components/ContextDraft";


const Context = () => {
  return (
    <div>
      <Theme.Provider value={"light"}>
        <ContextDraft />
      </Theme.Provider>
    </div>
  )
}

export default Context