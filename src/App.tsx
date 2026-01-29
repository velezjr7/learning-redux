import { useDispatch, useSelector } from "react-redux";
import "./App.css";
import { Counter } from "./components/Counter";
import type { AppDispatch, RootState } from "./app/store";
import {
  decrement,
  increment,
  incrementByAmount,
  reset,
  incrementAsync,
} from "./features/counter/counterSlice";

function App() {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch<AppDispatch>();
  return (
    <div>
      <h2>Redux Complete Tutorial</h2>
      <p>Contador: {count}</p>
      <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(decrement())}>-</button>
      <button onClick={() => dispatch(incrementByAmount(5))}>+5</button>
      <button onClick={() => dispatch(incrementAsync(5))}>Async+5</button>
      <button onClick={() => dispatch(reset())}>Reset</button>
      <Counter />
    </div>
  );
}

export default App;
