import { use } from "react";
import { ThemeContext } from "../context/ThemeContext"

const CardDraft = () => {
  const context = use(ThemeContext);
  if (!context) throw new Error("ThemeContext not found")
  const { theme, toggleTheme } = context;

  return (
    <div className={`w-[20rem] p-8 ${theme === "light" ? "bg-white" : "bg-teal-900"}`}>
      <h1 className={`text-teal-300 ${theme === "light" ? "text-black" : "text-white"}`}>
        Theme Card  
      </h1>
      <p className={`${theme === "light" ? "text-black" : "text-white"}`}>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore error necessitatibus unde blanditiis, ab quidem fuga soluta qui harum magni? Harum, quae eligendi fugiat consequuntur asperiores ipsam earum assumenda nostrum?
      </p>

      <button className="bg-teal-300 p-2 rounded-full text-white mt-8"
        onClick={toggleTheme}
      >
        {theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
      </button>
    </div>
  )
}

export default CardDraft
