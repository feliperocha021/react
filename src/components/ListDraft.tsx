import { useState } from "react"

const ListDraft = () => {
  const [items, setItems] = useState<string[]>([])
  const [inputValue, setInputValue] = useState<string>("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if(inputValue.trim()) {
      setItems([...items, inputValue]);
      setInputValue("");
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value)
  }

  const handleClick = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="text" value={inputValue} onChange={handleChange} />
        <button type="submit">Add item</button>
      </form>
      <ul>
        {items.map((item, index) => {
          return (
            <li key={index}>
              {item}
              <button style={{marginLeft: "0.5rem"}} onClick={() => handleClick(index)}>Remove item</button>
            </li>
          )
        })}
      </ul>
      
    </div>
  )
}

export default ListDraft