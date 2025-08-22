import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  increment,
  decrement,
  reset,
  incrementByAmount
} from '../features/counter/counterSlice';

const Counter = () => {
  const count = useSelector((state) => state.counter);
  const dispatch = useDispatch();

  const [amount, setAmount] = useState(""); // Start as empty string

  const handleAddAmount = () => {
    const number = Number(amount);
    if (!isNaN(number) && amount !== "") {
      dispatch(incrementByAmount(number));
      setAmount(""); // Clear after dispatch
    }
  };

  return (
    <div>
      <h2>Count: {count}</h2>

      <button onClick={() => dispatch(increment())}>Increment</button>
      <button onClick={() => dispatch(decrement())}>Decrement</button>
      <button onClick={() => dispatch(reset())}>Reset</button>

      <br /><br />
      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="Enter amount"
      />
      <button onClick={handleAddAmount}>Add by Amount</button>
    </div>
  );
};

export default Counter;
