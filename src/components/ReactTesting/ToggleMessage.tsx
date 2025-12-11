import { useState } from "react"

const ToggleMessage = () => {
  const [isVisible, setIsVisible] = useState<boolean>(false);

  const toggleMessage = () => setIsVisible(prev => !prev);

  return (
    <div>
      <button
        onClick={toggleMessage}
      >
        Toggle Message
      </button>
      {isVisible && <p>This message is visible!</p>}
    </div>
  )
}

export default ToggleMessage