import { useReducer, useState } from "react";

type State = { count: number };
type Action = { 
  type: "increment" | 
  "decrement" | 
  "incrementByAmount" | 
  "decrementByAmount" | 
  "reset",
  payload: number;
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "increment":
      return { count: state.count + action.payload };
    case "decrement":
      return { count: state.count - action.payload };
    case "incrementByAmount":
      return { count: state.count + action.payload };
    case "decrementByAmount":
      return { count: state.count - action.payload };
    case "reset":
      return { count: action.payload };
    default:
      return state;
  }
}

const UseReducerDraft = () => {
    const [state, dispatch] = useReducer(reducer, { count: 0 });
    const [inputValue, setInputValue] = useState<string |number>("");
  return (
    <div>
      <h2>Counter: {state.count}</h2>
      <button onClick={() => dispatch({type: "increment", payload: 1})}>Increment</button>
      <button onClick={() => dispatch({type: "decrement", payload: 1})}>Decrement</button>
      <button onClick={() => dispatch({type: "reset", payload: 0})}>Reset</button>

      <div>
        <input type="number" value={inputValue} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInputValue(e.target.value)}/>
        <button onClick={() => dispatch({type: "incrementByAmount", payload: Number(inputValue)})}>Add</button>
        <button onClick={() => dispatch({type: "decrementByAmount", payload: Number(inputValue)})}>Subtract</button>
      </div>
    </div>
  )
}

export default UseReducerDraft