import { useCountStore } from "../../../store/useCountStore"

const UseCount = () => {
  const { count, increment, decrement } = useCountStore(state => state)
  return (
    <div>
      <h1>Count: {count}</h1>
      <div className="flex flex-col">
        <button onClick={increment}>Increment</button>
        <button onClick={decrement}>Decrement</button>
      </div>
    </div>
  )
}

export default UseCount