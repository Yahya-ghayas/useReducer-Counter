import { useReducer } from "react";
import { reducer, initialState } from "./Reducer";
import "./App.css";

function App() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div className="app-container">
      <h1>🧮 useReducer Counter</h1>
      <p>Count: {state.count}</p>
      <div>
        <button onClick={() => dispatch({ type: "decrement" })}>➖</button>
        <button onClick={() => dispatch({ type: "increment" })}>➕</button>
        <button onClick={() => dispatch({ type: "reset" })}>🔄</button>
      </div>
      <div style={{ marginTop: "1.5rem" }}>
        <label>
          Step:
          <input
            type="number"
            value={state.step}
            onChange={(e) =>
              dispatch({ type: "setStep", payload: Number(e.target.value) })
            }
          />
        </label>
      </div>
    </div>
  );
}

export default App;
