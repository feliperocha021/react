import { useDispatch, useSelector } from 'react-redux'
import { type AppDispatch, type RootState } from '../../store/store'
import { decrement, increment, incrementByAmount } from './counterSlice';
import { useState } from 'react';

const Counter = () => {
  const dispatch = useDispatch<AppDispatch>();
  const value = useSelector((state: RootState) => state.counter.value);

  const [number, setNumber] = useState<number>(0);

  return (
    <div className='flex flex-col'>
      <h2>Counter: {value}</h2>
      <input
        value={number }
        className='border'
        type="number" 
        onChange={(e) => setNumber(Number(e.target.value))}
      />
      <button onClick={() => dispatch(incrementByAmount(number))}>Add</button>
      <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(decrement())}>-</button>
    </div>
  )
}

export default Counter
